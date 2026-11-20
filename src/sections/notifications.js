
const NOTIFICATION_API = "http://127.0.0.1:8000/api/notifications/my/";

let notifications = [];
let activeNotificationFilter = "all";

export function notificationSection() {
    return `
    <section class="flex flex-col gap-6 font-pelak" dir="rtl">

        <!-- Page Heading -->
        <div class="flex flex-wrap items-center justify-between gap-4">

            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="w-1.5 h-6 rounded-full bg-blue1"></span>

                    <h2 class="font-pelak font-bold text-xl text-slate-900">
                        اعلان‌ها
                    </h2>
                </div>

                <p class="font-pelak font-medium text-[13px] leading-7 text-slate-500">
                    آخرین اطلاع‌رسانی‌ها و وضعیت فعالیت‌های حساب کاربری خود را مشاهده کنید.
                </p>
            </div>

            <div class="flex items-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2">
                <span class="size-2 rounded-full bg-blue1"></span>

                <span class="font-pelak font-semibold text-xs text-blue1">
                    مرکز اعلان‌ها
                </span>
            </div>

        </div>

        <!-- Statistics -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <!-- Total -->
            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div class="flex items-center justify-between gap-4">

                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            کل اعلان‌ها
                        </p>

                        <p id="total-notifications"
                            class="font-pelak font-bold text-3xl text-slate-900">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">

                        <svg class="size-6" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">

                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>

                        </svg>
                    </div>

                </div>

                <div class="absolute bottom-0 right-0 h-1 w-full bg-blue1"></div>

            </div>

            <!-- Today -->
            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div class="flex items-center justify-between gap-4">

                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            اعلان‌های امروز
                        </p>

                        <p id="today-notifications"
                            class="font-pelak font-bold text-3xl text-amber-600">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">

                        <svg class="size-6" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">

                            <rect x="3" y="5" width="18" height="16" rx="2"/>
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M16 3v4M8 3v4M3 10h18M8 15h3"/>

                        </svg>
                    </div>

                </div>

                <div class="absolute bottom-0 right-0 h-1 w-full bg-amber-400"></div>

            </div>

        </div>

        <!-- Notification Inbox -->
        <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            <!-- Inbox Header -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-slate-200 bg-slate-50/80 px-6 py-6">

                <div class="flex items-center gap-3">

                    <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">

                        <svg class="size-5" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">

                            <rect x="3" y="4" width="18" height="16" rx="2"/>
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3 8l9 6 9-6"/>

                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">

                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            صندوق اعلان‌ها
                        </h3>

                        <p class="font-pelak font-medium text-xs text-slate-500">
                            اعلان‌های مربوط به حساب و فعالیت‌های شما
                        </p>

                    </div>
                </div>

                <!-- Filters -->
                <div id="notification-filters"
                    class="flex flex-wrap items-center gap-2">

                    <button type="button"
                        data-notification-filter="all"
                        class="notification-filter rounded-xl border border-blue1 bg-blue1 px-4 py-3 font-pelak font-semibold text-xs text-white transition-all duration-200">
                        همه
                    </button>

                    <button type="button"
                        data-notification-filter="account"
                        class="notification-filter rounded-xl border border-slate-300 bg-white px-4 py-3 font-pelak font-semibold text-xs text-slate-600 hover:bg-blue1/5 transition-all duration-200">
                        حساب کاربری
                    </button>

                    <button type="button"
                        data-notification-filter="program"
                        class="notification-filter rounded-xl border border-slate-300 bg-white px-4 py-3 font-pelak font-semibold text-xs text-slate-600 hover:bg-blue1/5 transition-all duration-200">
                        دوره و رویداد
                    </button>

                    <button type="button"
                        data-notification-filter="system"
                        class="notification-filter rounded-xl border border-slate-300 bg-white px-4 py-3 font-pelak font-semibold text-xs text-slate-600 hover:bg-blue1/5 transition-all duration-200">
                        سیستم
                    </button>

                </div>

            </div>

            <!-- Notification List -->
            <div id="notifications-list" class="flex flex-col">

                <div class="flex flex-col items-center gap-4 px-6 py-16 text-center">

                    <div class="flex size-10 items-center justify-center rounded-full border-4 border-blue1/10 border-t-blue1 animate-spin"></div>

                    <p class="font-pelak font-medium text-sm text-slate-500">
                        در حال دریافت اعلان‌ها...
                    </p>

                </div>

            </div>

        </div>

    </section>
    `;
}


