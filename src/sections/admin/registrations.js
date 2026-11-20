
const REGISTRATIONS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/";
const REGISTRATION_STATS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/stats/";
const REGISTRATION_PROGRAMS_API = "http://127.0.0.1:8000/api/programs/admin/registrations/programs/";

let adminRegistrations = [];
let selectedProgramRegistrations = [];

function escapeRegistrationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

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

function getRegistrationType(type) {
    return type === "course"
        ? {
            title: "دوره آموزشی",
            style: "border-blue1/15 bg-blue1/5 text-blue1"
        }
        : {
            title: "رویداد",
            style: "border-orange-200 bg-orange-50 text-orange-700"
        };
}

function getRegistrationStatus(status) {
    const active = status === "registered";

    return `
        <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${
            active
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-600"
        }">
            <span class="size-1.5 rounded-full ${
                active ? "bg-emerald-500" : "bg-red-500"
            }"></span>
            ${active ? "فعال" : "لغوشده"}
        </span>
    `;
}

async function registrationRequest(url) {
    const token = localStorage.getItem("adminToken");

    if (!token) {
        throw new Error("دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.");
    }

    const response = await fetch(url, {
        headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "application/json"
        }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.detail || "دریافت اطلاعات با خطا مواجه شد."
        );
    }

    return data;
}

