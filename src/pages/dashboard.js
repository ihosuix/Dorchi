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

document.querySelectorAll('[data-page]').forEach(link => {

    link.addEventListener('click', (event) => {

        event.preventDefault();

        const page = link.dataset.page;

        if (pages[page]) {

            content.innerHTML = pages[page]();

        }

    });

});