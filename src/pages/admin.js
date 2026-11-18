
import { adminLayout } from "../components/admin/adminLayout.js";

// Sections
import { overviewSection } from "../sections/admin/overview.js";

import {
    usersSection,
    initUsers
} from "../sections/admin/users.js";

import {
    organizerRequestsSection,
    initOrganizerRequests
} from "../sections/admin/organizerRequests.js";

import {
    coursesSection,
    initCourses
} from "../sections/admin/courses.js";

import {
    eventsSection,
    initEvents
} from "../sections/admin/events.js";

import {
    registrationsSection,
    initRegistrationsSection
} from "../sections/admin/registrations.js";

import {
    categoriesSection,
    initCategories
} from "../sections/admin/categories.js";

import {
    adminNotificationsSection,
    initAdminNotifications
} from "../sections/admin/notifications.js";

import {
    adminSupportSection,
    initAdminSupport,
    stopSupportPolling
} from "../sections/admin/support.js";


const API_URL = "http://127.0.0.1:8000/api/accounts/admin/account-requests/";


// Admin pages
const pages = {
    overview: overviewSection,
    users: usersSection,
    organizerRequests: organizerRequestsSection,
    courses: coursesSection,
    events: eventsSection,
    registrations: registrationsSection,
    categories: categoriesSection,
    notifications: adminNotificationsSection,
    support: adminSupportSection,
};


// بررسی دسترسی مدیر
async function checkAdminAccess() {

    const token = localStorage.getItem("adminToken");

    if (!token) {
        window.location.href = "./admin-login.html";
        return false;
    }

    try {

        const response = await fetch(API_URL, {
            headers: {
                "Authorization": `Token ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {

            localStorage.removeItem("adminToken");
            window.location.href = "./admin-login.html";

            return false;
        }

        if (!response.ok) {
            alert("بررسی دسترسی مدیر با خطا مواجه شد.");
            return false;
        }

        return true;

    } catch (error) {

        console.error(error);
        alert("ارتباط با سرور برقرار نشد.");

        return false;
    }
}


// ساخت پنل مدیریت
function initAdminPanel() {

    document.querySelector("#admin-root").innerHTML = adminLayout();

    const logoutButton = document.querySelector("#admin-logout");

    logoutButton.addEventListener("click", async (event) => {

        event.preventDefault();

        const token = localStorage.getItem("adminToken");

        try {

            await fetch("http://127.0.0.1:8000/api/accounts/logout/", {
                method: "POST",
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

        } catch (error) {

            console.error(error);
        }

        localStorage.removeItem("adminToken");
        window.location.href = "./admin-login.html";

    });


    const content = document.querySelector("#admin-content");

    const sidebarLinks = document.querySelectorAll(
        "#admin-sidebar [data-page]"
    );


    // تغییر صفحه
    function changePage(page, link) {

        stopSupportPolling();

        if (!pages[page]) return;


        // حذف وضعیت فعال از سایدبار
        sidebarLinks.forEach((item) => {

            item.classList.remove("bg-blue1");

            item.querySelector("span")?.classList.remove("text-white");

            const icon = item.querySelector("img");

            if (icon) {
                icon.src = icon.dataset.iconDefault;
            }

        });


        // فعال کردن گزینه انتخاب‌شده
        link.classList.add("bg-blue1");

        link.querySelector("span")?.classList.add("text-white");

        const activeIcon = link.querySelector("img");

        if (activeIcon) {
            activeIcon.src = activeIcon.dataset.iconActive;
        }


        // نمایش محتوای صفحه
        content.innerHTML = pages[page]();


        // راه‌اندازی بخش‌های تعاملی
        if (page === "organizerRequests") {
            initOrganizerRequests();
        }

        if (page === "users") {
            initUsers();
        }

        if (page === "courses") {
            initCourses();
        }

        if (page === "events") {
            initEvents();
        }

        if (page === "registrations") {
            initRegistrationsSection();
        }

        if (page === "categories") {
            initCategories();
        }

        if (page === "notifications") {
            initAdminNotifications();
        }

        if (page === "support") {
            initAdminSupport();
        }

    }


    // مدیریت کلیک منو
    sidebarLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            changePage(link.dataset.page, link);

        });

    });


    // صفحه پیش‌فرض
    const defaultLink = document.querySelector(
        '#admin-sidebar [data-page="overview"]'
    );

    if (defaultLink) {
        changePage("overview", defaultLink);
    }

}


// اجرای بررسی و راه‌اندازی پنل
checkAdminAccess().then((hasAccess) => {

    if (hasAccess) {
        initAdminPanel();
    }

});
