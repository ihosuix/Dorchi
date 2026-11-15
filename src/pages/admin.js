import { adminLayout } from "../components/admin/adminLayout.js";
document.getElementById("admin-root").innerHTML = adminLayout();

const sidebar = document.getElementById('admin-sidebar');

const menuItems = sidebar.querySelectorAll('a[data-page]');

function setActive(item) {
    menuItems.forEach(link => {
        const icon = link.querySelector('img');
        const text = link.querySelector('span');

        link.classList.remove('bg-blue1');
        text?.classList.remove('text-white');

        if (icon) {
            icon.src = icon.dataset.iconDefault;
        }
    });

    const icon = item.querySelector('img');
    const text = item.querySelector('span');

    item.classList.add('bg-blue1');
    text?.classList.add('text-white');

    if (icon) {
        icon.src = icon.dataset.iconActive;
    }
}

menuItems.forEach(item => {

    item.addEventListener('click', () => {
        setActive(item);
    });

});

// گزینه اول در شروع فعال باشد
if (menuItems.length) {
    setActive(menuItems[0]);
}