import './style.css'
import { header } from './components/header'
document.querySelector('#header').innerHTML = header();
//لوکال استوریج
const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

const loginButton = document.querySelector('#login-button');
const accountMenu = document.querySelector('#account-menu');

if (isLoggedIn) {
    loginButton.classList.add('hidden');
    accountMenu.classList.remove('hidden');
}

const dropdownMenu = accountMenu.querySelector('div');

accountMenu.addEventListener('mouseenter', function () {
    dropdownMenu.classList.remove('hidden');
    dropdownMenu.classList.add('flex');
});

accountMenu.addEventListener('mouseleave', function () {
    dropdownMenu.classList.remove('flex');
    dropdownMenu.classList.add('hidden');
});

import { eventcard } from './components/eventcard';
document.querySelector('#eventcard').innerHTML = eventcard();
import { blogcard } from './components/blogcard';
document.querySelector('#blogcard').innerHTML = blogcard();
import { footer } from './components/footer';
document.querySelector('#footer').innerHTML = footer();