function getResponseItems(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

const registrationIcon = `
    <svg class="size-5" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2"/>
        <path d="M8 2v4M16 2v4M3 10h18"/>
    </svg>
`;

function registrationStatCard(id, label, color, icon) {
    return `
        <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-start justify-between gap-3">
                <div class="flex flex-col gap-3">
                    <span class="font-pelak text-xs font-semibold text-slate-500">
                        ${label}
                    </span>
                    <strong id="${id}" class="font-pelak text-2xl font-bold text-slate-900">
                        ۰
                    </strong>
                </div>
                <div class="flex size-11 shrink-0 items-center justify-center rounded-xl ${color}">
                    ${icon}
                </div>
            </div>
        </div>
    `;
}

function reportStatCard(id, label, color = "text-slate-900") {
    return `
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span class="font-pelak text-xs font-semibold text-slate-500">
                ${label}
            </span>
            <strong id="${id}" class="mt-4 block font-pelak text-2xl font-bold ${color}">
                ۰
            </strong>
        </div>
    `;
}

export function registrationsSection() {
    return `
        <section id="admin-registrations-section"
            class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Heading -->
            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                    <h2 class="font-pelak text-xl font-bold text-slate-900">
                        مدیریت ثبت‌نام‌ها
                    </h2>
                </div>
                <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                    ثبت‌نام کاربران، وضعیت شرکت‌کنندگان و ظرفیت دوره‌ها و رویدادها را بررسی کنید.
                </p>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                ${registrationStatCard(
                    "registration-total",
                    "کل ثبت‌نام‌ها",
                    "bg-blue1/10 text-blue1",
                    registrationIcon
                )}

                ${registrationStatCard(
                    "registration-active",
                    "ثبت‌نام‌های فعال",
                    "bg-emerald-50 text-emerald-600",
                    `<svg class="size-5" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="m8 12 3 3 5-6"/>
                    </svg>`
                )}

                ${registrationStatCard(
                    "registration-cancelled",
                    "ثبت‌نام‌های لغوشده",
                    "bg-red-50 text-red-600",
                    `<svg class="size-5" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="m9 9 6 6m0-6-6 6"/>
                    </svg>`
                )}

                ${registrationStatCard(
                    "registration-courses",
                    "ثبت‌نام دوره‌ها",
                    "bg-blue-50 text-blue-600",
                    `<svg class="size-5" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="1.8">
                        <path d="M4 5h7a3 3 0 0 1 3 3v12H7a3 3 0 0 0-3 1V5z"/>
                        <path d="M20 5h-3a3 3 0 0 0-3 3v12h3a3 3 0 0 1 3 1V5z"/>
                    </svg>`
                )}

                ${registrationStatCard(
                    "registration-events",
                    "ثبت‌نام رویدادها",
                    "bg-orange-50 text-orange-600",
                    registrationIcon
                )}
            </div>

            <!-- Tabs -->
            <div class="flex flex-wrap items-center gap-3">
                <button type="button" data-registration-tab="all"
                    class="registration-tab rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition">
                    همه ثبت‌نام‌ها
                </button>

                <button type="button" data-registration-tab="report"
                    class="registration-tab rounded-xl border border-slate-200 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 transition hover:border-blue1">
                    گزارش هر برنامه
                </button>
            </div>

            <!-- All Registrations -->
            <div id="registration-all-section" class="flex flex-col gap-5">

                <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div class="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/80 p-5 md:p-6">
                        <div class="flex items-center gap-3">
                            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                ${registrationIcon}
                            </div>

                            <div class="flex flex-col gap-1">
                                <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                    فهرست ثبت‌نام‌ها
                                </h3>
                                <p class="font-pelak text-xs text-slate-500">
                                    مشاهده و جست‌وجوی ثبت‌نام کاربران در تمام برنامه‌ها
                                </p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_190px_190px]">
                            <input id="registration-search" type="text"
                                placeholder="جست‌وجوی نام کاربر یا عنوان برنامه..."
                                class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10">

                            <select id="registration-type"
                                class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none focus:border-blue1">
                                <option value="">همه انواع برنامه</option>
                                <option value="course">دوره آموزشی</option>
                                <option value="event">رویداد</option>
                            </select>

                            <select id="registration-status"
                                class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none focus:border-blue1">
                                <option value="">همه وضعیت‌ها</option>
                                <option value="registered">فعال</option>
                                <option value="cancelled">لغوشده</option>
                            </select>
                        </div>
                    </div>

                    <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4 md:px-6">
                        <span class="font-pelak text-xs font-semibold text-slate-700">
                            فهرست ثبت‌نام‌ها
                        </span>
                        <span id="registration-result-count"
                            class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-pelak text-xs text-slate-500">
                            ۰ مورد
                        </span>
                    </div>

                    <div class="w-full overflow-x-auto">
                        <table class="w-full min-w-[900px] text-right">
                            <thead class="border-b border-slate-200 bg-slate-50">
                                <tr class="font-pelak text-[11px] font-semibold text-slate-500">
                                    <th class="px-5 py-4">کاربر</th>
                                    <th class="px-5 py-4">عنوان برنامه</th>
                                    <th class="px-5 py-4">نوع برنامه</th>
                                    <th class="px-5 py-4">تاریخ ثبت‌نام</th>
                                    <th class="px-5 py-4">وضعیت</th>
                                    <th class="px-5 py-4">جزئیات</th>
                                </tr>
                            </thead>

                            <tbody id="registration-table-body"
                                class="divide-y divide-slate-100">
                                <tr>
                                    <td colspan="6" class="px-6 py-12 text-center font-pelak text-sm text-slate-500">
                                        در حال دریافت اطلاعات...
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Program Report -->
            <div id="registration-report-section" class="hidden flex-col gap-5">

                <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                    <div class="mb-5 flex items-center gap-3">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            ${registrationIcon}
                        </div>

                        <div class="flex flex-col gap-1">
                            <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                گزارش اختصاصی برنامه
                            </h3>
                            <p class="font-pelak text-xs leading-6 text-slate-500">
                                یک دوره یا رویداد انتخاب کنید تا گزارش ثبت‌نام و ظرفیت آن نمایش داده شود.
                            </p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <input id="registration-program-search" type="text"
                            placeholder="جست‌وجوی عنوان دوره یا رویداد..."
                            class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs outline-none focus:border-blue1">

                        <select id="registration-program-select"
                            class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none focus:border-blue1">
                            <option value="">ابتدا یک برنامه انتخاب کنید</option>
                        </select>
                    </div>
                </div>

                <div id="registration-program-report" class="hidden flex-col gap-5">

                    <!-- Selected Program -->
                    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                        <span class="font-pelak text-xs text-slate-500">
                            برنامه انتخاب‌شده
                        </span>

                        <h3 id="report-program-title"
                            class="mt-2 break-words font-pelak text-lg font-bold text-slate-900">
                            —
                        </h3>

                        <div class="mt-4 flex flex-wrap items-center gap-3">
                            <span id="report-program-type"
                                class="rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-2 font-pelak text-xs text-blue1">
                                —
                            </span>

                            <span id="report-program-organizer"
                                class="font-pelak text-xs text-slate-500">
                                —
                            </span>
                        </div>
                    </div>

                    <!-- Report Stats -->
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                        ${reportStatCard("report-capacity", "ظرفیت کل")}
                        ${reportStatCard("report-active", "ثبت‌نام فعال", "text-emerald-600")}
                        ${reportStatCard("report-cancelled", "ثبت‌نام لغوشده", "text-red-600")}
                        ${reportStatCard("report-remaining", "ظرفیت باقی‌مانده", "text-blue1")}
                        ${reportStatCard("report-total", "کل سوابق ثبت‌نام")}
                    </div>

                    <!-- Capacity -->
                    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                        <div class="mb-4 flex items-center justify-between gap-3">
                            <h3 class="font-pelak text-sm font-bold text-slate-900">
                                میزان تکمیل ظرفیت
                            </h3>
                            <span id="report-capacity-percent"
                                class="rounded-lg bg-blue1/5 px-3 py-2 font-pelak text-xs font-semibold text-blue1">
                                ۰٪
                            </span>
                        </div>

                        <div class="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                            <div id="report-capacity-progress"
                                class="h-full rounded-full bg-blue1 transition-all duration-300"
                                style="width:0%"></div>
                        </div>

                        <p class="mt-4 font-pelak text-xs text-slate-500">
                            درصد ظرفیت بر اساس ثبت‌نام‌های فعال محاسبه می‌شود.
                        </p>
                    </div>

                    <!-- Program Registrations -->
                    <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                        <div class="border-b border-slate-200 bg-slate-50/80 p-5 md:p-6">
                            <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                فهرست ثبت‌نام‌کنندگان
                            </h3>
                            <p class="mt-2 font-pelak text-xs text-slate-500">
                                تمام سوابق فعال و لغوشده این برنامه
                            </p>
                        </div>

                        <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4 md:px-6">
                            <span class="font-pelak text-xs font-semibold text-slate-700">
                                افراد ثبت‌نام‌شده
                            </span>
                            <span id="report-registration-count"
                                class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-pelak text-xs text-slate-500">
                                ۰ مورد
                            </span>
                        </div>

                        <div class="w-full overflow-x-auto">
                            <table class="w-full min-w-[900px] text-right">
                                <thead class="border-b border-slate-200 bg-slate-50">
                                    <tr class="font-pelak text-[11px] font-semibold text-slate-500">
                                        <th class="px-5 py-4">نام و نام خانوادگی</th>
                                        <th class="px-5 py-4">نام کاربری</th>
                                        <th class="px-5 py-4">شماره تماس</th>
                                        <th class="px-5 py-4">تاریخ ثبت‌نام</th>
                                        <th class="px-5 py-4">وضعیت</th>
                                        <th class="px-5 py-4">جزئیات</th>
                                    </tr>
                                </thead>

                                <tbody id="report-registration-table-body"
                                    class="divide-y divide-slate-100">
                                    <tr>
                                        <td colspan="6" class="px-6 py-12 text-center font-pelak text-sm text-slate-500">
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
            <div id="registration-details-modal"
                role="dialog" aria-modal="true"
                class="fixed inset-0 z-[100] hidden items-center justify-center bg-slate-950/50 p-4">
            </div>

        </section>
    `;
}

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

function registrationEmptyRow(message) {
    return `
        <tr>
            <td colspan="6" class="px-6 py-14 text-center">
                <div class="flex flex-col items-center gap-3">
                    <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        ${registrationIcon}
                    </div>
                    <p class="font-pelak text-sm font-semibold text-slate-700">
                        ${escapeRegistrationHTML(message)}
                    </p>
                </div>
            </td>
        </tr>
    `;
}

function registrationLoadingRow(message) {
    return `
        <tr>
            <td colspan="6" class="px-6 py-12 text-center">
                <div class="flex flex-col items-center gap-4">
                    <div class="size-8 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                    <span class="font-pelak text-xs text-slate-500">
                        ${escapeRegistrationHTML(message)}
                    </span>
                </div>
            </td>
        </tr>
    `;
}

function renderRegistrationTable(items, tbodyId, countId) {
    const tbody = document.getElementById(tbodyId);
    const count = document.getElementById(countId);

    if (!tbody) return;

    if (count) {
        count.textContent = `${items.length.toLocaleString("fa-IR")} مورد`;
    }

    if (!items.length) {
        tbody.innerHTML = registrationEmptyRow("ثبت‌نامی پیدا نشد");
        return;
    }

    tbody.innerHTML = items.map(item => {
        const type = getRegistrationType(item.program?.type);

        return `
            <tr class="transition hover:bg-slate-50/80">

                <td class="px-5 py-5">
                    <div class="flex flex-col gap-1">
                        <span class="font-pelak text-xs font-semibold text-slate-900">
                            ${escapeRegistrationHTML(item.full_name)}
                        </span>
                        <span dir="ltr" class="self-start font-pelak text-[11px] text-slate-400">
                            @${escapeRegistrationHTML(item.username)}
                        </span>
                    </div>
                </td>

                <td class="px-5 py-5">
                    <div class="flex max-w-[240px] flex-col gap-1">
                        <span class="break-words font-pelak text-xs font-semibold leading-6 text-slate-800">
                            ${escapeRegistrationHTML(item.program?.title)}
                        </span>
                        <span class="font-pelak text-[11px] text-slate-400">
                            برگزارکننده:
                            ${escapeRegistrationHTML(item.program?.organizer_username || "—")}
                        </span>
                    </div>
                </td>

                <td class="px-5 py-5">
                    <span class="inline-flex whitespace-nowrap rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${type.style}">
                        ${type.title}
                    </span>
                </td>

                <td class="whitespace-nowrap px-5 py-5">
                    <span class="font-pelak text-[11px] text-slate-500">
                        ${formatRegistrationDate(item.created_at)}
                    </span>
                </td>

                <td class="px-5 py-5">
                    ${getRegistrationStatus(item.status)}
                </td>

                <td class="px-5 py-5">
                    <button type="button"
                        data-registration-detail="${escapeRegistrationHTML(item.id)}"
                        class="whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:border-blue1 hover:text-blue1">
                        مشاهده جزئیات
                    </button>
                </td>

            </tr>
        `;
    }).join("");
}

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

    tbody.innerHTML = registrationLoadingRow("در حال دریافت اطلاعات...");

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
        tbody.innerHTML = registrationEmptyRow(error.message);
        console.error("Registration list error:", error);
    }
}

