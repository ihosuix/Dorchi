
const SUPPORT_API = "http://127.0.0.1:8000/api/support/admin/conversations/";
const SUPPORT_POLL_INTERVAL = 3000;

let supportConversations = [];
let activeSupportConversation = null;
let activeSupportFilter = "all";
let supportSearchValue = "";
let supportIsLoading = false;

let supportPollingTimer = null;
let supportIsPolling = false;
let supportLastMessageId = 0;
let supportPageActive = false;

function formatSupportDate(value) {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function formatSupportTime(value) {
    if (!value) return "";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function getSupportPageName(page) {
    if (!page) return "صفحه نامشخص";

    const value = String(page).toLowerCase();

    const pages = [
        { match: "courses.html", title: "صفحه دوره‌ها" },
        { match: "detail.html", title: "جزئیات دوره" },
        { match: "reservation.html", title: "ثبت‌نام دوره" },
        { match: "dashboard.html", title: "پنل کاربری" },
        { match: "index.html", title: "صفحه اصلی" },
        { match: "blog", title: "بلاگ" },
        { match: "about", title: "درباره ما" },
        { match: "auth.html", title: "ورود و ثبت‌نام" }
    ];

    const found = pages.find(item => value.includes(item.match));
    return found ? found.title : page;
}

function escapeSupportHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getSupportStatus(status) {
    const statuses = {
        open: {
            title: "باز",
            style: "border border-emerald-200 bg-emerald-50 text-emerald-700",
            dot: "bg-emerald-500"
        },
        pending: {
            title: "نیازمند پاسخ",
            style: "border border-amber-200 bg-amber-50 text-amber-700",
            dot: "bg-amber-500"
        },
        closed: {
            title: "بسته‌شده",
            style: "border border-slate-200 bg-slate-100 text-slate-500",
            dot: "bg-slate-400"
        }
    };

    return statuses[status] || statuses.open;
}

const supportIcons = {
    message: `
        <svg class="size-5" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5Z"/>
        </svg>
    `,
    check: `
        <svg class="size-5" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="m8 12 3 3 5-6"/>
        </svg>
    `,
    clock: `
        <svg class="size-5" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        </svg>
    `,
    close: `
        <svg class="size-5" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="m9 9 6 6m0-6-6 6"/>
        </svg>
    `,
    search: `
        <svg class="size-4" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"/>
            <path d="m16 16 5 5"/>
        </svg>
    `,
    send: `
        <svg class="size-4" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m22 2-7 20-4-9-9-4 20-7Z"/>
            <path d="M22 2 11 13"/>
        </svg>
    `,
    location: `
        <svg class="size-4" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="2.5"/>
        </svg>
    `
};

function supportStatCard(id, label, icon, color, description) {
    return `
        <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-start justify-between gap-3">
                <div class="flex flex-col gap-3">
                    <span class="font-pelak text-xs font-semibold text-slate-500">
                        ${label}
                    </span>
                    <strong id="${id}" class="font-pelak text-3xl font-bold text-slate-900">
                        ۰
                    </strong>
                    <span class="font-pelak text-[11px] text-slate-400">
                        ${description}
                    </span>
                </div>
                <div class="flex size-12 shrink-0 items-center justify-center rounded-xl ${color}">
                    ${icon}
                </div>
            </div>
        </div>
    `;
}

export function adminSupportSection() {
    return `
        <section id="admin-support-section"
            class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Page Header -->
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            پشتیبانی کاربران
                        </h2>
                    </div>

                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        گفتگوهای کاربران را بررسی کنید و به درخواست‌های پشتیبانی پاسخ دهید.
                    </p>
                </div>

                <div class="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5">
                    <span class="relative flex size-2">
                        <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50"></span>
                        <span class="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
                    </span>
                    <span class="font-pelak text-xs font-semibold text-emerald-700">
                        پشتیبانی فعال
                    </span>
                </div>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                ${supportStatCard(
                    "support-stat-total",
                    "کل گفتگوها",
                    supportIcons.message,
                    "bg-blue1/10 text-blue1",
                    "تمام گفتگوهای ثبت‌شده"
                )}

                ${supportStatCard(
                    "support-stat-open",
                    "گفتگوهای باز",
                    supportIcons.check,
                    "bg-emerald-50 text-emerald-600",
                    "گفتگوهای در جریان"
                )}

                ${supportStatCard(
                    "support-stat-pending",
                    "نیازمند پاسخ",
                    supportIcons.clock,
                    "bg-amber-50 text-amber-600",
                    "در انتظار پاسخ پشتیبان"
                )}

                ${supportStatCard(
                    "support-stat-closed",
                    "گفتگوهای بسته‌شده",
                    supportIcons.close,
                    "bg-slate-100 text-slate-500",
                    "گفتگوهای پایان‌یافته"
                )}
            </div>

            <!-- Support Workspace -->
            <div class="grid grid-cols-1 items-start gap-5 xl:grid-cols-[350px_minmax(0,1fr)]">

                <!-- Conversations Sidebar -->
                <div class="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div class="border-b border-slate-200 bg-slate-50/80 p-5">

                        <div class="mb-5 flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3">
                                <div class="flex size-10 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                    ${supportIcons.message}
                                </div>
                                <div>
                                    <h3 class="font-pelak text-sm font-bold text-slate-900">
                                        گفتگوها
                                    </h3>
                                    <p class="mt-1 font-pelak text-[11px] text-slate-500">
                                        صندوق پیام‌های پشتیبانی
                                    </p>
                                </div>
                            </div>

                            <span id="support-list-count"
                                class="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 font-pelak text-[11px] font-semibold text-slate-600">
                                ۰ گفتگو
                            </span>
                        </div>

                        <!-- Search -->
                        <div class="relative">
                            <span class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                ${supportIcons.search}
                            </span>

                            <input id="support-search"
                                type="text"
                                placeholder="جست‌وجوی نام یا نام کاربری..."
                                class="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-4 pr-10 font-pelak text-xs text-slate-700 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10">
                        </div>

                        <!-- Filters -->
                        <div class="mt-4 flex flex-wrap gap-2">
                            <button type="button" data-support-filter="all"
                                class="support-filter rounded-lg border border-blue1 bg-blue1 px-3 py-2.5 font-pelak text-[11px] font-semibold text-white transition">
                                همه
                            </button>

                            <button type="button" data-support-filter="pending"
                                class="support-filter rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50">
                                نیازمند پاسخ
                            </button>

                            <button type="button" data-support-filter="open"
                                class="support-filter rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50">
                                باز
                            </button>

                            <button type="button" data-support-filter="closed"
                                class="support-filter rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50">
                                بسته‌شده
                            </button>
                        </div>
                    </div>

                    <!-- Conversation List -->
                    <div id="support-conversation-list"
                        class="flex min-h-[420px] max-h-[680px] flex-col overflow-y-auto">
                        <div class="flex flex-col items-center gap-4 p-12 text-center">
                            <div class="size-8 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                            <span class="font-pelak text-xs text-slate-500">
                                در حال دریافت گفتگوها...
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Chat Panel -->
                <div class="min-w-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <!-- Empty State -->
                    <div id="support-empty-state"
                        class="flex min-h-[650px] flex-col items-center justify-center p-8 text-center">

                        <div class="mb-5 flex size-20 items-center justify-center rounded-3xl bg-blue1/10 text-blue1">
                            <svg class="size-10" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.5"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5Z"/>
                                <path d="M8 10h9M8 14h6"/>
                            </svg>
                        </div>

                        <h3 class="font-pelak text-base font-bold text-slate-800">
                            گفتگویی انتخاب نشده است
                        </h3>

                        <p class="mt-3 max-w-sm font-pelak text-xs font-medium leading-8 text-slate-500">
                            برای مشاهده تاریخچه پیام‌ها و پاسخ‌گویی به کاربران، یک گفتگو را از فهرست انتخاب کنید.
                        </p>
                    </div>

                    <!-- Active Chat -->
                    <div id="support-chat-content"
                        class="hidden min-h-[650px] flex-col">

                        <!-- Chat Header -->
                        <div class="border-b border-slate-200 bg-white p-5 md:p-6">

                            <div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                                <div class="flex min-w-0 items-center gap-3">
                                    <div id="support-user-avatar"
                                        class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue1/10 font-pelak text-lg font-bold text-blue1">
                                        ک
                                    </div>

                                    <div class="min-w-0">
                                        <h3 id="support-user-name"
                                            class="truncate font-pelak text-sm font-bold text-slate-900">
                                            نام کاربر
                                        </h3>

                                        <p id="support-user-username"
                                            class="mt-1 font-pelak text-xs text-slate-500">
                                            نام کاربری
                                        </p>
                                    </div>
                                </div>

                                <div class="flex flex-wrap items-center gap-2">
                                    <span id="support-chat-status"
                                        class="rounded-lg px-3 py-2 font-pelak text-[11px] font-semibold">
                                        وضعیت گفتگو
                                    </span>

                                    <button id="support-toggle-status"
                                        type="button"
                                        class="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200 disabled:opacity-50">
                                        بستن گفتگو
                                    </button>
                                </div>
                            </div>

                            <!-- Page Information -->
                            <div class="mt-5 rounded-2xl border border-blue1/10 bg-blue1/5 p-4">

                                <div class="flex flex-wrap items-start justify-between gap-4">

                                    <div class="min-w-0">
                                        <p class="font-pelak text-[11px] text-slate-500">
                                            آخرین صفحه‌ای که کاربر از آن پیام داده
                                        </p>

                                        <div class="mt-2 flex items-center gap-2 text-blue1">
                                            ${supportIcons.location}

                                            <strong id="support-current-page"
                                                class="font-pelak text-xs font-semibold text-slate-800">
                                                صفحه نامشخص
                                            </strong>
                                        </div>
                                    </div>

                                    <div>
                                        <p class="font-pelak text-[11px] text-slate-500">
                                            آخرین فعالیت
                                        </p>

                                        <span id="support-last-activity"
                                            class="mt-2 block font-pelak text-xs font-semibold text-slate-700">
                                            —
                                        </span>
                                    </div>
                                </div>

                                <p id="support-page-url"
                                    dir="ltr"
                                    class="mt-3 break-all text-right font-pelak text-[10px] text-slate-400">
                                </p>
                            </div>
                        </div>

                        <!-- Messages -->
                        <div id="support-message-list"
                            class="flex max-h-[520px] min-h-[350px] flex-1 flex-col gap-5 overflow-y-auto bg-slate-50/70 p-5 md:p-6">
                            <div class="py-12 text-center font-pelak text-xs text-slate-500">
                                در حال دریافت پیام‌ها...
                            </div>
                        </div>

                        <!-- Reply Area -->
                        <div id="support-reply-area"
                            class="border-t border-slate-200 bg-white p-5 md:p-6">

                            <form id="support-reply-form" class="flex flex-col gap-4">

                                <label for="support-reply-input"
                                    class="font-pelak text-xs font-semibold text-slate-700">
                                    پاسخ به کاربر
                                </label>

                                <textarea id="support-reply-input"
                                    rows="3"
                                    maxlength="5000"
                                    placeholder="پاسخ خود را برای کاربر بنویسید..."
                                    class="w-full resize-y rounded-xl border border-slate-300 bg-white p-4 font-pelak text-xs leading-8 text-slate-800 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10"></textarea>

                                <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                                    <span class="font-pelak text-[11px] text-slate-500">
                                        پیام شما مستقیماً برای کاربر ارسال می‌شود.
                                    </span>

                                    <button id="support-send-button"
                                        type="submit"
                                        class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue1 px-6 py-3 font-pelak text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
                                        ${supportIcons.send}
                                        ارسال پاسخ
                                    </button>
                                </div>
                            </form>

                            <div id="support-closed-message"
                                class="hidden rounded-xl border border-slate-200 bg-slate-50 p-5 text-center font-pelak text-xs font-medium leading-7 text-slate-500">
                                این گفتگو بسته شده است. برای ارسال پیام، ابتدا آن را باز کنید.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="support-feedback"
                role="status"
                class="hidden rounded-xl border p-4 font-pelak text-xs">
            </div>

        </section>
    `;
}

export function initAdminSupport() {
    stopSupportPolling();

    supportPageActive = true;
    supportLastMessageId = 0;
    supportConversations = [];
    activeSupportConversation = null;
    activeSupportFilter = "all";
    supportSearchValue = "";
    supportIsLoading = false;
    supportIsPolling = false;

    const section = document.querySelector("#admin-support-section");
    const list = section?.querySelector("#support-conversation-list");

    if (!list) return;

    const token = localStorage.getItem("adminToken");

    if (!token) {
        list.innerHTML = `
            <div class="p-8 text-center font-pelak text-xs text-red-600">
                دسترسی مدیر معتبر نیست.
            </div>
        `;
        return;
    }

    const searchInput = section.querySelector("#support-search");
    const messageList = section.querySelector("#support-message-list");
    const chatContent = section.querySelector("#support-chat-content");
    const emptyState = section.querySelector("#support-empty-state");
    const replyForm = section.querySelector("#support-reply-form");
    const replyInput = section.querySelector("#support-reply-input");
    const sendButton = section.querySelector("#support-send-button");
    const toggleStatusButton = section.querySelector("#support-toggle-status");
    const feedback = section.querySelector("#support-feedback");

    function authHeaders(json = false) {
        const headers = {
            Authorization: `Token ${token}`
        };

        if (json) headers["Content-Type"] = "application/json";
        return headers;
    }

    function showFeedback(message, success = true) {
        feedback.textContent = message;
        feedback.className =
            "rounded-xl border p-4 font-pelak text-xs font-medium " +
            (success
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-600");
    }

    function updateStatistics() {
        const values = {
            "support-stat-total": supportConversations.length,
            "support-stat-open": supportConversations.filter(
                item => item.status === "open"
            ).length,
            "support-stat-pending": supportConversations.filter(
                item => item.status === "pending"
            ).length,
            "support-stat-closed": supportConversations.filter(
                item => item.status === "closed"
            ).length
        };

        Object.entries(values).forEach(([id, value]) => {
            const element = section.querySelector(`#${id}`);

            if (element) {
                element.textContent = value.toLocaleString("fa-IR");
            }
        });
    }

    function getFilteredConversations() {
        let result = [...supportConversations];

        if (activeSupportFilter !== "all") {
            result = result.filter(
                item => item.status === activeSupportFilter
            );
        }

        if (supportSearchValue) {
            result = result.filter(item => {
                const name = item.user?.full_name || "";
                const username = item.user?.username || "";

                return (
                    name.toLowerCase().includes(supportSearchValue) ||
                    username.toLowerCase().includes(supportSearchValue)
                );
            });
        }

        return result;
    }

    function renderConversationList() {
        const filtered = getFilteredConversations();

        section.querySelector("#support-list-count").textContent =
            `${filtered.length.toLocaleString("fa-IR")} گفتگو`;

        if (!filtered.length) {
            list.innerHTML = `
                <div class="flex min-h-[350px] flex-1 flex-col items-center justify-center p-8 text-center">
                    <div class="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        ${supportIcons.message}
                    </div>

                    <h3 class="font-pelak text-sm font-bold text-slate-800">
                        گفتگویی پیدا نشد
                    </h3>

                    <p class="mt-3 font-pelak text-xs leading-7 text-slate-500">
                        موردی مطابق جست‌وجو یا فیلتر انتخاب‌شده وجود ندارد.
                    </p>
                </div>
            `;
            return;
        }

        list.innerHTML = filtered.map(item => {
            const user = item.user || {};
            const status = getSupportStatus(item.status);
            const lastMessage = item.last_message?.message ||
                "هنوز پیامی ثبت نشده است.";

            const selected =
                String(activeSupportConversation) === String(item.id);

            const pageName = getSupportPageName(
                item.last_message?.page_title ||
                item.last_page_title ||
                item.last_message?.page_url ||
                item.last_page_url
            );

            return `
                <button type="button"
                    data-support-conversation="${escapeSupportHTML(item.id)}"
                    class="w-full border-b border-slate-100 p-4 text-right transition hover:bg-slate-50 ${
                        selected
                            ? "border-r-[3px] border-r-blue1 bg-blue1/5"
                            : "border-r-[3px] border-r-transparent"
                    }">

                    <div class="flex items-start gap-3">

                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 font-pelak text-sm font-bold text-blue1">
                            ${escapeSupportHTML(
                                (user.full_name || user.username || "ک").charAt(0)
                            )}
                        </div>

                        <div class="min-w-0 flex-1">

                            <div class="flex items-center justify-between gap-2">
                                <strong class="truncate font-pelak text-xs font-bold text-slate-900">
                                    ${escapeSupportHTML(
                                        user.full_name || user.username || "کاربر"
                                    )}
                                </strong>

                                ${item.unread_count > 0 ? `
                                    <span class="flex size-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-blue1 px-1 font-pelak text-[10px] font-semibold text-white">
                                        ${escapeSupportHTML(
                                            Number(item.unread_count).toLocaleString("fa-IR")
                                        )}
                                    </span>
                                ` : ""}
                            </div>

                            <p class="mt-2 truncate font-pelak text-[11px] leading-6 text-slate-500">
                                ${escapeSupportHTML(lastMessage)}
                            </p>

                            <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
                                <span class="max-w-[130px] truncate font-pelak text-[10px] text-slate-400">
                                    ${escapeSupportHTML(pageName)}
                                </span>

                                <span class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-pelak text-[10px] font-semibold ${status.style}">
                                    <span class="size-1.5 rounded-full ${status.dot}"></span>
                                    ${status.title}
                                </span>
                            </div>
                        </div>
                    </div>
                </button>
            `;
        }).join("");
    }

    function renderMessages(messages, append = false) {
        if (!Array.isArray(messages) || !messages.length) {
            if (!append) {
                messageList.innerHTML = `
                    <div class="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
                        <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            ${supportIcons.message}
                        </div>
                        <p class="font-pelak text-xs text-slate-500">
                            هنوز پیامی در این گفتگو ثبت نشده است.
                        </p>
                    </div>
                `;
            }
            return;
        }

        const wasNearBottom =
            messageList.scrollHeight -
            messageList.scrollTop -
            messageList.clientHeight < 100;

        const html = messages.map(message => {
            const isAdmin = message.sender_type === "admin";
            const pageTitle = message.page_title || message.page_url || "";

            return `
                <div class="flex flex-col ${
                    isAdmin ? "items-start" : "items-end"
                }"
                    data-support-message-id="${escapeSupportHTML(message.id)}">

                    <div class="max-w-[85%] rounded-2xl px-4 py-3.5 shadow-sm md:max-w-[75%] ${
                        isAdmin
                            ? "rounded-tr-sm bg-blue1 text-white"
                            : "rounded-tl-sm border border-slate-200 bg-white text-slate-800"
                    }">

                        <p class="whitespace-pre-wrap break-words font-pelak text-xs leading-8">
                            ${escapeSupportHTML(message.message)}
                        </p>
                    </div>

                    <div class="mt-2 flex flex-wrap items-center gap-2 font-pelak text-[10px] text-slate-400">
                        <span>${isAdmin ? "پشتیبانی دورچی" : "کاربر"}</span>
                        <span>•</span>
                        <span>${formatSupportTime(message.created_at)}</span>

                        ${!isAdmin && pageTitle ? `
                            <span>•</span>
                            <span class="text-blue1">
                                ${escapeSupportHTML(getSupportPageName(pageTitle))}
                            </span>
                        ` : ""}
                    </div>
                </div>
            `;
        }).join("");

        if (append) {
            const emptyMessage = messageList.querySelector(".text-center");

            if (emptyMessage) {
                messageList.innerHTML = "";
            }

            messageList.insertAdjacentHTML("beforeend", html);
        } else {
            messageList.innerHTML = html;
        }

        if (!append || wasNearBottom) {
            messageList.scrollTop = messageList.scrollHeight;
        }
    }

    function renderActiveConversation(conversation) {
        if (!conversation) {
            chatContent.classList.add("hidden");
            chatContent.classList.remove("flex");
            emptyState.classList.remove("hidden");
            return;
        }

        emptyState.classList.add("hidden");
        chatContent.classList.remove("hidden");
        chatContent.classList.add("flex");

        const user = conversation.user || {};
        const status = getSupportStatus(conversation.status);

        section.querySelector("#support-user-name").textContent =
            user.full_name || "کاربر";

        section.querySelector("#support-user-username").textContent =
            user.username ? `@${user.username}` : "نام کاربری ثبت نشده";

        section.querySelector("#support-user-avatar").textContent =
            (user.full_name || user.username || "ک").charAt(0);

        const pageUrl = conversation.last_page_url ||
            conversation.last_message?.page_url || "";

        const pageTitle = conversation.last_page_title ||
            conversation.last_message?.page_title || pageUrl;

        section.querySelector("#support-current-page").textContent =
            getSupportPageName(pageTitle);

        section.querySelector("#support-page-url").textContent = pageUrl;

        section.querySelector("#support-last-activity").textContent =
            formatSupportTime(conversation.updated_at);

        const statusElement = section.querySelector("#support-chat-status");

        statusElement.innerHTML = `
            <span class="inline-flex items-center gap-2">
                <span class="size-1.5 rounded-full ${status.dot}"></span>
                ${status.title}
            </span>
        `;

        statusElement.className =
            `rounded-lg px-3 py-2 font-pelak text-[11px] font-semibold ${status.style}`;

        const isClosed = conversation.status === "closed";

        toggleStatusButton.textContent =
            isClosed ? "بازکردن گفتگو" : "بستن گفتگو";

        replyForm.classList.toggle("hidden", isClosed);

        section.querySelector("#support-closed-message")
            .classList.toggle("hidden", !isClosed);
    }

    function mergeConversations(data) {
        const incoming = Array.isArray(data)
            ? data
            : Array.isArray(data.results)
                ? data.results
                : [];

        supportConversations = incoming;

        updateStatistics();
        renderConversationList();

        const selected = supportConversations.find(
            item => String(item.id) === String(activeSupportConversation)
        );

        if (selected) {
            renderActiveConversation(selected);
        } else if (activeSupportConversation) {
            activeSupportConversation = null;
            supportLastMessageId = 0;
            renderActiveConversation(null);
        }
    }

    async function loadConversations(showLoading = false) {
        if (supportIsLoading || !supportPageActive) return;

        supportIsLoading = true;

        if (showLoading) {
            list.innerHTML = `
                <div class="flex flex-col items-center gap-4 p-12 text-center">
                    <div class="size-8 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                    <p class="font-pelak text-xs text-slate-500">
                        در حال دریافت گفتگوها...
                    </p>
                </div>
            `;
        }

        try {
            const response = await fetch(SUPPORT_API, {
                headers: authHeaders()
            });

            if (!response.ok) {
                throw new Error("دریافت گفتگوها با خطا مواجه شد.");
            }

            const data = await response.json();

            if (!supportPageActive) return;

            mergeConversations(data);

        } catch (error) {
            console.error("Support conversations error:", error);

            if (showLoading && supportPageActive) {
                list.innerHTML = `
                    <div class="p-8 text-center">
                        <div class="rounded-xl border border-red-200 bg-red-50 p-5">
                            <p class="font-pelak text-xs leading-7 text-red-600">
                                دریافت گفتگوها ممکن نیست. اتصال به سرور را بررسی کنید.
                            </p>
                        </div>
                    </div>
                `;
            }

        } finally {
            supportIsLoading = false;
        }
    }

    async function loadConversation(id, initial = true) {
        activeSupportConversation = id;

        if (initial) {
            supportLastMessageId = 0;
            renderConversationList();

            messageList.innerHTML = `
                <div class="flex flex-col items-center gap-4 py-12 text-center">
                    <div class="size-8 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                    <p class="font-pelak text-xs text-slate-500">
                        در حال دریافت پیام‌ها...
                    </p>
                </div>
            `;

            const selected = supportConversations.find(
                item => String(item.id) === String(id)
            );

            renderActiveConversation(selected);
        }

        try {
            const controller = new AbortController();

            const timeout = setTimeout(() => {
                controller.abort();
            }, 15000);

            let response;

            try {
                response = await fetch(`${SUPPORT_API}${id}/`, {
                    headers: authHeaders(),
                    signal: controller.signal
                });
            } finally {
                clearTimeout(timeout);
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "دریافت تاریخچه گفتگو با خطا مواجه شد."
                );
            }

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(id)
            ) {
                return;
            }

            const conversation = data.conversation || data;

            const messages = Array.isArray(data.messages)
                ? data.messages
                : Array.isArray(conversation.messages)
                    ? conversation.messages
                    : [];

            const index = supportConversations.findIndex(
                item => String(item.id) === String(id)
            );

            if (index !== -1) {
                supportConversations[index] = {
                    ...supportConversations[index],
                    ...conversation
                };
            }

            renderActiveConversation(conversation);
            renderMessages(messages);

            supportLastMessageId = messages.reduce(
                (max, message) => Math.max(max, Number(message.id) || 0),
                0
            );

            renderConversationList();

        } catch (error) {
            console.error("Support conversation detail error:", error);

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(id)
            ) {
                return;
            }

            messageList.innerHTML = `
                <div class="rounded-xl border border-red-200 bg-red-50 p-5 text-center font-pelak text-xs leading-8 text-red-600">
                    ${error.name === "AbortError"
                        ? "زمان دریافت پیام‌ها به پایان رسید. دوباره گفتگو را انتخاب کنید."
                        : "دریافت پیام‌ها امکان‌پذیر نیست. اتصال به سرور را بررسی کنید."}
                </div>
            `;
        }
    }

    async function pollNewMessages() {
        if (
            !supportPageActive ||
            !activeSupportConversation ||
            supportIsPolling
        ) return;

        supportIsPolling = true;

        const conversationId = activeSupportConversation;

        try {
            const response = await fetch(
                `${SUPPORT_API}${conversationId}/?after_id=${supportLastMessageId}`,
                {
                    headers: authHeaders()
                }
            );

            if (!response.ok) {
                throw new Error("دریافت پیام‌های جدید ناموفق بود.");
            }

            const data = await response.json();

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(conversationId)
            ) return;

            const conversation = data.conversation || data;

            const messages = Array.isArray(data.messages)
                ? data.messages
                : Array.isArray(conversation.messages)
                    ? conversation.messages
                    : [];

            if (messages.length) {
                const newMessages = messages.filter(
                    message => Number(message.id) > supportLastMessageId
                );

                if (newMessages.length) {
                    renderMessages(newMessages, true);

                    supportLastMessageId = Math.max(
                        supportLastMessageId,
                        ...newMessages.map(message => Number(message.id) || 0)
                    );

                    await loadConversations();
                }
            }

            const index = supportConversations.findIndex(
                item => String(item.id) === String(conversationId)
            );

            if (index !== -1) {
                supportConversations[index] = {
                    ...supportConversations[index],
                    ...conversation
                };

                renderActiveConversation(supportConversations[index]);
                renderConversationList();
            }

        } catch (error) {
            console.error("Support polling error:", error);

        } finally {
            supportIsPolling = false;
        }
    }

    function startSupportPolling() {
        if (supportPollingTimer) {
            clearInterval(supportPollingTimer);
            supportPollingTimer = null;
        }

        supportPollingTimer = setInterval(async () => {
            if (!supportPageActive) {
                clearInterval(supportPollingTimer);
                supportPollingTimer = null;
                return;
            }

            await loadConversations();
            await pollNewMessages();

        }, SUPPORT_POLL_INTERVAL);
    }

    // انتخاب گفتگو
    list.addEventListener("click", event => {
        const button = event.target.closest("[data-support-conversation]");

        if (!button) return;

        loadConversation(button.dataset.supportConversation);
    });

    // جست‌وجو
    searchInput.addEventListener("input", () => {
        supportSearchValue = searchInput.value.trim().toLowerCase();
        renderConversationList();
    });

    // فیلتر گفتگوها
    section.querySelectorAll("[data-support-filter]").forEach(button => {
        button.addEventListener("click", () => {
            activeSupportFilter = button.dataset.supportFilter;

            section.querySelectorAll("[data-support-filter]").forEach(item => {
                const active =
                    item.dataset.supportFilter === activeSupportFilter;

                item.className = active
                    ? "support-filter rounded-lg border border-blue1 bg-blue1 px-3 py-2.5 font-pelak text-[11px] font-semibold text-white transition"
                    : "support-filter rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50";
            });

            renderConversationList();
        });
    });

    // ارسال پاسخ
    replyForm.addEventListener("submit", async event => {
        event.preventDefault();

        const message = replyInput.value.trim();

        if (!message || !activeSupportConversation) return;

        sendButton.disabled = true;
        sendButton.textContent = "در حال ارسال...";

        try {
            const conversationId = activeSupportConversation;

            const response = await fetch(
                `${SUPPORT_API}${conversationId}/messages/`,
                {
                    method: "POST",
                    headers: authHeaders(true),
                    body: JSON.stringify({ message })
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.detail || "ارسال پاسخ با خطا مواجه شد."
                );
            }

            replyInput.value = "";

            await loadConversation(conversationId, true);
            await loadConversations();

            showFeedback("پاسخ با موفقیت ارسال شد.");

        } catch (error) {
            showFeedback(error.message, false);

        } finally {
            sendButton.disabled = false;
            sendButton.innerHTML = `
                ${supportIcons.send}
                ارسال پاسخ
            `;
        }
    });

    // بستن یا بازکردن گفتگو
    toggleStatusButton.addEventListener("click", async () => {
        if (!activeSupportConversation) return;

        const conversation = supportConversations.find(
            item => String(item.id) === String(activeSupportConversation)
        );

        if (!conversation) return;

        const conversationId = activeSupportConversation;

        const newStatus =
            conversation.status === "closed" ? "open" : "closed";

        toggleStatusButton.disabled = true;

        try {
            const response = await fetch(
                `${SUPPORT_API}${conversationId}/`,
                {
                    method: "PATCH",
                    headers: authHeaders(true),
                    body: JSON.stringify({ status: newStatus })
                }
            );

            if (!response.ok) {
                throw new Error("تغییر وضعیت گفتگو انجام نشد.");
            }

            await loadConversations();

            const updated = supportConversations.find(
                item => String(item.id) === String(conversationId)
            );

            if (updated) {
                renderActiveConversation(updated);
            }

            showFeedback(
                newStatus === "closed"
                    ? "گفتگو بسته شد."
                    : "گفتگو دوباره باز شد."
            );

        } catch (error) {
            showFeedback(error.message, false);

        } finally {
            toggleStatusButton.disabled = false;
        }
    });

    // دریافت اولیه و شروع Polling
    loadConversations(true).then(() => {
        if (supportPageActive) {
            startSupportPolling();
        }
    });
}

// توقف Polling هنگام خروج از صفحه
export function stopSupportPolling() {
    if (supportPollingTimer) {
        clearInterval(supportPollingTimer);
        supportPollingTimer = null;
    }

    supportPageActive = false;
}
