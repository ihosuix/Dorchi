
const API_URL = "http://127.0.0.1:8000/api/programs/my-registrations/";
const API_BASE = "http://127.0.0.1:8000/api/programs/";
const PROGRAM_DETAILS_PAGE = "/src/pages/program-details.html";

const CANCEL_API = (registrationId) =>
    `${API_BASE}registrations/${encodeURIComponent(registrationId)}/cancel/`;

export function myCoursesSection() {
    return `
    <section class="flex flex-col gap-6 font-pelak" dir="rtl">

        <!-- Page Heading -->
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="w-1.5 h-6 rounded-full bg-blue1"></span>
                    <h2 class="font-pelak font-bold text-xl text-slate-900">
                        برنامه‌های من
                    </h2>
                </div>

                <p class="font-pelak font-medium text-[13px] text-slate-500 leading-7">
                    دوره‌ها و رویدادهایی که در آن‌ها ثبت‌نام یا رزرو کرده‌اید را مشاهده و پیگیری کنید.
                </p>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue1/5 border border-blue1/15">
                <span class="w-2 h-2 rounded-full bg-blue1"></span>
                <span class="font-pelak font-semibold text-xs text-blue1">
                    ثبت‌نام‌های من
                </span>
            </div>
        </div>

        <!-- Statistics -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            کل ثبت‌نام‌ها
                        </p>
                        <p id="my-stat-total" class="font-pelak font-bold text-3xl text-slate-900">—</p>
                    </div>
                    <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-blue1"></div>
            </div>

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            برنامه‌های فعال
                        </p>
                        <p id="my-stat-active" class="font-pelak font-bold text-3xl text-emerald-600">—</p>
                    </div>
                    <div class="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-emerald-500"></div>
            </div>

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            برنامه‌های پایان‌یافته
                        </p>
                        <p id="my-stat-finished" class="font-pelak font-bold text-3xl text-slate-600">—</p>
                    </div>
                    <div class="flex size-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-slate-400"></div>
            </div>
        </div>

        <!-- Programs Section -->
        <div class="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">

            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 px-6 py-6 border-b border-slate-200 bg-slate-50/80">
                <div class="flex items-center gap-3">
                    <div class="flex size-11 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            برنامه‌های ثبت‌نام‌شده
                        </h3>
                        <p class="font-pelak font-medium text-xs text-slate-500">
                            فهرست دوره‌ها و رویدادهایی که در آن‌ها شرکت می‌کنید
                        </p>
                    </div>
                </div>

                <div id="my-program-filters" class="flex flex-wrap items-center gap-2">
                    <button type="button" data-filter="all"
                        class="rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition-all duration-200">
                        همه برنامه‌ها
                    </button>

                    <button type="button" data-filter="course"
                        class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 hover:border-blue1/40 hover:bg-blue1/5 transition-all duration-200">
                        دوره‌ها
                    </button>

                    <button type="button" data-filter="event"
                        class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 hover:border-blue1/40 hover:bg-blue1/5 transition-all duration-200">
                        رویدادها
                    </button>
                </div>
            </div>

            <div class="p-5 md:p-6">

                <div id="my-programs-loading"
                    class="hidden rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                    <div class="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                    <p class="mt-4 font-pelak font-medium text-sm text-slate-500">
                        در حال دریافت برنامه‌ها...
                    </p>
                </div>

                <div id="my-programs-error"
                    role="alert"
                    class="hidden rounded-xl border border-red-200 bg-red-50 px-5 py-4 font-pelak font-medium text-sm leading-7 text-red-700">
                </div>

                <div id="my-programs-list"
                    class="grid grid-cols-1 xl:grid-cols-2 gap-5">
                </div>

                <div id="my-programs-empty"
                    class="hidden flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center">

                    <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>

                    <h3 id="my-programs-empty-title"
                        class="font-pelak font-bold text-sm text-slate-800">
                        هنوز در برنامه‌ای ثبت‌نام نکرده‌اید.
                    </h3>

                    <p id="my-programs-empty-description"
                        class="font-pelak font-medium text-xs leading-7 text-slate-500">
                        پس از ثبت‌نام در دوره‌ها یا رزرو رویدادها، اطلاعات آن‌ها در این قسمت نمایش داده می‌شود.
                    </p>
                </div>
            </div>
        </div>

        <!-- Cancel Confirmation Modal -->
        <div
            id="my-cancel-modal"
            class="fixed inset-0 z-[1000] hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="my-cancel-modal-title"
        >
            <div class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">

                <div class="p-6 md:p-8">

                    <div class="mb-5 flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                        <svg class="size-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.3 3.9L2.6 17.3A2 2 0 004.3 20h15.4a2 2 0 001.7-2.7L13.7 3.9a2 2 0 00-3.4 0z"/>
                        </svg>
                    </div>

                    <h3 id="my-cancel-modal-title" class="font-pelak text-lg font-bold text-slate-900">
                        لغو ثبت‌نام
                    </h3>

                    <p class="mt-3 font-pelak text-sm leading-8 text-slate-600">
                        آیا مطمئن هستید که می‌خواهید ثبت‌نام خود را در برنامه
                        <span id="my-cancel-program-title" class="font-bold text-slate-900"></span>
                        لغو کنید؟
                    </p>

                    <p class="mt-3 rounded-xl bg-amber-50 px-4 py-3 font-pelak text-xs leading-7 text-amber-800">
                        پس از لغو، وضعیت ثبت‌نام شما تغییر می‌کند. ثبت‌نام مجدد فقط در صورت باز بودن مهلت ثبت‌نام و وجود ظرفیت امکان‌پذیر است.
                    </p>

                    <p id="my-cancel-error"
                        role="alert"
                        class="mt-4 hidden rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-pelak text-xs leading-7 text-red-700">
                    </p>

                    <div class="mt-7 flex flex-col-reverse sm:flex-row gap-3">
                        <button
                            id="my-cancel-dismiss"
                            type="button"
                            class="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-pelak text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            انصراف
                        </button>

                        <button
                            id="my-cancel-confirm"
                            type="button"
                            class="flex-1 rounded-xl bg-red-600 px-5 py-3.5 font-pelak text-xs font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            تأیید لغو ثبت‌نام
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Feedback -->
        <div
            id="my-courses-feedback"
            role="status"
            aria-live="polite"
            class="fixed bottom-6 left-6 z-[1100] hidden max-w-sm rounded-2xl border bg-white px-5 py-4 font-pelak text-xs font-semibold shadow-xl"
        ></div>

    </section>
    `;
}


