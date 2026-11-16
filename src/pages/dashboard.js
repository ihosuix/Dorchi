
import { dashboardLayout } from "../components/dashboardLayout.js";

import {
    accountRequestSection,
    initAccountRequest
} from "../sections/accountRequest.js";

import { overviewSection } from "../sections/overview.js";
import { myCoursesSection } from "../sections/myCourses.js";
import { favoritesSection } from "../sections/favorites.js";
import { notificationSection } from "../sections/notifications.js";
import { accountInfoSection } from "../sections/accountInfo.js";

import {
    createEventSection,
    initCreateEventDatepickers
} from "../sections/createEvent.js";

import { manageEventsSection } from "../sections/manageEvents.js";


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


document.querySelector('#dashboard-root').innerHTML = dashboardLayout();

const content = document.querySelector('#dashboard-content');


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

        const username = document.querySelector('#dashboard-username');
        const userType = document.querySelector('#dashboard-user-type');

        username.textContent = user.username;

        userType.textContent = user.user_type === 'organizer'
            ? 'برگزارکننده'
            : 'کاربر عادی';


        const organizerLinks = document.querySelectorAll('[data-organizer-only]');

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

    } catch (error) {
        console.error(error);
    }
}

loadDashboardUser();


// صفحه پیش‌فرض داشبورد
content.innerHTML = overviewSection();

const dashboardLink = document.querySelector('[data-page="dashboard"]');

dashboardLink.classList.add('bg-blue1');
dashboardLink.querySelector('span').classList.add('text-white');

const dashboardIcon = dashboardLink.querySelector('img');
dashboardIcon.src = dashboardIcon.dataset.iconActive;


// مدیریت صفحات داشبورد
document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const page = link.dataset.page;

        document.querySelectorAll('[data-page]').forEach(item => {
            item.classList.remove('bg-blue1');
            item.querySelector('span').classList.remove('text-white');

            const icon = item.querySelector('img');
            icon.src = icon.dataset.iconDefault;
        });

        link.classList.add('bg-blue1');
        link.querySelector('span').classList.add('text-white');

        const activeIcon = link.querySelector('img');
        activeIcon.src = activeIcon.dataset.iconActive;

        if (pages[page]) {
            content.innerHTML = pages[page]();

            if (page === 'createEvent') {
                initCreateEventDatepickers();
            }

            if (page === 'accountRequest') {
                initAccountRequest();
            }
        }
    });
});


// خروج از حساب
const logoutButton = document.getElementById('logout-btn');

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
