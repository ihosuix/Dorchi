import '../style.css'
import { header } from '../components/header'
document.querySelector('#header').innerHTML = header();
import { footer } from '../components/footer';
document.querySelector('#footer').innerHTML = footer();
import { coursesCard } from '../components/coursesCard';
document.querySelector('#coursesCard').innerHTML = coursesCard();