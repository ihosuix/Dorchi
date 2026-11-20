
const NOTIFICATION_API = "http://127.0.0.1:8000/api/notifications/admin/";

let adminNotifications = [];
let activeAdminNotificationType = "all";

function escapeAdminNotificationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

const notificationIcon = `
    <svg class="size-5" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/>
        <path d="M10 21h4"/>
    </svg>
`;

export function adminNotificationsSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Heading -->
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            اعلان‌ها
                        </h2>
                    </div>
                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        اطلاع‌رسانی‌ها و اعلان‌های ارسال‌شده به کاربران سامانه را مدیریت کنید.
                    </p>
                </div>

                <button id="open-admin-notification-form" type="button"
                    class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition hover:opacity-90">
                    <svg class="size-4" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <path d="M12 5v14M5 12h14"/>
                    </svg>
                    ایجاد اعلان جدید
                </button>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                کل اعلان‌های ثبت‌شده
                            </span>
                            <strong id="admin-total-notifications"
                                class="font-pelak text-3xl font-bold text-slate-900">۰</strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                اطلاعیه‌های ثبت‌شده در سامانه
                            </span>
                        </div>
                        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            ${notificationIcon}
                        </div>
                    </div>
                    <div class="absolute bottom-0 right-0 h-1 w-full bg-blue1"></div>
                </div>

                <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                اعلان‌های امروز
                            </span>
                            <strong id="admin-today-notifications"
                                class="font-pelak text-3xl font-bold text-emerald-600">۰</strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                اطلاعیه‌های ثبت‌شده در روز جاری
                            </span>
                        </div>
                        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="4" width="18" height="17" rx="2"/>
                                <path d="M8 2v4M16 2v4M3 10h18M9 15l2 2 4-4"/>
                            </svg>
                        </div>
                    </div>
                    <div class="absolute bottom-0 right-0 h-1 w-full bg-emerald-500"></div>
                </div>
            </div>

            <!-- List Panel -->
            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div class="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/80 p-5 md:p-6">

                    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div class="flex items-center gap-3">
                            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                ${notificationIcon}
                            </div>
                            <div class="flex flex-col gap-1">
                                <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                    اعلان‌های ثبت‌شده
                                </h3>
                                <p class="font-pelak text-xs font-medium text-slate-500">
                                    فهرست اطلاعیه‌های ارسال‌شده توسط مدیریت
                                </p>
                            </div>
                        </div>

                        <div class="relative w-full md:w-72">
                            <svg class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="1.8" stroke-linecap="round">
                                <circle cx="11" cy="11" r="7"/>
                                <path d="m16 16 5 5"/>
                            </svg>
                            <input id="admin-notification-search" type="text"
                                placeholder="جست‌وجو در اعلان‌ها..."
                                class="w-full rounded-xl border border-slate-300 bg-white py-3 pl-4 pr-10 font-pelak text-xs text-slate-700 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10">
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <span class="ml-1 font-pelak text-xs font-medium text-slate-500">
                            دسته‌بندی:
                        </span>

                        <button type="button" data-admin-notification-type="all"
                            class="admin-notification-type rounded-xl border border-blue1 bg-blue1 px-4 py-2.5 font-pelak text-xs font-semibold text-white transition">
                            همه موارد
                        </button>
                        <button type="button" data-admin-notification-type="general"
                            class="admin-notification-type rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-blue1/5">
                            عمومی
                        </button>
                        <button type="button" data-admin-notification-type="account"
                            class="admin-notification-type rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-blue1/5">
                            حساب کاربری
                        </button>
                        <button type="button" data-admin-notification-type="program"
                            class="admin-notification-type rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-blue1/5">
                            دوره و رویداد
                        </button>
                        <button type="button" data-admin-notification-type="system"
                            class="admin-notification-type rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-blue1/5">
                            سیستمی
                        </button>
                    </div>
                </div>

                <div class="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 md:px-6">
                    <h4 class="font-pelak text-sm font-bold text-slate-900">
                        فهرست اعلان‌ها
                    </h4>
                    <span id="admin-notification-result-count"
                        class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-pelak text-xs font-semibold text-slate-600">
                        ۰ مورد
                    </span>
                </div>

                <div id="admin-notifications-list" class="flex flex-col gap-3 p-5 md:p-6">
                    <div class="flex flex-col items-center gap-4 py-12">
                        <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                        <p class="font-pelak text-sm text-slate-500">
                            در حال دریافت اعلان‌ها...
                        </p>
                    </div>
                </div>
            </div>

            <!-- Create Modal -->
            <div id="admin-create-notification-modal"
                role="dialog" aria-modal="true"
                class="fixed inset-0 z-[100] hidden items-center justify-center bg-slate-950/50 p-4">

                <div class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                    <div class="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5">
                        <div class="flex items-center gap-3">
                            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                ${notificationIcon}
                            </div>
                            <div class="flex flex-col gap-1">
                                <h2 class="font-pelak text-base font-bold text-slate-900">
                                    ایجاد اعلان جدید
                                </h2>
                                <p class="font-pelak text-xs text-slate-500">
                                    ارسال اطلاعیه برای کاربران سامانه
                                </p>
                            </div>
                        </div>

                        <button id="close-admin-notification-modal" type="button"
                            aria-label="بستن پنجره"
                            class="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100">
                            <svg class="size-5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2" stroke-linecap="round">
                                <path d="M6 6l12 12M18 6 6 18"/>
                            </svg>
                        </button>
                    </div>

                    <form id="admin-create-notification-form"
                        class="flex min-h-0 flex-col gap-5 overflow-y-auto p-6">

                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div class="flex flex-col gap-2">
                                <label for="admin-notification-audience"
                                    class="font-pelak text-xs font-semibold text-slate-700">
                                    مخاطبان اعلان
                                </label>
                                <select id="admin-notification-audience" required
                                    class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none focus:border-blue1">
                                    <option value="all">همه کاربران</option>
                                    <option value="normal">کاربران عادی</option>
                                    <option value="organizer">برگزارکنندگان</option>
                                </select>
                                <p class="font-pelak text-[11px] leading-6 text-slate-400">
                                    گروه دریافت‌کننده اعلان را انتخاب کنید.
                                </p>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="admin-notification-category"
                                    class="font-pelak text-xs font-semibold text-slate-700">
                                    دسته‌بندی اعلان
                                </label>
                                <select id="admin-notification-category" required
                                    class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none focus:border-blue1">
                                    <option value="general">اطلاعیه عمومی</option>
                                    <option value="account">حساب کاربری</option>
                                    <option value="program">دوره و رویداد</option>
                                    <option value="system">اطلاعیه سیستمی</option>
                                </select>
                            </div>
                        </div>

                        <div class="flex flex-col gap-2">
                            <label for="admin-notification-title"
                                class="font-pelak text-xs font-semibold text-slate-700">
                                عنوان اعلان
                            </label>
                            <input id="admin-notification-title" type="text"
                                maxlength="100" required
                                placeholder="مثلاً اطلاعیه ثبت‌نام دوره جدید"
                                class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-sm text-slate-800 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10">
                        </div>

                        <div class="flex flex-col gap-2">
                            <label for="admin-notification-description"
                                class="font-pelak text-xs font-semibold text-slate-700">
                                متن اعلان
                            </label>
                            <textarea id="admin-notification-description"
                                rows="5" maxlength="1000" required
                                placeholder="متن اطلاعیه را وارد کنید..."
                                class="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-sm leading-7 text-slate-800 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10"></textarea>

                            <div class="flex justify-between gap-3">
                                <span class="font-pelak text-[11px] text-slate-400">
                                    حداکثر ۱۰۰۰ کاراکتر
                                </span>
                                <span id="admin-notification-char-count"
                                    class="font-pelak text-[11px] text-slate-500">
                                    ۰ / ۱۰۰۰
                                </span>
                            </div>
                        </div>

                        <!-- Live Preview -->
                        <div class="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 md:p-5">
                            <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <h3 class="font-pelak text-sm font-bold text-slate-800">
                                    پیش‌نمایش اعلان
                                </h3>
                                <span class="rounded-lg bg-white px-3 py-1.5 font-pelak text-[11px] text-slate-500">
                                    نمونه نمایش برای کاربر
                                </span>
                            </div>

                            <div class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                                <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                    ${notificationIcon}
                                </div>
                                <div class="min-w-0 flex-1">
                                    <h4 id="admin-notification-preview-title"
                                        class="break-words font-pelak text-sm font-bold text-slate-900">
                                        عنوان اعلان
                                    </h4>
                                    <p id="admin-notification-preview-description"
                                        class="mt-2 whitespace-pre-line break-words font-pelak text-xs leading-7 text-slate-500">
                                        متن اعلان در این قسمت نمایش داده می‌شود.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p id="admin-notification-form-error" role="alert"
                            class="hidden rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-pelak text-xs text-red-600"></p>

                        <div class="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                            <button id="cancel-admin-notification" type="button"
                                class="flex-1 rounded-xl border border-slate-200 bg-slate-100 px-5 py-3.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-slate-200">
                                انصراف
                            </button>
                            <button id="admin-submit-notification" type="submit"
                                class="flex-1 rounded-xl bg-blue1 px-5 py-3.5 font-pelak text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
                                ثبت و ارسال اعلان
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div id="admin-notification-feedback"
                role="status"
                class="hidden rounded-xl border p-4 font-pelak text-xs"></div>

        </section>
    `;
}


export function initAdminNotifications() {

    const list = document.querySelector("#admin-notifications-list");
    if (!list) return;

    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {
        list.innerHTML = `
            <div class="rounded-2xl border border-red-200 bg-red-50 p-8 text-center font-pelak text-sm text-red-600">
                دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.
            </div>
        `;
        return;
    }

    const totalElement = document.querySelector("#admin-total-notifications");
    const todayElement = document.querySelector("#admin-today-notifications");
    const resultCount = document.querySelector("#admin-notification-result-count");
    const searchInput = document.querySelector("#admin-notification-search");

    const modal = document.querySelector("#admin-create-notification-modal");
    const form = document.querySelector("#admin-create-notification-form");

    const titleInput = document.querySelector("#admin-notification-title");
    const descriptionInput = document.querySelector("#admin-notification-description");
    const categoryInput = document.querySelector("#admin-notification-category");
    const audienceInput = document.querySelector("#admin-notification-audience");

    const formError = document.querySelector("#admin-notification-form-error");
    const feedback = document.querySelector("#admin-notification-feedback");
    const submitButton = document.querySelector("#admin-submit-notification");

    const previewTitle = document.querySelector("#admin-notification-preview-title");
    const previewDescription = document.querySelector("#admin-notification-preview-description");
    const charCount = document.querySelector("#admin-notification-char-count");

    const typeStyles = {
        account: {
            title: "حساب کاربری",
            style: "border-amber-200 bg-amber-50 text-amber-700"
        },
        program: {
            title: "دوره و رویداد",
            style: "border-blue-200 bg-blue-50 text-blue-700"
        },
        system: {
            title: "سیستمی",
            style: "border-violet-200 bg-violet-50 text-violet-700"
        },
        general: {
            title: "اطلاعیه عمومی",
            style: "border-blue1/15 bg-blue1/5 text-blue1"
        }
    };

    const audienceLabels = {
        all: "همه کاربران",
        normal: "کاربران عادی",
        organizer: "برگزارکنندگان"
    };

    function getNotificationType(type) {
        return typeStyles[type] || typeStyles.general;
    }

    function formatNotificationDate(dateValue) {
        if (!dateValue) return { date: "—", time: "—" };

        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) {
            return { date: "—", time: "—" };
        }

        return {
            date: date.toLocaleDateString("fa-IR"),
            time: date.toLocaleTimeString("fa-IR", {
                hour: "2-digit",
                minute: "2-digit"
            })
        };
    }

    function isToday(dateValue) {
        if (!dateValue) return false;

        const date = new Date(dateValue);
        const today = new Date();

        return (
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate()
        );
    }

    function showFeedback(message, success = true) {
        feedback.textContent = message;

        feedback.className = success
            ? "rounded-xl border border-emerald-200 bg-emerald-50 p-4 font-pelak text-xs font-medium text-emerald-700"
            : "rounded-xl border border-red-200 bg-red-50 p-4 font-pelak text-xs font-medium text-red-600";
    }

    function showFormError(message) {
        formError.textContent = message;
        formError.classList.remove("hidden");
    }

    async function loadNotifications() {
        list.innerHTML = `
            <div class="flex flex-col items-center gap-4 py-12">
                <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                <p class="font-pelak text-sm text-slate-500">
                    در حال دریافت اعلان‌ها...
                </p>
            </div>
        `;

        try {
            const response = await fetch(NOTIFICATION_API, {
                method: "GET",
                headers: {
                    "Authorization": `Token ${adminToken}`,
                    "Content-Type": "application/json"
                }
            });

            if (response.status === 401 || response.status === 403) {
                list.innerHTML = `
                    <div class="rounded-2xl border border-red-200 bg-red-50 p-8 text-center font-pelak text-sm text-red-600">
                        دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.
                    </div>
                `;
                return;
            }

            if (!response.ok) {
                throw new Error("دریافت اعلان‌ها با خطا مواجه شد.");
            }

            const data = await response.json();

            adminNotifications = Array.isArray(data)
                ? data
                : Array.isArray(data.results)
                    ? data.results
                    : [];

            renderNotifications();

        } catch (error) {
            list.innerHTML = `
                <div class="rounded-2xl border border-red-200 bg-red-50/50 p-8 text-center">
                    <p class="font-pelak text-sm font-medium text-red-600">
                        دریافت اعلان‌ها امکان‌پذیر نیست. اتصال بک‌اند را بررسی کنید.
                    </p>
                    <button type="button" data-admin-retry-notifications
                        class="mt-4 rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white">
                        تلاش مجدد
                    </button>
                </div>
            `;
            console.error("Notifications GET Error:", error);
        }
    }

    function getFilteredNotifications() {
        let result = [...adminNotifications];

        if (activeAdminNotificationType !== "all") {
            result = result.filter(item =>
                item.category === activeAdminNotificationType
            );
        }

        const search = searchInput.value.trim().toLowerCase();

        if (search) {
            result = result.filter(item =>
                (item.title || "").toLowerCase().includes(search) ||
                (item.message || "").toLowerCase().includes(search)
            );
        }

        return result;
    }

    function renderNotifications() {
        const todayCount = adminNotifications.filter(item =>
            isToday(item.created_at)
        ).length;

        totalElement.textContent = adminNotifications.length.toLocaleString("fa-IR");
        todayElement.textContent = todayCount.toLocaleString("fa-IR");

        const filtered = getFilteredNotifications();
        resultCount.textContent = `${filtered.length.toLocaleString("fa-IR")} مورد`;

        if (!filtered.length) {
            list.innerHTML = `
                <div class="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center">
                    <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        ${notificationIcon}
                    </div>
                    <h3 class="font-pelak text-sm font-bold text-slate-800">
                        اعلانی پیدا نشد
                    </h3>
                    <p class="font-pelak text-xs font-medium leading-7 text-slate-500">
                        هنوز اعلانی ثبت نشده یا نتیجه‌ای مطابق جست‌وجوی شما وجود ندارد.
                    </p>
                </div>
            `;
            return;
        }

        list.innerHTML = filtered.map(item => {
            const type = getNotificationType(item.category);
            const dateTime = formatNotificationDate(item.created_at);
            const audienceLabel = audienceLabels[item.audience] || "نامشخص";

            return `
                <article class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm md:p-6">

                    <div class="flex items-start gap-3">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl ${type.style}">
                            ${notificationIcon}
                        </div>

                        <div class="flex min-w-0 flex-1 flex-col gap-3">
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <h3 class="break-words font-pelak text-sm font-bold leading-7 text-slate-900">
                                    ${escapeAdminNotificationHTML(item.title)}
                                </h3>

                                <button type="button"
                                    data-admin-delete-notification="${escapeAdminNotificationHTML(item.id)}"
                                    title="حذف اعلان"
                                    aria-label="حذف اعلان"
                                    class="flex size-9 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100 disabled:opacity-50">
                                    <svg class="size-4" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" stroke-width="1.8"
                                        stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/>
                                    </svg>
                                </button>
                            </div>

                            <p class="whitespace-pre-line break-words font-pelak text-[13px] font-medium leading-8 text-slate-600">
                                ${escapeAdminNotificationHTML(item.message)}
                            </p>

                            <div class="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                                <span class="rounded-lg border px-3 py-1.5 font-pelak text-[11px] font-semibold ${type.style}">
                                    ${type.title}
                                </span>

                                <span class="rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 font-pelak text-[11px] font-semibold text-blue1">
                                    ${audienceLabel}
                                </span>

                                <span class="font-pelak text-[11px] text-slate-400">
                                    ${dateTime.date} | ${dateTime.time}
                                </span>
                            </div>
                        </div>
                    </div>

                </article>
            `;
        }).join("");
    }

    function updatePreview() {
        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();

        previewTitle.textContent = title || "عنوان اعلان";
        previewDescription.textContent =
            description || "متن اعلان در این قسمت نمایش داده می‌شود.";

        charCount.textContent =
            `${description.length.toLocaleString("fa-IR")} / ۱۰۰۰`;
    }

    function openCreateModal() {
        form.reset();
        formError.classList.add("hidden");
        updatePreview();

        modal.classList.remove("hidden");
        modal.classList.add("flex");
        titleInput.focus();
    }

    function closeCreateModal() {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        formError.classList.add("hidden");
    }

    titleInput.addEventListener("input", updatePreview);
    descriptionInput.addEventListener("input", updatePreview);

    form.addEventListener("submit", async event => {
        event.preventDefault();
        formError.classList.add("hidden");

        const title = titleInput.value.trim();
        const message = descriptionInput.value.trim();
        const category = categoryInput.value;
        const audience = audienceInput.value;

        if (!title || !message) {
            showFormError("عنوان و متن اعلان را وارد کنید.");
            return;
        }

        if (title.length > 100 || message.length > 1000) {
            showFormError("طول عنوان یا متن اعلان بیشتر از حد مجاز است.");
            return;
        }

        const payload = { title, message, category, audience };

        submitButton.disabled = true;
        submitButton.textContent = "در حال ثبت اعلان...";
        submitButton.classList.add("opacity-60", "cursor-not-allowed");

        try {
            const response = await fetch(NOTIFICATION_API, {
                method: "POST",
                headers: {
                    "Authorization": `Token ${adminToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json().catch(() => ({}));

            if (response.status === 401 || response.status === 403) {
                throw new Error("دسترسی مدیر معتبر نیست.");
            }

            if (!response.ok) {
                throw new Error(
                    data.detail ||
                    data.title?.[0] ||
                    data.message?.[0] ||
                    "ثبت اعلان با خطا مواجه شد."
                );
            }

            closeCreateModal();
            form.reset();
            updatePreview();

            showFeedback("اعلان با موفقیت در سامانه ثبت شد.");
            await loadNotifications();

        } catch (error) {
            showFormError(error.message);
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "ثبت و ارسال اعلان";
            submitButton.classList.remove("opacity-60", "cursor-not-allowed");
        }
    });

    document.querySelector("#open-admin-notification-form")
        .addEventListener("click", openCreateModal);

    document.querySelector("#close-admin-notification-modal")
        .addEventListener("click", closeCreateModal);

    document.querySelector("#cancel-admin-notification")
        .addEventListener("click", closeCreateModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeCreateModal();
    });

    document.querySelectorAll("[data-admin-notification-type]")
        .forEach(button => {
            button.addEventListener("click", () => {
                activeAdminNotificationType =
                    button.dataset.adminNotificationType;

                document.querySelectorAll("[data-admin-notification-type]")
                    .forEach(item => {
                        const active =
                            item.dataset.adminNotificationType === activeAdminNotificationType;

                        item.className = active
                            ? "admin-notification-type rounded-xl border border-blue1 bg-blue1 px-4 py-2.5 font-pelak text-xs font-semibold text-white transition"
                            : "admin-notification-type rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-blue1/5";
                    });

                renderNotifications();
            });
        });

    searchInput.addEventListener("input", renderNotifications);

    list.addEventListener("click", async event => {
        const retryButton = event.target.closest(
            "[data-admin-retry-notifications]"
        );

        if (retryButton) {
            await loadNotifications();
            return;
        }

        const deleteButton = event.target.closest(
            "[data-admin-delete-notification]"
        );

        if (!deleteButton || deleteButton.disabled) return;

        const id = deleteButton.dataset.adminDeleteNotification;

        if (!confirm("آیا از حذف این اعلان مطمئن هستید؟")) {
            return;
        }

        deleteButton.disabled = true;

        try {
            const response = await fetch(`${NOTIFICATION_API}${id}/`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Token ${adminToken}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                throw new Error("دسترسی مدیر معتبر نیست.");
            }

            if (!response.ok) {
                throw new Error("حذف اعلان با خطا مواجه شد.");
            }

            adminNotifications = adminNotifications.filter(item =>
                String(item.id) !== String(id)
            );

            renderNotifications();
            showFeedback("اعلان با موفقیت حذف شد.");

        } catch (error) {
            showFeedback(error.message, false);
            deleteButton.disabled = false;
        }
    });

    loadNotifications();
}