async function loadRegistrationPrograms() {
    const select = document.getElementById("registration-program-select");
    const search = document.getElementById("registration-program-search")?.value.trim() || "";

    if (!select) return;

    const previousValue = select.value;
    const params = new URLSearchParams();

    if (search) params.set("search", search);

    select.innerHTML = `<option value="">در حال دریافت برنامه‌ها...</option>`;

    try {
        const data = await registrationRequest(
            `${REGISTRATION_PROGRAMS_API}?${params.toString()}`
        );

        const programs = getResponseItems(data);

        select.innerHTML = `
            <option value="">انتخاب دوره یا رویداد</option>
            ${programs.map(program => `
                <option value="${escapeRegistrationHTML(program.id)}">
                    ${escapeRegistrationHTML(program.title)}
                    -
                    ${program.type === "course" ? "دوره" : "رویداد"}
                </option>
            `).join("")}
        `;

        if (previousValue && programs.some(
            program => String(program.id) === previousValue
        )) {
            select.value = previousValue;
        }

    } catch (error) {
        select.innerHTML = `<option value="">خطا در دریافت برنامه‌ها</option>`;
        console.error("Registration programs error:", error);
    }
}

function renderProgramReport(data) {
    const program = data.program;
    const stats = data.stats;
    const registrations = data.registrations || [];
    const type = getRegistrationType(program.type);

    document.getElementById("report-program-title").textContent =
        program.title || "—";

    const typeElement = document.getElementById("report-program-type");
    typeElement.textContent = type.title;
    typeElement.className =
        `rounded-lg border px-3 py-2 font-pelak text-xs font-semibold ${type.style}`;

    document.getElementById("report-program-organizer").textContent =
        `برگزارکننده: ${program.organizer_username || "—"}`;

    const values = {
        "report-capacity": stats.capacity,
        "report-active": stats.active,
        "report-cancelled": stats.cancelled,
        "report-remaining": stats.remaining,
        "report-total": stats.total
    };

    Object.entries(values).forEach(([id, value]) => {
        document.getElementById(id).textContent =
            Number(value ?? 0).toLocaleString("fa-IR");
    });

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

function renderProgramRegistrationTable(items) {
    const tbody = document.getElementById("report-registration-table-body");
    const count = document.getElementById("report-registration-count");

    if (!tbody) return;

    if (count) {
        count.textContent = `${items.length.toLocaleString("fa-IR")} مورد`;
    }

    if (!items.length) {
        tbody.innerHTML = registrationEmptyRow(
            "هنوز هیچ کاربری در این برنامه ثبت‌نام نکرده است."
        );
        return;
    }

    tbody.innerHTML = items.map(item => `
        <tr class="transition hover:bg-slate-50/80">

            <td class="px-5 py-5">
                <span class="font-pelak text-xs font-semibold text-slate-900">
                    ${escapeRegistrationHTML(item.full_name)}
                </span>
            </td>

            <td class="px-5 py-5">
                <span dir="ltr" class="inline-block font-pelak text-xs text-slate-500">
                    @${escapeRegistrationHTML(item.username)}
                </span>
            </td>

            <td class="px-5 py-5">
                <span dir="ltr" class="inline-block font-pelak text-xs text-slate-600">
                    ${escapeRegistrationHTML(item.phone)}
                </span>
            </td>

            <td class="whitespace-nowrap px-5 py-5">
                <span class="font-pelak text-[11px] text-slate-500">
                    ${formatRegistrationDate(item.created_at)}
                </span>
            </td>

            <td class="px-5 py-5">
                ${getRegistrationStatus(item.status)}
            </td>

            <td class="px-5 py-5">
                <button type="button"
                    data-report-registration-detail="${escapeRegistrationHTML(item.id)}"
                    class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-pelak text-[11px] font-semibold text-slate-600 transition hover:border-blue1 hover:text-blue1">
                    جزئیات
                </button>
            </td>

        </tr>
    `).join("");
}

async function loadProgramReport(programId) {
    const reportSection = document.getElementById("registration-program-report");

    if (!reportSection) return;

    if (!programId) {
        reportSection.classList.add("hidden");
        reportSection.classList.remove("flex");
        selectedProgramRegistrations = [];
        return;
    }

    reportSection.classList.remove("hidden");
    reportSection.classList.add("flex");

    const tbody = document.getElementById("report-registration-table-body");
    tbody.innerHTML = registrationLoadingRow("در حال دریافت گزارش برنامه...");

    try {
        const data = await registrationRequest(
            `${REGISTRATION_PROGRAMS_API}${programId}/report/`
        );

        renderProgramReport(data);

    } catch (error) {
        tbody.innerHTML = registrationEmptyRow(error.message);
        console.error("Program report error:", error);
    }
}

function registrationDetailField(label, value, direction = "rtl") {
    return `
        <div class="flex min-w-0 flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
            <span class="font-pelak text-[11px] font-medium text-slate-500">
                ${label}
            </span>
            <span dir="${direction}"
                class="break-words font-pelak text-xs font-semibold leading-7 text-slate-800">
                ${escapeRegistrationHTML(value ?? "—")}
            </span>
        </div>
    `;
}

function openRegistrationDetails(item) {
    const modal = document.getElementById("registration-details-modal");
    if (!modal) return;

    const type = getRegistrationType(item.program?.type);

    modal.innerHTML = `
        <div class="absolute inset-0" data-close-registration-modal></div>

        <div class="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

            <!-- Modal Header -->
            <div class="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 p-5 md:p-6">

                <div class="flex items-center gap-3">
                    <div class="flex size-11 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        ${registrationIcon}
                    </div>

                    <div>
                        <h2 class="font-pelak text-base font-bold text-slate-900">
                            جزئیات ثبت‌نام
                        </h2>
                        <p class="mt-1 font-pelak text-xs text-slate-500">
                            اطلاعات ثبت‌شده توسط کاربر
                        </p>
                    </div>
                </div>

                <button type="button" data-close-registration-modal
                    aria-label="بستن پنجره"
                    class="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100">
                    <svg class="size-5" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <path d="M6 6l12 12M18 6 6 18"/>
                    </svg>
                </button>
            </div>

            <!-- Modal Content -->
            <div class="flex flex-col gap-6 overflow-y-auto p-5 md:p-6">

                <div class="flex flex-col gap-4">
                    <h3 class="font-pelak text-sm font-bold text-slate-900">
                        اطلاعات کاربر
                    </h3>

                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        ${registrationDetailField("نام و نام خانوادگی", item.full_name)}
                        ${registrationDetailField("نام کاربری", `@${item.username || ""}`, "ltr")}
                        ${registrationDetailField("شماره تماس", item.phone, "ltr")}
                        ${registrationDetailField("ایمیل", item.email || "ثبت نشده", "ltr")}
                    </div>
                </div>

                <div class="flex flex-col gap-4 border-t border-slate-100 pt-6">
                    <h3 class="font-pelak text-sm font-bold text-slate-900">
                        اطلاعات برنامه
                    </h3>

                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        ${registrationDetailField("عنوان برنامه", item.program?.title)}
                        ${registrationDetailField("برگزارکننده", item.program?.organizer_username)}
                        ${registrationDetailField("تاریخ ثبت‌نام", formatRegistrationDate(item.created_at))}

                        <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                            <span class="font-pelak text-[11px] text-slate-500">
                                نوع برنامه
                            </span>
                            <div>
                                <span class="inline-flex rounded-lg border px-3 py-2 font-pelak text-xs font-semibold ${type.style}">
                                    ${type.title}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col gap-4 border-t border-slate-100 pt-6">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <h3 class="font-pelak text-sm font-bold text-slate-900">
                            وضعیت ثبت‌نام
                        </h3>
                        ${getRegistrationStatus(item.status)}
                    </div>

                    <div class="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                        <span class="font-pelak text-[11px] font-medium text-slate-500">
                            توضیحات کاربر
                        </span>
                        <p class="mt-3 whitespace-pre-line break-words font-pelak text-xs leading-8 text-slate-700">
                            ${escapeRegistrationHTML(item.description || "توضیحی ثبت نشده است.")}
                        </p>
                    </div>
                </div>

                <div class="flex justify-end border-t border-slate-100 pt-5">
                    <button type="button" data-close-registration-modal
                        class="rounded-xl bg-blue1 px-7 py-3 font-pelak text-xs font-semibold text-white transition hover:opacity-90">
                        بستن
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function switchRegistrationTab(tab) {
    const allSection = document.getElementById("registration-all-section");
    const reportSection = document.getElementById("registration-report-section");

    if (!allSection || !reportSection) return;

    if (tab === "all") {
        allSection.classList.remove("hidden");
        reportSection.classList.add("hidden");
        reportSection.classList.remove("flex");
    } else {
        allSection.classList.add("hidden");
        reportSection.classList.remove("hidden");
        reportSection.classList.add("flex");
    }

    document.querySelectorAll("[data-registration-tab]").forEach(button => {
        const active = button.dataset.registrationTab === tab;

        button.className = active
            ? "registration-tab rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition"
            : "registration-tab rounded-xl border border-slate-200 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 transition hover:border-blue1";
    });
}

export function initRegistrationsSection() {
    const section = document.getElementById("admin-registrations-section");
    if (!section) return;

    const searchInput = document.getElementById("registration-search");
    const typeSelect = document.getElementById("registration-type");
    const statusSelect = document.getElementById("registration-status");

    const programSearch = document.getElementById("registration-program-search");
    const programSelect = document.getElementById("registration-program-select");
    const modal = document.getElementById("registration-details-modal");

    let registrationSearchTimeout;
    let programSearchTimeout;

    // دریافت اولیه
    loadRegistrationStats().catch(error => {
        console.error("Registration stats error:", error);
    });

    loadRegistrations();
    loadRegistrationPrograms();

    // جست‌وجوی ثبت‌نام‌ها
    searchInput?.addEventListener("input", () => {
        clearTimeout(registrationSearchTimeout);

        registrationSearchTimeout = setTimeout(() => {
            loadRegistrations();
        }, 400);
    });

    // فیلترها
    typeSelect?.addEventListener("change", loadRegistrations);
    statusSelect?.addEventListener("change", loadRegistrations);

    // جست‌وجوی برنامه‌ها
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

    // تب‌ها
    section.querySelectorAll("[data-registration-tab]").forEach(button => {
        button.addEventListener("click", () => {
            switchRegistrationTab(button.dataset.registrationTab);
        });
    });

    // جزئیات ثبت‌نام
    section.addEventListener("click", event => {
        const globalButton = event.target.closest("[data-registration-detail]");
        const reportButton = event.target.closest("[data-report-registration-detail]");

        if (globalButton) {
            const item = adminRegistrations.find(
                registration =>
                    String(registration.id) === globalButton.dataset.registrationDetail
            );

            if (item) openRegistrationDetails(item);
        }

        if (reportButton) {
            const item = selectedProgramRegistrations.find(
                registration =>
                    String(registration.id) === reportButton.dataset.reportRegistrationDetail
            );

            if (item) openRegistrationDetails(item);
        }

        if (event.target.closest("[data-close-registration-modal]")) {
            modal?.classList.add("hidden");
            modal?.classList.remove("flex");
        }
    });

    // بستن مودال با Escape
    if (window.__registrationEscapeHandler) {
        document.removeEventListener(
            "keydown",
            window.__registrationEscapeHandler
        );
    }

    window.__registrationEscapeHandler = event => {
        const currentModal = document.getElementById("registration-details-modal");

        if (
            event.key === "Escape" &&
            currentModal &&
            !currentModal.classList.contains("hidden")
        ) {
            currentModal.classList.add("hidden");
            currentModal.classList.remove("flex");
        }
    };

    document.addEventListener(
        "keydown",
        window.__registrationEscapeHandler
    );
}