// ==========================================
// Initialize
// ==========================================

export async function initMyCourses() {
    const filters = document.querySelector("#my-program-filters");
    if (!filters) return;

    const container = document.querySelector("#my-programs-list");
    const loading = document.querySelector("#my-programs-loading");
    const empty = document.querySelector("#my-programs-empty");
    const errorBox = document.querySelector("#my-programs-error");

    const emptyTitle = document.querySelector("#my-programs-empty-title");
    const emptyDescription = document.querySelector("#my-programs-empty-description");

    const modal = document.querySelector("#my-cancel-modal");
    const modalTitle = document.querySelector("#my-cancel-program-title");
    const modalError = document.querySelector("#my-cancel-error");
    const cancelDismiss = document.querySelector("#my-cancel-dismiss");
    const cancelConfirm = document.querySelector("#my-cancel-confirm");
    const feedback = document.querySelector("#my-courses-feedback");

    if (
        !container || !loading || !empty || !errorBox ||
        !modal || !modalTitle || !modalError ||
        !cancelDismiss || !cancelConfirm || !feedback
    ) return;

    let registrations = [];
    let activeFilter = "all";
    let selectedRegistration = null;
    let isCancelling = false;
    let feedbackTimer = null;

    // ==========================================
    // Helpers
    // ==========================================

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(`${value}T00:00:00`);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("fa-IR");
    }

    function parseProgramDate(value) {
        if (!value) return null;

        const date = new Date(`${value}T00:00:00`);

        return Number.isNaN(date.getTime()) ? null : date;
    }

    function getToday() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today;
    }

    function isFinished(program) {
        const finalDate = program?.end_date || program?.start_date;
        const endDate = parseProgramDate(finalDate);

        return endDate ? endDate < getToday() : false;
    }

    function canCancelRegistration(item) {
        if (!item || item.status !== "registered") {
            return false;
        }

        const startDate = parseProgramDate(item.program?.start_date);

        if (!startDate) return false;

        return getToday() < startDate;
    }

    function showFeedback(message, type = "success") {
        if (feedbackTimer) {
            clearTimeout(feedbackTimer);
        }

        feedback.textContent = message;

        feedback.className = [
            "fixed bottom-6 left-6 z-[1100] max-w-sm",
            "rounded-2xl border bg-white px-5 py-4",
            "font-pelak text-xs font-semibold shadow-xl",
            type === "success"
                ? "border-emerald-200 text-emerald-700"
                : "border-red-200 text-red-700"
        ].join(" ");

        feedbackTimer = setTimeout(() => {
            feedback.classList.add("hidden");
        }, 4500);
    }

    function showError(message) {
        container.innerHTML = "";

        empty.classList.add("hidden");
        empty.classList.remove("flex");

        errorBox.textContent = message;
        errorBox.classList.remove("hidden");
    }

    // ==========================================
    // Statistics
    // ==========================================

    function updateStats() {
        const active = registrations.filter(item =>
            item.status !== "cancelled" &&
            !isFinished(item.program)
        ).length;

        const finished = registrations.filter(item =>
            item.status !== "cancelled" &&
            isFinished(item.program)
        ).length;

        document.querySelector("#my-stat-total").textContent =
            registrations.length.toLocaleString("fa-IR");

        document.querySelector("#my-stat-active").textContent =
            active.toLocaleString("fa-IR");

        document.querySelector("#my-stat-finished").textContent =
            finished.toLocaleString("fa-IR");
    }

    // ==========================================
    // Registration Status
    // ==========================================

    function getRegistrationStatus(item) {
        if (item.status === "cancelled") {
            return {
                title: "لغو شده",
                style: "bg-red-50 text-red-700 border-red-200",
                dot: "bg-red-500",
                indicator: "bg-red-500",
                message: "ثبت‌نام شما در این برنامه لغو شده است."
            };
        }

        if (isFinished(item.program)) {
            return {
                title: "پایان‌یافته",
                style: "bg-slate-100 text-slate-600 border-slate-200",
                dot: "bg-slate-400",
                indicator: "bg-slate-400",
                message: "زمان برگزاری این برنامه به پایان رسیده است."
            };
        }

        return {
            title: item.program?.type === "event"
                ? "رزرو شده"
                : "ثبت‌نام شده",
            style: "bg-emerald-50 text-emerald-700 border-emerald-200",
            dot: "bg-emerald-500",
            indicator: "bg-emerald-500",
            message: item.program?.type === "event"
                ? "رزرو شما برای این رویداد ثبت شده است."
                : "ثبت‌نام شما در این دوره ثبت شده است."
        };
    }

    // ==========================================
    // Render Programs
    // ==========================================

    function renderPrograms() {
        const filtered = registrations.filter(item => {
            const program = item.program || {};

            return activeFilter === "all" ||
                program.type === activeFilter;
        });

        container.innerHTML = "";

        if (!filtered.length) {
            if (registrations.length === 0) {
                emptyTitle.textContent =
                    "هنوز در برنامه‌ای ثبت‌نام نکرده‌اید.";

                emptyDescription.textContent =
                    "پس از ثبت‌نام در دوره‌ها یا رزرو رویدادها، اطلاعات آن‌ها در این قسمت نمایش داده می‌شود.";
            } else {
                emptyTitle.textContent =
                    "برنامه‌ای در این دسته وجود ندارد.";

                emptyDescription.textContent =
                    activeFilter === "course"
                        ? "هنوز در هیچ دوره‌ای ثبت‌نام نکرده‌اید."
                        : activeFilter === "event"
                            ? "هنوز رویدادی رزرو نکرده‌اید."
                            : "برنامه‌ای برای نمایش وجود ندارد.";
            }

            empty.classList.remove("hidden");
            empty.classList.add("flex");
            return;
        }

        empty.classList.add("hidden");
        empty.classList.remove("flex");

        const infoItem = (label, value) => `
            <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                <span class="font-pelak font-medium text-[11px] text-slate-500">
                    ${label}
                </span>

                <span class="font-pelak font-semibold text-[13px] text-slate-800 break-words">
                    ${value}
                </span>
            </div>
        `;

        container.innerHTML = filtered.map(item => {
            const program = item.program || {};
            const isCourse = program.type === "course";
            const registrationStatus = getRegistrationStatus(item);

            const programId = Number(program.id);

            const detailsHref =
                Number.isInteger(programId) && programId > 0
                    ? `${PROGRAM_DETAILS_PAGE}?id=${encodeURIComponent(programId)}`
                    : null;

            const price = Number(program.price || 0);
            const canCancel = canCancelRegistration(item);

            const imageHTML = program.image
                ? `
                    <img
                        src="${escapeHTML(program.image)}"
                        alt="${escapeHTML(program.title || "تصویر برنامه")}"
                        class="h-full w-full object-cover"
                        loading="lazy"
                    >
                `
                : `
                    <div class="flex h-full w-full items-center justify-center bg-blue1/10 text-blue1">
                        <svg class="size-9" fill="none"
                            stroke="currentColor" stroke-width="1.5"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5v-11zM4 16.5A2.5 2.5 0 016.5 14H20"/>
                        </svg>
                    </div>
                `;

            return `
                <article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">

                    <!-- Card Header -->
                    <div class="flex items-start gap-4 p-5 md:p-6">

                        <div class="size-24 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                            ${imageHTML}
                        </div>

                        <div class="flex min-w-0 flex-1 flex-col gap-3">

                            <div class="flex flex-wrap items-center gap-2">

                                <span class="inline-flex items-center rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 font-pelak font-semibold text-[11px] text-blue1">
                                    ${isCourse ? "دوره آموزشی" : "رویداد"}
                                </span>

                                <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-pelak font-semibold text-[11px] ${registrationStatus.style}">
                                    <span class="size-2 rounded-full ${registrationStatus.dot}"></span>
                                    ${registrationStatus.title}
                                </span>

                            </div>

                            <h3 class="font-pelak font-bold text-[15px] leading-8 text-slate-900 break-words">
                                ${escapeHTML(program.title || "بدون عنوان")}
                            </h3>

                            <div class="flex items-center gap-2">
                                <svg class="size-4 shrink-0 text-slate-400"
                                    fill="none" stroke="currentColor"
                                    stroke-width="1.8" viewBox="0 0 24 24">
                                    <path stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"/>
                                    <circle cx="12" cy="10" r="2.5"/>
                                </svg>

                                <p class="font-pelak font-medium text-xs text-slate-500">
                                    ${program.method === "online"
                                        ? "برگزاری آنلاین"
                                        : "برگزاری حضوری"}
                                </p>
                            </div>

                        </div>
                    </div>

                    <div class="mx-5 md:mx-6 border-t border-slate-200"></div>

                    <!-- Details -->
                    <div class="grid grid-cols-2 gap-3 p-5 md:p-6">

                        ${infoItem(
                            "تاریخ شروع",
                            formatDate(program.start_date)
                        )}

                        ${infoItem(
                            "ساعت شروع",
                            escapeHTML(program.start_time || "—")
                        )}

                        ${infoItem(
                            "هزینه ثبت‌نام",
                            price === 0
                                ? "رایگان"
                                : `${price.toLocaleString("fa-IR")} تومان`
                        )}

                        ${infoItem(
                            "محل برگزاری",
                            program.method === "online"
                                ? "آنلاین"
                                : escapeHTML(program.location || "—")
                        )}

                    </div>

                    <!-- Registration Status -->
                    <div class="px-5 md:px-6 pb-5 md:pb-6 mt-auto">

                        <div class="flex items-stretch gap-3 rounded-xl border px-4 py-3.5 ${registrationStatus.style}">

                            <span class="w-1 shrink-0 rounded-full ${registrationStatus.indicator}"></span>

                            <div class="flex flex-col gap-1.5">

                                <p class="font-pelak font-bold text-xs">
                                    ${registrationStatus.title}
                                </p>

                                <p class="font-pelak font-medium text-xs leading-7">
                                    ${registrationStatus.message}
                                </p>

                            </div>
                        </div>

                        <!-- Actions -->
                        <div class="mt-4 flex flex-col sm:flex-row gap-3">

                            ${detailsHref ? `
                                <a
                                    href="${detailsHref}"
                                    class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue1 px-5 py-3.5 font-pelak text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                                >
                                    مشاهده جزئیات برنامه
                                    <span aria-hidden="true">←</span>
                                </a>
                            ` : ""}

                            ${canCancel ? `
                                <button
                                    type="button"
                                    data-cancel-registration="${escapeHTML(item.id)}"
                                    class="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3.5 font-pelak text-xs font-semibold text-red-600 transition-all duration-200 hover:border-red-300 hover:bg-red-100"
                                >
                                    لغو ثبت‌نام
                                </button>
                            ` : ""}

                        </div>

                    </div>

                </article>
            `;
        }).join("");
    }

    // ==========================================
    // Cancel Modal
    // ==========================================

    function openCancelModal(registration) {
        if (!canCancelRegistration(registration)) return;

        selectedRegistration = registration;

        modalTitle.textContent =
            `«${registration.program?.title || "این برنامه"}»`;

        modalError.textContent = "";
        modalError.classList.add("hidden");

        cancelConfirm.disabled = false;
        cancelConfirm.textContent = "تأیید لغو ثبت‌نام";

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        document.body.style.overflow = "hidden";
        cancelDismiss.focus();
    }

    function closeCancelModal() {
        if (isCancelling) return;

        selectedRegistration = null;

        modal.classList.add("hidden");
        modal.classList.remove("flex");

        document.body.style.overflow = "";
    }

    function showModalError(message) {
        modalError.textContent = message;
        modalError.classList.remove("hidden");
    }

    // ==========================================
    // Cancel Registration
    // ==========================================

    async function cancelRegistration() {
        if (isCancelling || !selectedRegistration) return;

        const registration = selectedRegistration;

        if (!canCancelRegistration(registration)) {
            showModalError(
                "امکان لغو این ثبت‌نام وجود ندارد."
            );
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            showModalError(
                "برای لغو ثبت‌نام ابتدا وارد حساب کاربری شوید."
            );
            return;
        }

        isCancelling = true;
        cancelConfirm.disabled = true;
        cancelDismiss.disabled = true;
        cancelConfirm.textContent = "در حال لغو ثبت‌نام...";

        modalError.classList.add("hidden");

        try {
            const response = await fetch(
                CANCEL_API(registration.id),
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    typeof data.detail === "string"
                        ? data.detail
                        : "لغو ثبت‌نام انجام نشد."
                );
            }

            registration.status = "cancelled";

            updateStats();
            renderPrograms();

            selectedRegistration = null;

            modal.classList.add("hidden");
            modal.classList.remove("flex");
            document.body.style.overflow = "";

            showFeedback(
                "ثبت‌نام شما با موفقیت لغو شد.",
                "success"
            );

        } catch (error) {
            console.error("Cancel registration error:", error);

            showModalError(
                error.message ||
                "خطایی هنگام لغو ثبت‌نام رخ داد."
            );

        } finally {
            isCancelling = false;
            cancelConfirm.disabled = false;
            cancelDismiss.disabled = false;
            cancelConfirm.textContent = "تأیید لغو ثبت‌نام";
        }
    }

    // ==========================================
    // Events
    // ==========================================

    container.onclick = (event) => {
        const button = event.target.closest(
            "[data-cancel-registration]"
        );

        if (!button || !container.contains(button)) return;

        const registrationId = button.dataset.cancelRegistration;

        const registration = registrations.find(
            item => String(item.id) === registrationId
        );

        if (!registration) return;

        openCancelModal(registration);
    };

    cancelDismiss.onclick = closeCancelModal;
    cancelConfirm.onclick = cancelRegistration;

    modal.onclick = (event) => {
        if (event.target === modal) {
            closeCancelModal();
        }
    };

    modal.onkeydown = (event) => {
        if (event.key === "Escape") {
            closeCancelModal();
        }
    };

    // ==========================================
    // Filters
    // ==========================================

    filters.onclick = (event) => {
        const button = event.target.closest("[data-filter]");

        if (!button || !filters.contains(button)) return;

        activeFilter = button.dataset.filter;

        filters.querySelectorAll("[data-filter]").forEach(item => {
            const isActive = item.dataset.filter === activeFilter;

            item.classList.toggle("bg-blue1", isActive);
            item.classList.toggle("text-white", isActive);
            item.classList.toggle("border-blue1", isActive);

            item.classList.toggle("bg-white", !isActive);
            item.classList.toggle("text-slate-600", !isActive);
            item.classList.toggle("border-slate-300", !isActive);
        });

        renderPrograms();
    };

    // ==========================================
    // Load Registrations
    // ==========================================

    async function loadRegistrations() {
        const token = localStorage.getItem("token");

        if (!token) {
            showError(
                "برای مشاهده برنامه‌های خود ابتدا وارد حساب کاربری شوید."
            );
            return;
        }

        loading.classList.remove("hidden");
        container.innerHTML = "";

        empty.classList.add("hidden");
        empty.classList.remove("flex");

        errorBox.classList.add("hidden");

        try {
            const response = await fetch(API_URL, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem("token");
                localStorage.removeItem("isLoggedIn");
                window.location.href = "./auth.html";
                return;
            }

            if (!response.ok) {
                throw new Error(
                    "دریافت برنامه‌های ثبت‌نام‌شده ناموفق بود."
                );
            }

            const result = await response.json();

            registrations = Array.isArray(result)
                ? result
                : Array.isArray(result.results)
                    ? result.results
                    : [];

            updateStats();
            renderPrograms();

        } catch (error) {
            console.error("Load registrations error:", error);

            showError(
                error.message || "ارتباط با سرور برقرار نشد."
            );

        } finally {
            loading.classList.add("hidden");
        }
    }

    await loadRegistrations();
}
