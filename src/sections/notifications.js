
const NOTIFICATION_API = "http://127.0.0.1:8000/api/notifications/my/";

let notifications = [];
let activeNotificationFilter = "all";
let notificationLoading = false;

const notificationCategories = {
    account: {
        title: "حساب کاربری",
        style: "bg-emerald-50 text-emerald-700 border-emerald-200",
        iconStyle: "bg-emerald-50 text-emerald-600",
        icon: "✓"
    },
    program: {
        title: "دوره و رویداد",
        style: "bg-blue1/5 text-blue1 border-blue1/15",
        iconStyle: "bg-blue1/10 text-blue1",
        icon: "▤"
    },
    system: {
        title: "سیستم",
        style: "bg-violet-50 text-violet-700 border-violet-200",
        iconStyle: "bg-violet-50 text-violet-600",
        icon: "⚙"
    },
    general: {
        title: "عمومی",
        style: "bg-amber-50 text-amber-700 border-amber-200",
        iconStyle: "bg-amber-50 text-amber-600",
        icon: "●"
    }
};


function escapeNotificationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


function formatNotificationDate(value) {
    if (!value) return "تاریخ نامشخص";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "تاریخ نامشخص";
    }

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);
}


function isNotificationToday(value) {
    if (!value) return false;

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;

    const today = new Date();

    return date.getFullYear() === today.getFullYear()
        && date.getMonth() === today.getMonth()
        && date.getDate() === today.getDate();
}


function getNotificationToken() {
    return localStorage.getItem("token");
}


