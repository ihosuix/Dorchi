
const REGISTRATIONS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/";
const REGISTRATION_STATS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/stats/";
const REGISTRATION_PROGRAMS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/programs/";

let adminRegistrations = [];
let selectedProgramRegistrations = [];


// تبدیل مقادیر برای نمایش امن در HTML
function escapeRegistrationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// فرمت تاریخ
function formatRegistrationDate(value) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);
}


// نوع برنامه
function getRegistrationType(type) {
    if (type === "course") {
        return {
            title: "دوره آموزشی",
            style: "bg-blue1/10 text-blue1"
        };
    }

    return {
        title: "رویداد",
        style: "bg-orange-50 text-orange-600"
    };
}


// وضعیت ثبت‌نام
function getRegistrationStatus(status) {
    if (status === "registered") {
        return `
            <span class="inline-flex items-center gap-x-2 rounded-lg bg-green-50 px-3 py-2 text-xs text-green-600 font-estedad">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                فعال
            </span>
        `;
    }

    return `
        <span class="inline-flex items-center gap-x-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 font-estedad">
            <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            لغوشده
        </span>
    `;
}


// درخواست به API
async function registrationRequest(url) {
    const token = localStorage.getItem("adminToken");

    if (!token) {
        throw new Error("دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.");
    }

    const response = await fetch(url, {
        headers: {
            "Authorization": `Token ${token}`,
            "Content-Type": "application/json"
        }
    });

    let data = {};

    try {
        data = await response.json();
    } catch {
        // پاسخ بدون JSON
    }

    if (!response.ok) {
        throw new Error(
            data.detail || "دریافت اطلاعات با خطا مواجه شد."
        );
    }

    return data;
}


// دریافت آرایه از پاسخ API
function getResponseItems(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.results)) return data.results;

    return [];
}


