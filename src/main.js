import './style.css';

import { header, initHeader } from './components/header';
import { supportWidget, initSupportWidget } from './components/support/supportWidget';
import { eventcard } from './components/eventcard';
import { blogcard } from './components/blogcard';
import { footer } from './components/footer';

document.querySelector('#header').innerHTML = header();
initHeader();

document.querySelector('#blogcard').innerHTML = blogcard();

document.querySelector('#footer').innerHTML = footer();

document.body.insertAdjacentHTML('beforeend', supportWidget());
initSupportWidget();


/* ==============================
   Programs API
================================ */

const API_URL = 'http://127.0.0.1:8000/api/programs/';

const eventCardContainer = document.querySelector('#eventcard');
const searchInput = document.querySelector('#program-search');
const searchButton = document.querySelector('#program-search-button');

const coursesTab = document.querySelector('#courses-tab');
const eventsTab = document.querySelector('#events-tab');

let selectedType = 'course';


/* ==============================
   Get Programs
================================ */

async function getPrograms() {

    const search = searchInput.value.trim();

    const params = new URLSearchParams();

    params.append('type', selectedType);

    if (search) {
        params.append('search', search);
    }

    eventCardContainer.innerHTML = `
        <p class="font-pelak text-sm text-gray-500 text-center py-8">
            در حال دریافت اطلاعات...
        </p>
    `;

    try {

        const response = await fetch(`${API_URL}?${params.toString()}`);

        if (!response.ok) {
            throw new Error('خطا در دریافت اطلاعات از سرور');
        }

        const data = await response.json();

        // پشتیبانی از پاسخ معمولی و پاسخ صفحه‌بندی‌شده DRF
        const programs = Array.isArray(data)
            ? data
            : data.results || [];

        renderPrograms(programs);

    } catch (error) {

        console.error('Programs API Error:', error);

        eventCardContainer.innerHTML = `
            <p class="font-pelak text-sm text-red-500 text-center py-8">
                دریافت اطلاعات با مشکل مواجه شد. اتصال سرور را بررسی کنید.
            </p>
        `;

    }

}


/* ==============================
   Render Programs
================================ */

function renderPrograms(programs) {

    if (!programs.length) {

        eventCardContainer.innerHTML = `
            <p class="font-pelak text-sm text-gray-500 text-center py-8">
                موردی برای نمایش پیدا نشد.
            </p>
        `;

        return;
    }

    eventCardContainer.innerHTML = programs
        .map(program => eventcard(program))
        .join('');

}


/* ==============================
   Change Tabs
================================ */

function changeTab(type) {

    selectedType = type;

    if (type === 'course') {

        coursesTab.classList.add('bg-blue1', 'text-white');
        coursesTab.classList.remove('bg-white');

        eventsTab.classList.remove('bg-blue1', 'text-white');
        eventsTab.classList.add('bg-white');

    } else {

        eventsTab.classList.add('bg-blue1', 'text-white');
        eventsTab.classList.remove('bg-white');

        coursesTab.classList.remove('bg-blue1', 'text-white');
        coursesTab.classList.add('bg-white');

    }

    getPrograms();

}

coursesTab.addEventListener('click', () => {
    changeTab('course');
});

eventsTab.addEventListener('click', () => {
    changeTab('event');
});


/* ==============================
   Search
================================ */

searchButton.addEventListener('click', () => {
    getPrograms();
});

searchInput.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {
        getPrograms();
    }

});


/* ==============================
   Initial Load
================================ */

// نمایش دوره‌ها هنگام ورود به صفحه اصلی
getPrograms();


/* ==============================
   Scroll Reveal Animations
================================ */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                } else {

                    entry.target.classList.remove("is-visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element, index) => {

        element.style.transitionDelay =
            `${(index % 4) * 100}ms`;

        revealObserver.observe(element);

    });

    document.documentElement.classList.add("reveal-enabled");

} else {

    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

}