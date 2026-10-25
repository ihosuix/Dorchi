import './style.css'
import { header } from './components/header'
document.querySelector('#header').innerHTML = header();
import { eventcard } from './components/eventcard';
document.querySelector('#eventcard').innerHTML = eventcard();