// ساخت صفحه
export function registrationsSection() {
    return `
        <section class="flex flex-col gap-y-8" dir="rtl">

            <!-- Header -->
            <div class="flex flex-col gap-y-2">

                <h1 class="font-pelak font-bold text-2xl text-gray-800">
                    مدیریت ثبت‌نام‌ها
                </h1>

                <p class="font-estedad text-sm text-gray-400">
                    مشاهده ثبت‌نام کاربران و گزارش ظرفیت دوره‌ها و رویدادها
                </p>

            </div>


            <!-- Statistics -->
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 shrink-0 rounded-xl bg-blue1/10 flex items-center justify-center text-blue1 text-xl">
                        ◉
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            کل ثبت‌نام‌ها
                        </span>

                        <strong id="registration-total" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>
                    </div>
                </div>


                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 shrink-0 rounded-xl bg-green-50 flex items-center justify-center text-green-600 text-xl">
                        ✓
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            ثبت‌نام‌های فعال
                        </span>

                        <strong id="registration-active" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>
                    </div>
                </div>


                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 shrink-0 rounded-xl bg-red-50 flex items-center justify-center text-red-500 text-xl">
                        ×
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            ثبت‌نام‌های لغوشده
                        </span>

                        <strong id="registration-cancelled" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>
                    </div>
                </div>


                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-xl">
                        ▣
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            ثبت‌نام دوره‌ها
                        </span>

                        <strong id="registration-courses" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>
                    </div>
                </div>


                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">
                    <div class="w-12 h-12 shrink-0 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 text-xl">
                        ◈
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            ثبت‌نام رویدادها
                        </span>

                        <strong id="registration-events" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>
                    </div>
                </div>

            </div>


            <!-- Tabs -->
            <div class="flex flex-wrap items-center gap-3">

                <button
                    type="button"
                    data-registration-tab="all"
                    class="registration-tab px-5 py-3 rounded-xl bg-blue1 text-white font-estedad text-sm"
                >
                    همه ثبت‌نام‌ها
                </button>

                <button
                    type="button"
                    data-registration-tab="report"
                    class="registration-tab px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-600 font-estedad text-sm hover:border-blue1 transition"
                >
                    گزارش هر برنامه
                </button>

            </div>


            <!-- All Registrations -->
            <div id="registration-all-section" class="flex flex-col gap-y-6">

                <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                    <div class="p-6 border-b border-gray-100 flex flex-col gap-y-6">

                        <div>
                            <h2 class="font-pelak font-bold text-lg text-gray-800">
                                فهرست ثبت‌نام‌ها
                            </h2>

                            <p class="font-estedad text-xs text-gray-400 mt-2">
                                جست‌وجو و مشاهده ثبت‌نام کاربران در تمام برنامه‌ها
                            </p>
                        </div>


                        <div class="flex flex-col lg:flex-row gap-4">

                            <input
                                id="registration-search"
                                type="text"
                                placeholder="جست‌وجوی نام کاربر یا عنوان برنامه..."
                                class="flex-1 border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-blue1 font-estedad text-sm"
                            >

                            <select
                                id="registration-type"
                                class="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue1 font-estedad text-sm text-gray-600"
                            >
                                <option value="">همه انواع برنامه</option>
                                <option value="course">دوره آموزشی</option>
                                <option value="event">رویداد</option>
                            </select>

                            <select
                                id="registration-status"
                                class="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue1 font-estedad text-sm text-gray-600"
                            >
                                <option value="">همه وضعیت‌ها</option>
                                <option value="registered">فعال</option>
                                <option value="cancelled">لغوشده</option>
                            </select>

                        </div>

                    </div>


                    <div class="px-6 py-4 bg-gray-50/70 flex items-center justify-between">

                        <span class="font-estedad text-sm text-gray-600">
                            فهرست ثبت‌نام‌ها
                        </span>

                        <span id="registration-result-count" class="font-estedad text-xs text-gray-400">
                            ۰ مورد
                        </span>

                    </div>


                    <div class="overflow-x-auto">

                        <table class="w-full min-w-[850px] text-right">

                            <thead class="bg-gray-50 border-b border-gray-100">

                                <tr class="font-estedad text-xs text-gray-500">

                                    <th class="px-6 py-4 font-normal">کاربر</th>
                                    <th class="px-6 py-4 font-normal">عنوان برنامه</th>
                                    <th class="px-6 py-4 font-normal">نوع برنامه</th>
                                    <th class="px-6 py-4 font-normal">تاریخ ثبت‌نام</th>
                                    <th class="px-6 py-4 font-normal">وضعیت</th>
                                    <th class="px-6 py-4 font-normal">جزئیات</th>

                                </tr>

                            </thead>

                            <tbody id="registration-table-body">

                                <tr>
                                    <td colspan="6" class="p-10 text-center font-estedad text-sm text-gray-400">
                                        در حال دریافت اطلاعات...
                                    </td>
                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>


            <!-- Program Report -->
            <div id="registration-report-section" class="hidden flex-col gap-y-6">

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-y-5">

                    <div>
                        <h2 class="font-pelak font-bold text-lg text-gray-800">
                            گزارش اختصاصی برنامه
                        </h2>

                        <p class="font-estedad text-xs text-gray-400 mt-2">
                            یک دوره یا رویداد را انتخاب کنید تا آمار و فهرست ثبت‌نام‌کنندگان آن نمایش داده شود.
                        </p>
                    </div>


                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            id="registration-program-search"
                            type="text"
                            placeholder="جست‌وجوی عنوان دوره یا رویداد..."
                            class="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-blue1 font-estedad text-sm"
                        >

                        <select
                            id="registration-program-select"
                            class="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-blue1 font-estedad text-sm text-gray-600"
                        >
                            <option value="">ابتدا یک برنامه انتخاب کنید</option>
                        </select>

                    </div>

                </div>


                <!-- Report Content -->
                <div id="registration-program-report" class="hidden flex-col gap-y-6">

                    <!-- Program Info -->
                    <div class="bg-white rounded-2xl border border-gray-100 p-6">

                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">

                            <div>
                                <span class="font-estedad text-xs text-gray-400">
                                    برنامه انتخاب‌شده
                                </span>

                                <h3 id="report-program-title" class="font-pelak font-bold text-xl text-gray-800 mt-2">
                                    —
                                </h3>

                                <div class="flex flex-wrap items-center gap-3 mt-3">
                                    <span id="report-program-type" class="font-estedad text-xs rounded-lg px-3 py-2 bg-blue1/10 text-blue1">
                                        —
                                    </span>

                                    <span id="report-program-organizer" class="font-estedad text-xs text-gray-400">
                                        —
                                    </span>
                                </div>
                            </div>

                        </div>

                    </div>


                    <!-- Report Stats -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

                        <div class="bg-white rounded-2xl border border-gray-100 p-6">
                            <span class="font-estedad text-sm text-gray-400">
                                ظرفیت کل
                            </span>

                            <strong id="report-capacity" class="block font-pelak text-2xl text-gray-800 mt-3">
                                ۰
                            </strong>
                        </div>


                        <div class="bg-white rounded-2xl border border-gray-100 p-6">
                            <span class="font-estedad text-sm text-gray-400">
                                ثبت‌نام فعال
                            </span>

                            <strong id="report-active" class="block font-pelak text-2xl text-green-600 mt-3">
                                ۰
                            </strong>
                        </div>


                        <div class="bg-white rounded-2xl border border-gray-100 p-6">
                            <span class="font-estedad text-sm text-gray-400">
                                ثبت‌نام لغوشده
                            </span>

                            <strong id="report-cancelled" class="block font-pelak text-2xl text-red-500 mt-3">
                                ۰
                            </strong>
                        </div>


                        <div class="bg-white rounded-2xl border border-gray-100 p-6">
                            <span class="font-estedad text-sm text-gray-400">
                                ظرفیت باقی‌مانده
                            </span>

                            <strong id="report-remaining" class="block font-pelak text-2xl text-blue1 mt-3">
                                ۰
                            </strong>
                        </div>


                        <div class="bg-white rounded-2xl border border-gray-100 p-6">
                            <span class="font-estedad text-sm text-gray-400">
                                کل سوابق ثبت‌نام
                            </span>

                            <strong id="report-total" class="block font-pelak text-2xl text-gray-800 mt-3">
                                ۰
                            </strong>
                        </div>

                    </div>


                    <!-- Capacity Progress -->
                    <div class="bg-white rounded-2xl border border-gray-100 p-6">

                        <div class="flex items-center justify-between gap-3 mb-4">

                            <h3 class="font-pelak font-bold text-sm text-gray-800">
                                میزان تکمیل ظرفیت
                            </h3>

                            <span id="report-capacity-percent" class="font-estedad text-xs text-gray-500">
                                ۰٪
                            </span>

                        </div>

                        <div class="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                id="report-capacity-progress"
                                class="h-full bg-blue1 rounded-full transition-all"
                                style="width: 0%"
                            ></div>
                        </div>

                        <p class="font-estedad text-xs text-gray-400 mt-3">
                            درصد ظرفیت بر اساس ثبت‌نام‌های فعال محاسبه می‌شود.
                        </p>

                    </div>


                    <!-- Program Registrations -->
                    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                        <div class="p-6 border-b border-gray-100 flex flex-col gap-y-2">

                            <h3 class="font-pelak font-bold text-lg text-gray-800">
                                فهرست ثبت‌نام‌کنندگان
                            </h3>

                            <p class="font-estedad text-xs text-gray-400">
                                تمام سوابق فعال و لغوشده این برنامه
                            </p>

                        </div>


                        <div class="px-6 py-4 bg-gray-50/70 flex items-center justify-between">

                            <span class="font-estedad text-sm text-gray-600">
                                افراد ثبت‌نام‌شده
                            </span>

                            <span id="report-registration-count" class="font-estedad text-xs text-gray-400">
                                ۰ مورد
                            </span>

                        </div>


                        <div class="overflow-x-auto">

                            <table class="w-full min-w-[850px] text-right">

                                <thead class="bg-gray-50 border-b border-gray-100">

                                    <tr class="font-estedad text-xs text-gray-500">

                                        <th class="px-6 py-4 font-normal">نام و نام خانوادگی</th>
                                        <th class="px-6 py-4 font-normal">نام کاربری</th>
                                        <th class="px-6 py-4 font-normal">شماره تماس</th>
                                        <th class="px-6 py-4 font-normal">تاریخ ثبت‌نام</th>
                                        <th class="px-6 py-4 font-normal">وضعیت</th>
                                        <th class="px-6 py-4 font-normal">جزئیات</th>

                                    </tr>

                                </thead>

                                <tbody id="report-registration-table-body">

                                    <tr>
                                        <td colspan="6" class="p-10 text-center font-estedad text-sm text-gray-400">
                                            یک برنامه انتخاب کنید.
                                        </td>
                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>


            <!-- Details Modal -->
            <div
                id="registration-details-modal"
                class="hidden fixed inset-0 z-50 bg-black/40 items-center justify-center p-4"
            ></div>

        </section>
    `;
}