async function notificationRequest(path = "", options = {}) {
    const token = getNotificationToken();

    if (!token) {
        throw new Error("AUTH_REQUIRED");
    }

    const response = await fetch(`${NOTIFICATION_API}${path}`, {
        ...options,
        headers: {
            "Authorization": `Token ${token}`,
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    if (response.status === 401 || response.status === 403) {
        throw new Error("AUTH_REQUIRED");
    }

    if (!response.ok) {
        throw new Error("REQUEST_FAILED");
    }

    return response.json();
}


export function notificationSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-1.5 h-6 rounded-full bg-blue1"></span>
                        <h2 class="font-pelak font-bold text-xl text-slate-900">
                            اعلان‌ها
                        </h2>
                    </div>
                    <p class="font-pelak font-medium text-[13px] leading-7 text-slate-500">
                        آخرین اطلاع‌رسانی‌ها و فعالیت‌های حساب کاربری شما
                    </p>
                </div>

                <button
                    id="notification-read-all"
                    type="button"
                    class="hidden rounded-xl bg-blue1 px-5 py-3 font-pelak font-semibold text-xs text-white transition hover:opacity-90 disabled:opacity-50"
                >
                    خواندن همه اعلان‌ها
                </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="font-pelak text-xs font-medium text-slate-500">
                        کل اعلان‌ها
                    </p>
                    <p id="total-notifications"
                       class="mt-3 font-pelak text-3xl font-bold text-slate-900">
                        —
                    </p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="font-pelak text-xs font-medium text-slate-500">
                        خوانده‌نشده
                    </p>
                    <p id="unread-notifications"
                       class="mt-3 font-pelak text-3xl font-bold text-blue1">
                        —
                    </p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="font-pelak text-xs font-medium text-slate-500">
                        اعلان‌های امروز
                    </p>
                    <p id="today-notifications"
                       class="mt-3 font-pelak text-3xl font-bold text-amber-600">
                        —
                    </p>
                </div>

            </div>

            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white">

                <div class="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/70 px-5 py-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>
                        <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                            صندوق اعلان‌ها
                        </h3>
                        <p class="mt-1 font-pelak text-xs text-slate-500">
                            اعلان‌های حساب کاربری، دوره‌ها و رویدادها
                        </p>
                    </div>

                    <div id="notification-filters" class="flex flex-wrap gap-2">

                        <button type="button" data-notification-filter="all"
                            class="notification-filter rounded-xl border px-4 py-2.5 font-pelak text-xs font-semibold transition">
                            همه
                        </button>

                        <button type="button" data-notification-filter="unread"
                            class="notification-filter rounded-xl border px-4 py-2.5 font-pelak text-xs font-semibold transition">
                            خوانده‌نشده
                        </button>

                        <button type="button" data-notification-filter="account"
                            class="notification-filter rounded-xl border px-4 py-2.5 font-pelak text-xs font-semibold transition">
                            حساب کاربری
                        </button>

                        <button type="button" data-notification-filter="program"
                            class="notification-filter rounded-xl border px-4 py-2.5 font-pelak text-xs font-semibold transition">
                            دوره و رویداد
                        </button>

                        <button type="button" data-notification-filter="system"
                            class="notification-filter rounded-xl border px-4 py-2.5 font-pelak text-xs font-semibold transition">
                            سیستم
                        </button>

                    </div>

                </div>

                <div id="notifications-list" class="flex flex-col">
                    <div class="px-6 py-16 text-center font-pelak text-sm text-slate-500">
                        در حال دریافت اعلان‌ها...
                    </div>
                </div>

            </div>

        </section>
    `;
}


function showNotificationMessage(title, description, isError = false) {
    const list = document.querySelector("#notifications-list");
    if (!list) return;

    list.innerHTML = `
        <div class="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <div class="flex size-12 items-center justify-center rounded-xl ${
                isError
                    ? "bg-red-50 text-red-600"
                    : "bg-blue1/10 text-blue1"
            }">
                <span class="text-xl">${isError ? "!" : "●"}</span>
            </div>

            <h3 class="font-pelak text-sm font-bold ${
                isError ? "text-red-700" : "text-slate-800"
            }">
                ${escapeNotificationHTML(title)}
            </h3>

            <p class="max-w-md font-pelak text-xs leading-7 text-slate-500">
                ${escapeNotificationHTML(description)}
            </p>
        </div>
    `;
}


function updateNotificationStats() {
    const total = document.querySelector("#total-notifications");
    const unread = document.querySelector("#unread-notifications");
    const today = document.querySelector("#today-notifications");
    const readAll = document.querySelector("#notification-read-all");

    const unreadCount = notifications.filter(item => !item.is_read).length;

    if (total) {
        total.textContent = notifications.length.toLocaleString("fa-IR");
    }

    if (unread) {
        unread.textContent = unreadCount.toLocaleString("fa-IR");
    }

    if (today) {
        today.textContent = notifications
            .filter(item => isNotificationToday(item.created_at))
            .length.toLocaleString("fa-IR");
    }

    if (readAll) {
        readAll.classList.toggle("hidden", unreadCount === 0);
    }
}


function updateNotificationFilters() {
    const filters = document.querySelector("#notification-filters");
    if (!filters) return;

    filters.querySelectorAll("[data-notification-filter]").forEach(button => {
        const active = button.dataset.notificationFilter === activeNotificationFilter;

        button.classList.toggle("bg-blue1", active);
        button.classList.toggle("text-white", active);
        button.classList.toggle("border-blue1", active);

        button.classList.toggle("bg-white", !active);
        button.classList.toggle("text-slate-600", !active);
        button.classList.toggle("border-slate-300", !active);
    });
}


function renderNotifications() {
    const list = document.querySelector("#notifications-list");
    if (!list) return;

    updateNotificationStats();
    updateNotificationFilters();

    let filtered = notifications;

    if (activeNotificationFilter === "unread") {
        filtered = notifications.filter(item => !item.is_read);
    } else if (activeNotificationFilter !== "all") {
        filtered = notifications.filter(
            item => item.category === activeNotificationFilter
        );
    }

    if (!filtered.length) {
        showNotificationMessage(
            notifications.length === 0
                ? "هنوز اعلانی ندارید"
                : "اعلانی در این بخش وجود ندارد",
            notifications.length === 0
                ? "اعلان‌های جدید در این قسمت نمایش داده می‌شوند."
                : "در حال حاضر اعلانی مطابق فیلتر انتخاب‌شده وجود ندارد."
        );
        return;
    }

    list.innerHTML = filtered.map(item => {
        const category = notificationCategories[item.category]
            || notificationCategories.general;

        return `
            <article class="flex items-start gap-4 border-b border-slate-100 px-5 py-5 last:border-b-0 transition ${
                item.is_read
                    ? "bg-white hover:bg-slate-50/70"
                    : "bg-blue1/[0.035] hover:bg-blue1/[0.06]"
            }">

                <div class="flex size-11 shrink-0 items-center justify-center rounded-xl ${category.iconStyle}">
                    <span class="text-lg font-bold">${category.icon}</span>
                </div>

                <div class="min-w-0 flex-1">

                    <div class="flex flex-wrap items-center gap-2">

                        <span class="rounded-lg border px-2.5 py-1 font-pelak text-[11px] font-semibold ${category.style}">
                            ${category.title}
                        </span>

                        ${
                            !item.is_read
                                ? `<span class="rounded-lg bg-blue1 px-2 py-1 font-pelak text-[10px] font-semibold text-white">
                                    جدید
                                   </span>`
                                : ""
                        }

                        <span class="mr-auto font-pelak text-[11px] text-slate-400">
                            ${formatNotificationDate(item.created_at)}
                        </span>

                    </div>

                    <h3 class="mt-3 break-words font-pelak text-sm font-bold text-slate-900">
                        ${escapeNotificationHTML(item.title)}
                    </h3>

                    <p class="mt-2 whitespace-pre-line break-words font-pelak text-[13px] leading-7 text-slate-600">
                        ${escapeNotificationHTML(item.message)}
                    </p>

                    ${
                        !item.is_read
                            ? `
                                <button
                                    type="button"
                                    data-notification-read="${item.id}"
                                    class="mt-3 rounded-lg border border-blue1/20 bg-white px-3 py-2 font-pelak text-[11px] font-semibold text-blue1 transition hover:bg-blue1/5 disabled:opacity-50"
                                >
                                    علامت‌گذاری به‌عنوان خوانده‌شده
                                </button>
                            `
                            : `
                                <p class="mt-3 font-pelak text-[11px] text-slate-400">
                                    خوانده‌شده
                                </p>
                            `
                    }

                </div>
            </article>
        `;
    }).join("");
}


async function markNotificationRead(id) {
    if (notificationLoading) return;

    const button = document.querySelector(
        `[data-notification-read="${id}"]`
    );

    if (button) button.disabled = true;

    notificationLoading = true;

    try {
        const result = await notificationRequest(`${id}/read/`, {
            method: "PATCH"
        });

        const notification = notifications.find(item => item.id === id);

        if (notification) {
            notification.is_read = true;
            notification.read_at = result.read_at;
        }

        renderNotifications();

    } catch (error) {
        console.error("Notification read error:", error);

        if (button) button.disabled = false;
        alert("ثبت وضعیت اعلان انجام نشد. دوباره تلاش کنید.");

    } finally {
        notificationLoading = false;
    }
}


async function markAllNotificationsRead() {
    if (notificationLoading) return;

    const button = document.querySelector("#notification-read-all");

    notificationLoading = true;
    if (button) button.disabled = true;

    try {
        await notificationRequest("read-all/", {
            method: "PATCH"
        });

        notifications.forEach(item => {
            item.is_read = true;
        });

        renderNotifications();

    } catch (error) {
        console.error("Notification read all error:", error);
        alert("خواندن همه اعلان‌ها انجام نشد.");

    } finally {
        notificationLoading = false;
        if (button) button.disabled = false;
    }
}


export async function initNotifications() {
    const list = document.querySelector("#notifications-list");
    const filters = document.querySelector("#notification-filters");
    const readAll = document.querySelector("#notification-read-all");

    if (!list || !filters || !readAll) return;

    notifications = [];
    activeNotificationFilter = "all";
    notificationLoading = false;

    updateNotificationFilters();

    filters.onclick = event => {
        const button = event.target.closest("[data-notification-filter]");

        if (!button || !filters.contains(button)) return;

        activeNotificationFilter = button.dataset.notificationFilter;
        renderNotifications();
    };

    list.onclick = event => {
        const button = event.target.closest("[data-notification-read]");
        if (!button) return;

        const id = Number(button.dataset.notificationRead);
        if (!Number.isInteger(id)) return;

        markNotificationRead(id);
    };

    readAll.onclick = () => {
        markAllNotificationsRead();
    };

    if (!getNotificationToken()) {
        showNotificationMessage(
            "ورود به حساب کاربری ضروری است",
            "برای مشاهده اعلان‌ها ابتدا وارد حساب کاربری شوید.",
            true
        );
        return;
    }

    try {
        const data = await notificationRequest();

        notifications = Array.isArray(data)
            ? data
            : Array.isArray(data.results)
                ? data.results
                : [];

        renderNotifications();

    } catch (error) {
        console.error("Notifications error:", error);

        showNotificationMessage(
            error.message === "AUTH_REQUIRED"
                ? "دسترسی به اعلان‌ها امکان‌پذیر نیست"
                : "دریافت اعلان‌ها ناموفق بود",
            error.message === "AUTH_REQUIRED"
                ? "لطفاً دوباره وارد حساب کاربری شوید."
                : "ارتباط با سرور را بررسی کنید و دوباره تلاش کنید.",
            true
        );
    }
}
