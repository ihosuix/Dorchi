import { adminLayout } from "../components/admin/adminLayout.js";

// Sections
import { overviewSection } from "../sections/admin/overview.js";
import { usersSection } from "../sections/admin/users.js";
import { organizerRequestsSection } from "../sections/admin/organizerRequests.js";
import { coursesSection } from "../sections/admin/courses.js";
import { eventsSection } from "../sections/admin/events.js";
import { registrationsSection } from "../sections/admin/registrations.js";
import { categoriesSection } from "../sections/admin/categories.js";
import { notificationsSection } from "../sections/admin/notifications.js";

// Admin pages
const pages = {
  overview: overviewSection,
  users: usersSection,
  organizerRequests: organizerRequestsSection,
  courses: coursesSection,
  events: eventsSection,
  registrations: registrationsSection,
  categories: categoriesSection,
  notifications: notificationsSection,
};

document.querySelector("#admin-root").innerHTML = adminLayout();

const content = document.querySelector("#admin-content");
const sidebarLinks = document.querySelectorAll(
  "#admin-sidebar [data-page]"
);

// تغییر صفحه
function changePage(page, link) {
  if (!pages[page]) return;

  // حذف وضعیت فعال از تمام گزینه‌ها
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

  // نمایش سکشن مربوط به صفحه
  content.innerHTML = pages[page]();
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