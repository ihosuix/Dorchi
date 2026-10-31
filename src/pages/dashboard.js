import { dashboardLayout } from "../components/dashboardLayout.js";

import { overviewSection } from "../sections/overview.js";

import { myCoursesSection } from "../sections/myCourses.js";

import { favoritesSection } from "../sections/favorites.js";

import { notificationSection } from "../sections/notifications.js";

import { accountInfoSection } from "../sections/accountInfo.js";

import { createEventSection } from "../sections/createEvent.js";

import { manageEventsSection } from "../sections/manageEvents.js";

import { accountRequestSection } from "../sections/accountRequest.js";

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

content.innerHTML = overviewSection();

const dashboardLink = document.querySelector('[data-page="dashboard"]');

dashboardLink.classList.add('bg-blue1');
dashboardLink.querySelector('span').classList.add('text-white');

const dashboardIcon = dashboardLink.querySelector('img');
dashboardIcon.src = dashboardIcon.dataset.iconActive;
document.querySelectorAll('[data-page]').forEach(link => { link.addEventListener('click', (event) => { event.preventDefault();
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
    }
});
});