// نمایش آمار کلی
async function loadRegistrationStats() {
    const stats = await registrationRequest(REGISTRATION_STATS_API);

    const values = {
        "registration-total": stats.total,
        "registration-active": stats.active,
        "registration-cancelled": stats.cancelled,
        "registration-courses": stats.courses,
        "registration-events": stats.events
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = Number(value ?? 0).toLocaleString("fa-IR");
        }
    });
}


// نمایش جدول ثبت‌نام‌ها
function renderRegistrationTable(items, tbodyId, countId) {
    const tbody = document.getElementById(tbodyId);
    const count = document.getElementById(countId);

    if (!tbody) return;

    if (count) {
        count.textContent = `${items.length.toLocaleString("fa-IR")} مورد`;
    }

    if (!items.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-16 text-center">
                    <div class="flex flex-col items-center gap-y-3">

                        <div class="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-2xl">
                            ◉
                        </div>

                        <h3 class="font-pelak font-bold text-gray-700">
                            ثبت‌نامی پیدا نشد
                        </h3>

                        <p class="font-estedad text-sm text-gray-400">
                            موردی برای نمایش وجود ندارد.
                        </p>

                    </div>
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = items.map(item => {
        const type = getRegistrationType(item.program?.type);

        return `
            <tr class="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/70 transition">

                <td class="px-6 py-5">
                    <div class="flex flex-col gap-y-1">
                        <span class="font-pelak text-sm text-gray-800">
                            ${escapeRegistrationHTML(item.full_name)}
                        </span>

                        <span class="font-estedad text-xs text-gray-400" dir="ltr">
                            @${escapeRegistrationHTML(item.username)}
                        </span>
                    </div>
                </td>


                <td class="px-6 py-5">
                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-700 max-w-[220px] truncate">
                            ${escapeRegistrationHTML(item.program?.title)}
                        </span>

                        <span class="font-estedad text-xs text-gray-400">
                            برگزارکننده: ${escapeRegistrationHTML(item.program?.organizer_username || "—")}
                        </span>
                    </div>
                </td>


                <td class="px-6 py-5">
                    <span class="inline-flex rounded-lg px-3 py-2 text-xs font-estedad ${type.style}">
                        ${type.title}
                    </span>
                </td>


                <td class="px-6 py-5 whitespace-nowrap">
                    <span class="font-estedad text-xs text-gray-500">
                        ${formatRegistrationDate(item.created_at)}
                    </span>
                </td>


                <td class="px-6 py-5">
                    ${getRegistrationStatus(item.status)}
                </td>


                <td class="px-6 py-5">
                    <button
                        type="button"
                        data-registration-detail="${item.id}"
                        class="rounded-lg border border-gray-200 px-3 py-2 font-estedad text-xs text-gray-600 hover:border-blue1 hover:text-blue1 transition"
                    >
                        مشاهده جزئیات
                    </button>
                </td>

            </tr>
        `;
    }).join("");
}


// دریافت ثبت‌نام‌های کلی
async function loadRegistrations() {
    const tbody = document.getElementById("registration-table-body");

    if (!tbody) return;

    const search = document.getElementById("registration-search")?.value.trim() || "";
    const type = document.getElementById("registration-type")?.value || "";
    const registrationStatus = document.getElementById("registration-status")?.value || "";

    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (type) params.set("type", type);
    if (registrationStatus) params.set("status", registrationStatus);

    tbody.innerHTML = `
        <tr>
            <td colspan="6" class="p-10 text-center font-estedad text-sm text-gray-400">
                در حال دریافت اطلاعات...
            </td>
        </tr>
    `;

    try {
        const data = await registrationRequest(
            `${REGISTRATIONS_API}?${params.toString()}`
        );

        adminRegistrations = getResponseItems(data);

        renderRegistrationTable(
            adminRegistrations,
            "registration-table-body",
            "registration-result-count"
        );

    } catch (error) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="p-10 text-center font-estedad text-sm text-red-500">
                    ${escapeRegistrationHTML(error.message)}
                </td>
            </tr>
        `;

        console.error("Registration list error:", error);
    }
}


// دریافت فهرست برنامه‌ها برای انتخاب گزارش
async function loadRegistrationPrograms() {
    const select = document.getElementById("registration-program-select");
    const search = document.getElementById("registration-program-search")?.value.trim() || "";

    if (!select) return;

    const previousValue = select.value;

    const params = new URLSearchParams();

    if (search) params.set("search", search);

    select.innerHTML = `
        <option value="">در حال دریافت برنامه‌ها...</option>
    `;

    try {
        const data = await registrationRequest(
            `${REGISTRATION_PROGRAMS_API}?${params.toString()}`
        );

        const programs = getResponseItems(data);

        select.innerHTML = `
            <option value="">انتخاب دوره یا رویداد</option>
            ${programs.map(program => {
                const type = program.type === "course"
                    ? "دوره"
                    : "رویداد";

                return `
                    <option value="${program.id}">
                        ${escapeRegistrationHTML(program.title)} - ${type}
                    </option>
                `;
            }).join("")}
        `;

        if (previousValue && programs.some(
            program => String(program.id) === previousValue
        )) {
            select.value = previousValue;
        }

    } catch (error) {
        select.innerHTML = `
            <option value="">خطا در دریافت برنامه‌ها</option>
        `;

        console.error("Registration programs error:", error);
    }
}


// نمایش اطلاعات گزارش
function renderProgramReport(data) {
    const program = data.program;
    const stats = data.stats;
    const registrations = data.registrations || [];

    const type = getRegistrationType(program.type);

    document.getElementById("report-program-title").textContent =
        program.title || "—";

    document.getElementById("report-program-type").textContent =
        type.title;

    document.getElementById("report-program-type").className =
        `font-estedad text-xs rounded-lg px-3 py-2 ${type.style}`;

    document.getElementById("report-program-organizer").textContent =
        `برگزارکننده: ${program.organizer_username || "—"}`;

    document.getElementById("report-capacity").textContent =
        Number(stats.capacity ?? 0).toLocaleString("fa-IR");

    document.getElementById("report-active").textContent =
        Number(stats.active ?? 0).toLocaleString("fa-IR");

    document.getElementById("report-cancelled").textContent =
        Number(stats.cancelled ?? 0).toLocaleString("fa-IR");

    document.getElementById("report-remaining").textContent =
        Number(stats.remaining ?? 0).toLocaleString("fa-IR");

    document.getElementById("report-total").textContent =
        Number(stats.total ?? 0).toLocaleString("fa-IR");

    const capacity = Number(stats.capacity ?? 0);
    const active = Number(stats.active ?? 0);

    const percentage = capacity > 0
        ? Math.min((active / capacity) * 100, 100)
        : 0;

    document.getElementById("report-capacity-percent").textContent =
        `${Math.round(percentage).toLocaleString("fa-IR")}٪`;

    document.getElementById("report-capacity-progress").style.width =
        `${percentage}%`;

    selectedProgramRegistrations = registrations;

    renderProgramRegistrationTable(registrations);
}


// نمایش ثبت‌نام‌کنندگان یک برنامه
function renderProgramRegistrationTable(items) {
    const tbody = document.getElementById("report-registration-table-body");
    const count = document.getElementById("report-registration-count");

    if (!tbody) return;

    if (count) {
        count.textContent = `${items.length.toLocaleString("fa-IR")} مورد`;
    }

    if (!items.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="p-12 text-center font-estedad text-sm text-gray-400">
                    هنوز هیچ کاربری در این برنامه ثبت‌نام نکرده است.
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = items.map(item => `
        <tr class="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/70 transition">

            <td class="px-6 py-5">
                <span class="font-pelak text-sm text-gray-800">
                    ${escapeRegistrationHTML(item.full_name)}
                </span>
            </td>

            <td class="px-6 py-5">
                <span class="font-estedad text-xs text-gray-500" dir="ltr">
                    @${escapeRegistrationHTML(item.username)}
                </span>
            </td>

            <td class="px-6 py-5">
                <span class="font-estedad text-xs text-gray-600" dir="ltr">
                    ${escapeRegistrationHTML(item.phone)}
                </span>
            </td>

            <td class="px-6 py-5 whitespace-nowrap">
                <span class="font-estedad text-xs text-gray-500">
                    ${formatRegistrationDate(item.created_at)}
                </span>
            </td>

            <td class="px-6 py-5">
                ${getRegistrationStatus(item.status)}
            </td>

            <td class="px-6 py-5">
                <button
                    type="button"
                    data-report-registration-detail="${item.id}"
                    class="rounded-lg border border-gray-200 px-3 py-2 font-estedad text-xs text-gray-600 hover:border-blue1 hover:text-blue1 transition"
                >
                    جزئیات
                </button>
            </td>

        </tr>
    `).join("");
}


// دریافت گزارش یک برنامه
async function loadProgramReport(programId) {
    const reportSection = document.getElementById("registration-program-report");

    if (!programId || !reportSection) {
        reportSection?.classList.add("hidden");
        reportSection?.classList.remove("flex");
        return;
    }

    reportSection.classList.remove("hidden");
    reportSection.classList.add("flex");

    document.getElementById("report-registration-table-body").innerHTML = `
        <tr>
            <td colspan="6" class="p-10 text-center font-estedad text-sm text-gray-400">
                در حال دریافت گزارش برنامه...
            </td>
        </tr>
    `;

    try {
        const data = await registrationRequest(
            `${REGISTRATION_PROGRAMS_API}${programId}/report/`
        );

        renderProgramReport(data);

    } catch (error) {
        document.getElementById("report-registration-table-body").innerHTML = `
            <tr>
                <td colspan="6" class="p-10 text-center font-estedad text-sm text-red-500">
                    ${escapeRegistrationHTML(error.message)}
                </td>
            </tr>
        `;

        console.error("Program report error:", error);
    }
}


// نمایش مودال جزئیات ثبت‌نام
function openRegistrationDetails(item) {
    const modal = document.getElementById("registration-details-modal");

    if (!modal) return;

    const type = getRegistrationType(item.program?.type);

    modal.innerHTML = `
        <div class="absolute inset-0" data-close-registration-modal></div>

        <div class="relative z-10 bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">

            <div class="flex items-center justify-between p-6 border-b border-gray-100">

                <div>
                    <h2 class="font-pelak font-bold text-xl text-gray-800">
                        جزئیات ثبت‌نام
                    </h2>

                    <p class="font-estedad text-xs text-gray-400 mt-2">
                        اطلاعات ثبت‌شده توسط کاربر
                    </p>
                </div>

                <button
                    type="button"
                    data-close-registration-modal
                    class="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 text-2xl hover:bg-gray-100"
                >
                    ×
                </button>

            </div>


            <div class="p-6 flex flex-col gap-y-7">

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    <div>
                        <span class="font-estedad text-xs text-gray-400">
                            نام و نام خانوادگی
                        </span>

                        <p class="font-pelak text-sm text-gray-800 mt-2">
                            ${escapeRegistrationHTML(item.full_name)}
                        </p>
                    </div>


                    <div>
                        <span class="font-estedad text-xs text-gray-400">
                            نام کاربری
                        </span>

                        <p class="font-estedad text-sm text-gray-800 mt-2" dir="ltr">
                            @${escapeRegistrationHTML(item.username)}
                        </p>
                    </div>


                    <div>
                        <span class="font-estedad text-xs text-gray-400">
                            شماره تماس
                        </span>

                        <p class="font-estedad text-sm text-gray-800 mt-2" dir="ltr">
                            ${escapeRegistrationHTML(item.phone)}
                        </p>
                    </div>


                    <div>
                        <span class="font-estedad text-xs text-gray-400">
                            ایمیل
                        </span>

                        <p class="font-estedad text-sm text-gray-800 mt-2" dir="ltr">
                            ${escapeRegistrationHTML(item.email || "ثبت نشده")}
                        </p>
                    </div>

                </div>


                <div class="border-t border-gray-100 pt-6">

                    <h3 class="font-pelak font-bold text-sm text-gray-800 mb-5">
                        اطلاعات برنامه
                    </h3>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <div>
                            <span class="font-estedad text-xs text-gray-400">
                                عنوان برنامه
                            </span>

                            <p class="font-estedad text-sm text-gray-800 mt-2">
                                ${escapeRegistrationHTML(item.program?.title)}
                            </p>
                        </div>


                        <div>
                            <span class="font-estedad text-xs text-gray-400">
                                نوع برنامه
                            </span>

                            <p class="mt-2">
                                <span class="inline-flex rounded-lg px-3 py-2 text-xs font-estedad ${type.style}">
                                    ${type.title}
                                </span>
                            </p>
                        </div>


                        <div>
                            <span class="font-estedad text-xs text-gray-400">
                                برگزارکننده
                            </span>

                            <p class="font-estedad text-sm text-gray-800 mt-2">
                                ${escapeRegistrationHTML(item.program?.organizer_username || "—")}
                            </p>
                        </div>


                        <div>
                            <span class="font-estedad text-xs text-gray-400">
                                تاریخ ثبت‌نام
                            </span>

                            <p class="font-estedad text-sm text-gray-800 mt-2">
                                ${formatRegistrationDate(item.created_at)}
                            </p>
                        </div>

                    </div>

                </div>


                <div class="border-t border-gray-100 pt-6">

                    <div class="flex items-center justify-between gap-3 mb-4">

                        <h3 class="font-pelak font-bold text-sm text-gray-800">
                            وضعیت ثبت‌نام
                        </h3>

                        ${getRegistrationStatus(item.status)}

                    </div>


                    <div class="bg-gray-50 rounded-xl p-5">

                        <span class="font-estedad text-xs text-gray-400">
                            توضیحات کاربر
                        </span>

                        <p class="font-estedad text-sm text-gray-600 leading-7 mt-2 whitespace-pre-line">
                            ${escapeRegistrationHTML(item.description || "توضیحی ثبت نشده است.")}
                        </p>

                    </div>

                </div>


                <div class="flex justify-end">

                    <button
                        type="button"
                        data-close-registration-modal
                        class="px-7 py-3 rounded-xl bg-blue1 text-white font-estedad text-sm hover:opacity-90 transition"
                    >
                        بستن
                    </button>

                </div>

            </div>

        </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}


// تغییر تب
function switchRegistrationTab(tab) {
    const allSection = document.getElementById("registration-all-section");
    const reportSection = document.getElementById("registration-report-section");

    const buttons = document.querySelectorAll("[data-registration-tab]");

    if (tab === "all") {
        allSection.classList.remove("hidden");
        reportSection.classList.add("hidden");
        reportSection.classList.remove("flex");
    } else {
        allSection.classList.add("hidden");
        reportSection.classList.remove("hidden");
        reportSection.classList.add("flex");
    }

    buttons.forEach(button => {
        const active = button.dataset.registrationTab === tab;

        button.className = active
            ? "registration-tab px-5 py-3 rounded-xl bg-blue1 text-white font-estedad text-sm"
            : "registration-tab px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-600 font-estedad text-sm hover:border-blue1 transition";
    });
}


// راه‌اندازی سکشن
export function initRegistrationsSection() {
    const tbody = document.getElementById("registration-table-body");

    if (!tbody) return;

    const searchInput = document.getElementById("registration-search");
    const typeSelect = document.getElementById("registration-type");
    const statusSelect = document.getElementById("registration-status");

    const programSearch = document.getElementById("registration-program-search");
    const programSelect = document.getElementById("registration-program-select");

    const modal = document.getElementById("registration-details-modal");

    let registrationSearchTimeout;
    let programSearchTimeout;

    // آمار کلی
    loadRegistrationStats().catch(error => {
        console.error("Registration stats error:", error);
    });

    // فهرست ثبت‌نام‌ها
    loadRegistrations();

    // فهرست برنامه‌ها
    loadRegistrationPrograms();

    // جست‌وجوی ثبت‌نام‌ها
    searchInput?.addEventListener("input", () => {
        clearTimeout(registrationSearchTimeout);

        registrationSearchTimeout = setTimeout(() => {
            loadRegistrations();
        }, 400);
    });

    // فیلتر نوع و وضعیت
    typeSelect?.addEventListener("change", loadRegistrations);
    statusSelect?.addEventListener("change", loadRegistrations);

    // جست‌وجوی برنامه برای گزارش
    programSearch?.addEventListener("input", () => {
        clearTimeout(programSearchTimeout);

        programSearchTimeout = setTimeout(() => {
            loadRegistrationPrograms();
        }, 400);
    });

    // انتخاب برنامه
    programSelect?.addEventListener("change", () => {
        loadProgramReport(programSelect.value);
    });

    // تغییر تب
    document.querySelectorAll("[data-registration-tab]").forEach(button => {
        button.addEventListener("click", () => {
            switchRegistrationTab(button.dataset.registrationTab);
        });
    });

    // جزئیات ثبت‌نام در فهرست کلی و گزارش برنامه
    document.addEventListener("click", function registrationDetailHandler(event) {
        const globalButton = event.target.closest("[data-registration-detail]");
        const reportButton = event.target.closest("[data-report-registration-detail]");

        if (globalButton) {
            const item = adminRegistrations.find(
                registration => String(registration.id) === globalButton.dataset.registrationDetail
            );

            if (item) openRegistrationDetails(item);
        }

        if (reportButton) {
            const item = selectedProgramRegistrations.find(
                registration => String(registration.id) === reportButton.dataset.reportRegistrationDetail
            );

            if (item) openRegistrationDetails(item);
        }

        if (event.target.closest("[data-close-registration-modal]")) {
            modal?.classList.add("hidden");
            modal?.classList.remove("flex");
        }
    });

    // بستن مودال با Escape
    document.addEventListener("keydown", function registrationEscapeHandler(event) {
        if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
    });
}
