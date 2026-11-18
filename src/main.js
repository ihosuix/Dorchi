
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
