
import './style.css';

import { header, initHeader } from './components/header';
import { supportWidget, initSupportWidget } from './components/support/supportWidget';

document.querySelector('#header').innerHTML = header();
initHeader();

import { eventcard } from './components/eventcard';
document.querySelector('#eventcard').innerHTML = eventcard();

import { blogcard } from './components/blogcard';
document.querySelector('#blogcard').innerHTML = blogcard();

import { footer } from './components/footer';
document.querySelector('#footer').innerHTML = footer();

document.body.insertAdjacentHTML('beforeend', supportWidget());
initSupportWidget();


/* ==============================
   Scroll Reveal Animations
================================ */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // نمایش عنصر
                    entry.target.classList.add("is-visible");

                } else {

                    // آماده‌سازی برای اجرای مجدد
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


