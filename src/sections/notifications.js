
const NOTIFICATION_API = "http://127.0.0.1:8000/api/notifications/my/";

let notifications = [];
let activeNotificationFilter = "all";

export function notificationSection() {
    return `
        <section class="flex flex-col gap-y-8">

            <div class="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div class="flex flex-col gap-y-2">
                    <h1 class="font-pelak font-bold text-2xl text-gray-800">
                        اعلان‌ها
                    </h1>
                    <p class="font-estedad text-sm text-gray-400">
                        آخرین اطلاع‌رسانی‌ها و وضعیت فعالیت‌های حساب شما
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 rounded-xl bg-blue1/10 flex items-center justify-center text-blue1 text-xl">
                        ◉
                    </div>
                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            کل اعلان‌ها
                        </span>
                        <strong id="total-notifications"
                            class="font-pelak text-2xl text-gray-800">۰</strong>
                    </div>
                </div>

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 text-xl">
                        ●
                    </div>
                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            اعلان‌های امروز
                        </span>
                        <strong id="today-notifications"
                            class="font-pelak text-2xl text-gray-800">۰</strong>
                    </div>
                </div>

            </div>

            <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                <div class="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div>
                        <h2 class="font-pelak font-bold text-lg text-gray-800">
                            صندوق اعلان‌ها
                        </h2>
                        <p class="font-estedad text-xs text-gray-400 mt-2">
                            اعلان‌های مربوط به حساب و فعالیت‌های شما
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <button data-notification-filter="all"
                            class="notification-filter px-4 py-2 rounded-lg bg-blue1 text-white font-estedad text-xs">
                            همه
                        </button>

                        <button data-notification-filter="account"
                            class="notification-filter px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            حساب کاربری
                        </button>

                        <button data-notification-filter="program"
                            class="notification-filter px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            دوره و رویداد
                        </button>

                        <button data-notification-filter="system"
                            class="notification-filter px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            سیستم
                        </button>
                    </div>
                </div>

                <div id="notifications-list" class="flex flex-col">
                    <div class="py-16 text-center font-estedad text-sm text-gray-400">
                        در حال دریافت اعلان‌ها...
                    </div>
                </div>

            </div>

        </section>
    `;
}


export async function initNotifications() {

    const list = document.querySelector("#notifications-list");

    if (!list) return;

    const totalElement = document.querySelector("#total-notifications");
    const todayElement = document.querySelector("#today-notifications");

    const token = localStorage.getItem("token");

    if (!token) {
        list.innerHTML = `
            <div class="py-16 text-center font-estedad text-sm text-red-500">
                برای مشاهده اعلان‌ها ابتدا وارد حساب کاربری خود شوید.
            </div>
        `;
        return;
    }

    function getIcon(type) {
        const icons = {
            account: {
                icon: "✓",
                style: "bg-green-50 text-green-600"
            },
            program: {
                icon: "▣",
                style: "bg-blue1/10 text-blue1"
            },
            system: {
                icon: "◈",
                style: "bg-purple-50 text-purple-600"
            },
            general: {
                icon: "●",
                style: "bg-orange-50 text-orange-500"
            }
        };

        return icons[type] || icons.general;
    }

    function formatDate(value) {
        if (!value) return "تاریخ نامشخص";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "تاریخ نامشخص";
        }

        return new Intl.DateTimeFormat("fa-IR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(date);
    }

    function formatTime(value) {
        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return new Intl.DateTimeFormat("fa-IR", {
            hour: "2-digit",
            minute: "2-digit"
        }).format(date);
    }

    function isToday(value) {
        if (!value) return false;

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return false;

        const today = new Date();

        return date.getFullYear() === today.getFullYear()
            && date.getMonth() === today.getMonth()
            && date.getDate() === today.getDate();
    }

    function renderNotifications() {

        totalElement.textContent = notifications.length;
        todayElement.textContent = notifications.filter(item =>
            isToday(item.created_at)
        ).length;

        const filteredNotifications = activeNotificationFilter === "all"
            ? notifications
            : notifications.filter(item =>
                item.category === activeNotificationFilter
            );

        if (!filteredNotifications.length) {
            list.innerHTML = `
                <div class="flex flex-col items-center justify-center py-20 px-5">

                    <div class="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-3xl mb-5">
                        ◉
                    </div>

                    <h3 class="font-pelak font-bold text-gray-700 mb-2">
                        ${activeNotificationFilter === "all"
                            ? "هنوز اعلانی ندارید"
                            : "اعلانی در این دسته‌بندی وجود ندارد"}
                    </h3>

                    <p class="font-estedad text-sm text-gray-400 text-center">
                        در صورت دریافت اعلان جدید، آن را در این قسمت مشاهده خواهید کرد.
                    </p>

                </div>
            `;
            return;
        }

        list.innerHTML = filteredNotifications.map(item => {

            const icon = getIcon(item.category);

            return `
                <article class="flex flex-col sm:flex-row sm:items-start gap-4 p-6 border-b border-gray-100 last:border-b-0">

                    <div class="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-xl ${icon.style}">
                        ${icon.icon}
                    </div>

                    <div class="flex-1 min-w-0 flex flex-col gap-y-3">

                        <h3 class="font-pelak font-bold text-sm text-gray-800">
                            ${escapeNotificationHTML(item.title)}
                        </h3>

                        <p class="font-estedad text-sm leading-7 text-gray-500">
                            ${escapeNotificationHTML(item.message)}
                        </p>

                        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-400 font-estedad">
                            <span>${formatDate(item.created_at)}</span>
                            <span>•</span>
                            <span>${formatTime(item.created_at)}</span>
                        </div>

                    </div>

                </article>
            `;

        }).join("");
    }

    document.querySelectorAll("[data-notification-filter]").forEach(button => {

        button.addEventListener("click", () => {

            activeNotificationFilter = button.dataset.notificationFilter;

            document.querySelectorAll("[data-notification-filter]").forEach(item => {
                item.classList.remove("bg-blue1", "text-white");
                item.classList.add("text-gray-500");
            });

            button.classList.add("bg-blue1", "text-white");
            button.classList.remove("text-gray-500");

            renderNotifications();
        });
    });

    try {

        const response = await fetch(NOTIFICATION_API, {
            method: "GET",
            headers: {
                "Authorization": `Token ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (response.status === 401 || response.status === 403) {
            list.innerHTML = `
                <div class="py-16 text-center font-estedad text-sm text-red-500">
                    دسترسی به اعلان‌ها امکان‌پذیر نیست. لطفاً دوباره وارد حساب خود شوید.
                </div>
            `;
            return;
        }

        if (!response.ok) {
            throw new Error("خطا در دریافت اعلان‌ها");
        }

        const data = await response.json();

        notifications = Array.isArray(data)
            ? data
            : (data.results || []);

        renderNotifications();

    } catch (error) {

        console.error("Notifications error:", error);

        list.innerHTML = `
            <div class="py-16 text-center font-estedad text-sm text-red-500">
                دریافت اعلان‌ها با خطا مواجه شد. لطفاً دوباره تلاش کنید.
            </div>
        `;
    }
}


function escapeNotificationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}
