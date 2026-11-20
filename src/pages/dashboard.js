
import { dashboardLayout } from "../components/dashboardLayout.js";

import {
    accountRequestSection,
    initAccountRequest
} from "../sections/accountRequest.js";

import { overviewSection } from "../sections/overview.js";

import {
    myCoursesSection,
    initMyCourses
} from "../sections/myCourses.js";

import { favoritesSection } from "../sections/favorites.js";

import {
    notificationSection,
    initNotifications
} from "../sections/notifications.js";

import { accountInfoSection } from "../sections/accountInfo.js";

import {
    createEventSection,
    initCreateEvent
} from "../sections/createEvent.js";

import {
    manageEventsSection,
    initManageEvents
} from "../sections/manageEvents.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";


const pages = {
    dashboard: overviewSection,
    myCourses: myCoursesSection,
    favorites: favoritesSection,
    notifications: notificationSection,
    accountInfo: accountInfoSection,
    createEvent: createEventSection,
    manageEvents: manageEventsSection,
    accountRequest: accountRequestSection,
};


// ساختار داشبورد
document.querySelector('#dashboard-root').innerHTML = dashboardLayout();

document.body.insertAdjacentHTML("beforeend", supportWidget());
initSupportWidget();

const content = document.querySelector('#dashboard-content');

let currentUserType = null;


// دریافت اطلاعات کاربر
async function loadDashboardUser() {
    const token = localStorage.getItem('token');

    if (!token) {
        localStorage.removeItem('isLoggedIn');
        window.location.href = './auth.html';
        return;
    }

    try {
        const response = await fetch(
            'http://127.0.0.1:8000/api/accounts/me/',
            {
                headers: {
                    'Authorization': `Token ${token}`
                }
            }
        );

        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem('token');
            localStorage.removeItem('isLoggedIn');

            window.location.href = './auth.html';
            return;
        }

        if (!response.ok) {
            throw new Error('دریافت اطلاعات کاربر ناموفق بود.');
        }

        const user = await response.json();

        currentUserType = user.user_type;

        const username = document.querySelector('#dashboard-username');
        const userType = document.querySelector('#dashboard-user-type');

        if (username) {
            username.textContent = user.username;
        }

        if (userType) {
            userType.textContent = user.user_type === 'organizer'
                ? 'برگزارکننده'
                : 'کاربر عادی';
        }

        // فعال‌سازی دسترسی‌های برگزارکننده
        const organizerLinks = document.querySelectorAll(
            '[data-organizer-only]'
        );

        organizerLinks.forEach(link => {
            if (user.user_type === 'organizer') {

                link.classList.remove(
                    'bg-gray-100',
                    'border',
                    'border-gray-200',
                    'opacity-60',
                    'cursor-not-allowed',
                    'pointer-events-none'
                );

                link.classList.add('cursor-pointer');

                link.removeAttribute('aria-disabled');
                link.removeAttribute('title');

                const badge = link.children[1];

                if (badge) {
                    badge.remove();
                }

                const text = link.querySelector('span');

                if (text) {
                    text.classList.remove('text-gray-500');
                }
            }
        });

        // بعد از دریافت نقش کاربر، صفحه درخواستی نمایش داده شود
        const params = new URLSearchParams(window.location.search);
        const requestedPage = params.get('page') || 'dashboard';

        openDashboardPage(requestedPage, false);

    } catch (error) {
        console.error(error);

        // در صورت خطای ارتباط، صفحه پیش‌فرض نمایش داده شود
        openDashboardPage('dashboard', false);
    }
}


// مدیریت نمایش سکشن‌ها
function openDashboardPage(page, updateUrl = true) {

    if (!Object.prototype.hasOwnProperty.call(pages, page)) {
        page = 'dashboard';
    }

    const link = document.querySelector(
        `[data-page="${page}"]`
    );

    // جلوگیری از ورود کاربر عادی به سکشن برگزارکنندگان
    if (
        link?.hasAttribute('data-organizer-only') &&
        currentUserType !== 'organizer'
    ) {
        page = 'dashboard';
    }

    // حذف وضعیت فعال تمام گزینه‌ها
    document.querySelectorAll('[data-page]').forEach(item => {
        item.classList.remove('bg-blue1');

        item.querySelector('span')?.classList.remove('text-white');

        const icon = item.querySelector('img');

        if (icon?.dataset.iconDefault) {
            icon.src = icon.dataset.iconDefault;
        }
    });

    // فعال‌سازی گزینه انتخاب‌شده
    const activeLink = document.querySelector(
        `[data-page="${page}"]`
    );

    if (activeLink) {
        activeLink.classList.add('bg-blue1');

        activeLink.querySelector('span')?.classList.add('text-white');

        const activeIcon = activeLink.querySelector('img');

        if (activeIcon?.dataset.iconActive) {
            activeIcon.src = activeIcon.dataset.iconActive;
        }
    }

    // نمایش محتوای سکشن
    content.innerHTML = pages[page]();

    // مقداردهی اولیه سکشن‌ها
    if (page === 'myCourses') {
        initMyCourses();
    }

    if (page === 'createEvent') {
        initCreateEvent();
    }

    if (page === 'accountRequest') {
        initAccountRequest();
    }

    if (page === 'manageEvents') {
        initManageEvents();
    }

    if (page === 'notifications') {
        initNotifications();
    }

    // به‌روزرسانی آدرس مرورگر
    if (updateUrl) {
        const url = new URL(window.location.href);

        if (page === 'dashboard') {
            url.searchParams.delete('page');
        } else {
            url.searchParams.set('page', page);
        }

        window.history.pushState({ page }, '', url);
    }
}


// مدیریت کلیک روی گزینه‌های سایدبار
document.addEventListener('click', (event) => {

    const link = event.target.closest('[data-page]');

    if (!link) return;

    event.preventDefault();

    if (
        link.hasAttribute('data-organizer-only') &&
        currentUserType !== 'organizer'
    ) {
        return;
    }

    const page = link.dataset.page;

    openDashboardPage(page);
});


// مدیریت دکمه‌های عقب و جلو مرورگر
window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);

    const page = params.get('page') || 'dashboard';

    openDashboardPage(page, false);
});


// خروج از حساب
const logoutButton = document.getElementById('logout-btn');

if (logoutButton) {
    logoutButton.addEventListener('click', async (event) => {
        event.preventDefault();

        if (!confirm('آیا مطمئن هستید که می‌خواهید از حساب خود خارج شوید؟')) {
            return;
        }

        const token = localStorage.getItem('token');

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/accounts/logout/',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': 'Token ' + token
                    }
                }
            );

            if (!response.ok) {
                throw new Error('Logout failed');
            }

            localStorage.removeItem('token');
            localStorage.removeItem('isLoggedIn');

            window.location.href = './auth.html';

        } catch (error) {
            console.error(error);

            alert('خروج از حساب انجام نشد. دوباره تلاش کنید.');
        }
    });
}


// اجرای اولیه
loadDashboardUser();
