
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";
import {
    coursesCard,
    initCoursesCard
} from "../components/coursesCard.js";

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();
document.querySelector("#coursesCard").innerHTML = coursesCard();

initCoursesCard();