// Escape HTML
function escapeNotificationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// Initialize
export async function initNotifications() {

    const list = document.querySelector("#notifications-list");
    const filters = document.querySelector("#notification-filters");

    if (!list || !filters) return;

    const totalElement = document.querySelector("#total-notifications");
    const todayElement = document.querySelector("#today-notifications");

    if (!totalElement || !todayElement) return;

    // Reset state on every initialization
    notifications = [];
    activeNotificationFilter = "all";

    const token = localStorage.getItem("token");

    // Category configuration
    const categoryInfo = {
        account: {
            title: "حساب کاربری",
            style: "bg-emerald-50 text-emerald-700 border-emerald-200",
            iconStyle: "bg-emerald-50 text-emerald-600",
            dot: "bg-emerald-500",
            icon: `
                <svg class="size-5" fill="none"
                    stroke="currentColor" stroke-width="1.8"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M5 13l4 4L19 7"/>
                </svg>
            `
        },

        program: {
            title: "دوره و رویداد",
            style: "bg-blue1/5 text-blue1 border-blue1/15",
            iconStyle: "bg-blue1/10 text-blue1",
            dot: "bg-blue1",
            icon: `
                <svg class="size-5" fill="none"
                    stroke="currentColor" stroke-width="1.8"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                </svg>
            `
        },

        system: {
            title: "سیستم",
            style: "bg-violet-50 text-violet-700 border-violet-200",
            iconStyle: "bg-violet-50 text-violet-600",
            dot: "bg-violet-500",
            icon: `
                <svg class="size-5" fill="none"
                    stroke="currentColor" stroke-width="1.8"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>
                </svg>
            `
        },

        general: {
            title: "عمومی",
            style: "bg-amber-50 text-amber-700 border-amber-200",
            iconStyle: "bg-amber-50 text-amber-600",
            dot: "bg-amber-500",
            icon: `
                <svg class="size-5" fill="none"
                    stroke="currentColor" stroke-width="1.8"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
                </svg>
            `
        }
    };


    // Date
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


    // Time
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


    // Check if notification was created today
    function isToday(value) {
        if (!value) return false;

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return false;

        const today = new Date();

        return date.getFullYear() === today.getFullYear()
            && date.getMonth() === today.getMonth()
            && date.getDate() === today.getDate();
    }


    // Status messages
    function showMessage(title, description, isError = false) {

        list.innerHTML = `
            <div class="flex flex-col items-center gap-4 px-6 py-16 text-center">

                <div class="flex size-14 items-center justify-center rounded-2xl ${
                    isError
                        ? "bg-red-50 text-red-600"
                        : "bg-blue1/10 text-blue1"
                }">

                    <svg class="size-7" fill="none"
                        stroke="currentColor" stroke-width="1.8"
                        viewBox="0 0 24 24">

                        ${
                            isError
                                ? `<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>`
                                : `<path stroke-linecap="round" stroke-linejoin="round" d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>`
                        }

                    </svg>
                </div>

                <h3 class="font-pelak font-bold text-sm ${
                    isError ? "text-red-700" : "text-slate-800"
                }">
                    ${title}
                </h3>

                <p class="max-w-md font-pelak font-medium text-xs leading-7 text-slate-500">
                    ${description}
                </p>

            </div>
        `;
    }


    // Render
    function renderNotifications() {

        totalElement.textContent =
            notifications.length.toLocaleString("fa-IR");

        todayElement.textContent =
            notifications.filter(item =>
                isToday(item.created_at)
            ).length.toLocaleString("fa-IR");

        const filteredNotifications =
            activeNotificationFilter === "all"
                ? notifications
                : notifications.filter(item =>
                    item.category === activeNotificationFilter
                );

        if (!filteredNotifications.length) {

            const isAllEmpty = notifications.length === 0;

            showMessage(
                isAllEmpty
                    ? "هنوز اعلانی ندارید"
                    : "اعلانی در این دسته‌بندی وجود ندارد",

                isAllEmpty
                    ? "در صورت دریافت اعلان جدید، آن را در این قسمت مشاهده خواهید کرد."
                    : "در حال حاضر اعلانی برای دسته‌بندی انتخاب‌شده وجود ندارد."
            );

            return;
        }

        list.innerHTML = filteredNotifications.map(item => {

            const category = categoryInfo[item.category] ||
                categoryInfo.general;

            const time = formatTime(item.created_at);

            return `
                <article class="flex items-start gap-4 border-b border-slate-100 px-5 md:px-6 py-5 last:border-b-0 transition-colors duration-200 hover:bg-slate-50/70">

                    <!-- Icon -->
                    <div class="flex size-12 shrink-0 items-center justify-center rounded-xl ${category.iconStyle}">
                        ${category.icon}
                    </div>

                    <!-- Content -->
                    <div class="flex min-w-0 flex-1 flex-col gap-3">

                        <div class="flex flex-wrap items-center justify-between gap-3">

                            <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-pelak font-semibold text-[11px] ${category.style}">
                                <span class="size-1.5 rounded-full ${category.dot}"></span>
                                ${category.title}
                            </span>

                            <span class="font-pelak font-medium text-[11px] text-slate-400">
                                ${formatDate(item.created_at)}
                            </span>

                        </div>

                        <h3 class="font-pelak font-bold text-[14px] leading-7 text-slate-900 break-words">
                            ${escapeNotificationHTML(item.title)}
                        </h3>

                        <p class="font-pelak font-medium text-[13px] leading-7 text-slate-600 whitespace-pre-line break-words">
                            ${escapeNotificationHTML(item.message)}
                        </p>

                        ${
                            time
                                ? `
                                    <div class="flex items-center gap-2 text-slate-400">

                                        <svg class="size-3.5" fill="none"
                                            stroke="currentColor" stroke-width="1.8"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round"
                                                stroke-linejoin="round"
                                                d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/>
                                        </svg>

                                        <span class="font-pelak font-medium text-[11px]">
                                            ${time}
                                        </span>
                                    </div>
                                `
                                : ""
                        }

                    </div>

                </article>
            `;
        }).join("");
    }


    // Filters
    filters.onclick = (event) => {
        const button = event.target.closest("[data-notification-filter]");

        if (!button || !filters.contains(button)) return;

        activeNotificationFilter = button.dataset.notificationFilter;

        filters.querySelectorAll("[data-notification-filter]").forEach(item => {

            const isActive =
                item.dataset.notificationFilter === activeNotificationFilter;

            item.classList.toggle("bg-blue1", isActive);
            item.classList.toggle("text-white", isActive);
            item.classList.toggle("border-blue1", isActive);

            item.classList.toggle("bg-white", !isActive);
            item.classList.toggle("text-slate-600", !isActive);
            item.classList.toggle("border-slate-300", !isActive);
        });

        renderNotifications();
    };


    // Authentication
    if (!token) {
        showMessage(
            "ورود به حساب کاربری ضروری است",
            "برای مشاهده اعلان‌ها ابتدا وارد حساب کاربری خود شوید.",
            true
        );
        return;
    }


    // Load notifications
    try {
        const response = await fetch(NOTIFICATION_API, {
            method: "GET",
            headers: {
                "Authorization": `Token ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (response.status === 401 || response.status === 403) {
            showMessage(
                "دسترسی به اعلان‌ها امکان‌پذیر نیست",
                "لطفاً دوباره وارد حساب کاربری خود شوید.",
                true
            );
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

        showMessage(
            "دریافت اعلان‌ها ناموفق بود",
            "ارتباط با سرور را بررسی کنید و دوباره تلاش کنید.",
            true
        );
    }
}
