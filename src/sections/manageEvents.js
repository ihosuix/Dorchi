
const API_BASE = "http://127.0.0.1:8000/api/programs/";

const PROGRAMS_API = `${API_BASE}my-programs/`;
const EDIT_REQUESTS_API = `${API_BASE}edit-requests/my/`;
const CATEGORIES_API = `${API_BASE}categories/`;

const REGISTRATIONS_API = id =>
    `${API_BASE}${encodeURIComponent(id)}/registrations/`;

let managePrograms = [];
let manageEditRequests = [];
let manageCategories = [];

let manageActiveFilter = "all";
let manageSearch = "";
let manageEditingProgram = null;
let manageSubmitting = false;
let manageRequestsLoaded = false;

let manageSelectedProgramId = null;
let manageDetailTab = "overview";
let manageRegistrationCache = new Map();

function manageEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function manageArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

function manageDate(value) {
    if (!value) return "—";

    const date = new Date(
        /^\d{4}-\d{2}-\d{2}$/.test(value)
            ? `${value}T12:00:00`
            : value
    );

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function manageInputDate(value) {
    return value ? String(value).slice(0, 10) : "";
}

function manageInputTime(value) {
    return value ? String(value).slice(0, 5) : "";
}

function manageNumber(value) {
    return Number(value || 0).toLocaleString("fa-IR");
}

function manageToken() {
    return localStorage.getItem("token");
}

async function manageRequest(url, options = {}) {
    const token = manageToken();

    if (!token) {
        throw new Error("برای ادامه ابتدا وارد حساب کاربری شوید.");
    }

    const response = await fetch(url, {
        ...options,
        headers: {
            Authorization: `Token ${token}`,
            ...(options.body
                ? { "Content-Type": "application/json" }
                : {}),
            ...options.headers
        }
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        const details = result.detail
            || Object.values(result)
                .flat()
                .map(item => typeof item === "string"
                    ? item
                    : JSON.stringify(item))
                .join("، ");

        throw new Error(
            details || `خطای ارتباط با سرور (${response.status})`
        );
    }

    return result;
}

const manageProgramStatuses = {
    pending: {
        title: "در انتظار تأیید",
        style: "bg-amber-50 text-amber-700 border-amber-200",
        dot: "bg-amber-500",
        message: "برنامه ثبت شده و در انتظار بررسی مدیر است."
    },
    approved: {
        title: "تأیید شده",
        style: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dot: "bg-emerald-500",
        message: "برنامه تأیید شده و در سایت قابل مشاهده است."
    },
    rejected: {
        title: "رد شده",
        style: "bg-red-50 text-red-700 border-red-200",
        dot: "bg-red-500",
        message: "برنامه توسط مدیریت تأیید نشده است."
    }
};

const manageRequestStatuses = {
    pending: {
        title: "درخواست ویرایش در انتظار بررسی",
        style: "bg-amber-50 border-amber-200 text-amber-800",
        message: "تغییرات پیشنهادی شما هنوز منتشر نشده‌اند."
    },
    approved: {
        title: "درخواست ویرایش تأیید شد",
        style: "bg-emerald-50 border-emerald-200 text-emerald-800",
        message: "تغییرات توسط مدیریت تأیید و اعمال شدند."
    },
    rejected: {
        title: "درخواست ویرایش رد شد",
        style: "bg-red-50 border-red-200 text-red-800",
        message: "درخواست ویرایش توسط مدیریت رد شده است."
    }
};

function manageProgramType(program) {
    return program.type === "course" ? "دوره آموزشی" : "رویداد";
}

function manageProgramPrice(program) {
    const price = Number(program.price || 0);

    return price === 0
        ? "رایگان"
        : `${manageNumber(price)} تومان`;
}

function manageInfoItem(label, value) {
    return `
        <div class="flex flex-col gap-2 rounded-xl
                    border border-[#D7E2F5] bg-[#F8FAFF] p-4">

            <span class="font-pelak text-[11px] font-medium text-slate-500">
                ${manageEscape(label)}
            </span>

            <span class="break-words font-pelak text-[13px]
                         font-semibold leading-7 text-[#172B67]">
                ${manageEscape(value ?? "—")}
            </span>

        </div>
    `;
}

function manageStatCard(id, title, color, line) {
    return `
        <div class="relative overflow-hidden rounded-2xl
                    border-2 border-[#D7E2F5] bg-white p-5
                    shadow-[0_6px_22px_rgba(23,43,103,0.04)]">

            <p class="font-pelak text-xs font-semibold text-slate-500">
                ${title}
            </p>

            <p id="${id}"
               class="mt-4 font-pelak text-3xl font-bold ${color}">
                —
            </p>

            <div class="absolute bottom-0 right-0 h-1 w-full ${line}"></div>

        </div>
    `;
}

export function manageEventsSection() {
    return `
        <section class="flex flex-col gap-7 font-pelak" dir="rtl">

            <!-- Header -->
            <div class="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <div class="flex items-center gap-3">
                        <span class="h-7 w-1.5 rounded-full bg-blue1"></span>

                        <h2 class="font-pelak text-xl font-bold text-[#172B67]">
                            مدیریت دوره‌ها و رویدادها
                        </h2>
                    </div>

                    <p class="mt-3 font-estedad text-sm leading-8 text-slate-500">
                        مدیریت برنامه‌ها، مشاهده ثبت‌نام‌کنندگان و پیگیری درخواست‌های ویرایش
                    </p>
                </div>

                <button
                    id="manage-refresh"
                    type="button"
                    class="rounded-xl border border-[#C8D7F2]
                           bg-white px-5 py-3 font-pelak
                           text-xs font-semibold text-blue1
                           transition hover:bg-blue2"
                >
                    به‌روزرسانی اطلاعات
                </button>

            </div>

            <!-- Stats -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                ${manageStatCard(
                    "stat-total",
                    "کل برنامه‌ها",
                    "text-[#172B67]",
                    "bg-blue1"
                )}

                ${manageStatCard(
                    "stat-pending",
                    "در انتظار تأیید",
                    "text-amber-600",
                    "bg-amber-400"
                )}

                ${manageStatCard(
                    "stat-approved",
                    "تأیید شده",
                    "text-emerald-600",
                    "bg-emerald-500"
                )}

                ${manageStatCard(
                    "stat-rejected",
                    "رد شده",
                    "text-red-600",
                    "bg-red-500"
                )}

            </div>

            <!-- Programs -->
            <div class="overflow-hidden rounded-[24px]
                        border-2 border-[#D7E2F5] bg-white
                        shadow-[0_8px_28px_rgba(23,43,103,0.05)]">

                <div class="flex flex-col gap-5
                            border-b border-[#E2EAF6]
                            bg-[#F8FAFF] p-5 md:p-6">

                    <div>
                        <h3 class="font-pelak text-base font-bold text-[#172B67]">
                            فهرست برنامه‌های من
                        </h3>

                        <p class="mt-2 font-estedad text-xs text-slate-500">
                            برای مشاهده جزئیات هر برنامه، روی دکمه مدیریت کلیک کنید.
                        </p>
                    </div>

                    <div class="flex flex-col gap-3 lg:flex-row
                                lg:items-center lg:justify-between">

                        <input
                            id="manage-program-search"
                            type="search"
                            placeholder="جست‌وجوی عنوان برنامه..."
                            class="w-full rounded-xl border border-[#C8D7F2]
                                   bg-white px-4 py-3 font-pelak
                                   text-xs outline-none focus:border-blue1
                                   lg:max-w-sm"
                        >

                        <div id="program-filters" class="flex flex-wrap gap-2">

                            <button type="button" data-filter="all"
                                class="rounded-xl border border-blue1
                                       bg-blue1 px-5 py-3 font-pelak
                                       text-xs font-semibold text-white">
                                همه برنامه‌ها
                            </button>

                            <button type="button" data-filter="course"
                                class="rounded-xl border border-slate-300
                                       bg-white px-5 py-3 font-pelak
                                       text-xs font-semibold text-slate-600">
                                دوره‌ها
                            </button>

                            <button type="button" data-filter="event"
                                class="rounded-xl border border-slate-300
                                       bg-white px-5 py-3 font-pelak
                                       text-xs font-semibold text-slate-600">
                                رویدادها
                            </button>

                        </div>
                    </div>
                </div>

                <div class="p-5 md:p-6">
                    <div id="manage-programs-list"
                         class="grid grid-cols-1 gap-5 xl:grid-cols-2">

                        <div class="col-span-full rounded-2xl
                                    border border-[#D7E2F5]
                                    bg-[#F8FAFF] p-10 text-center
                                    font-pelak text-sm text-slate-500">
                            در حال دریافت برنامه‌ها...
                        </div>

                    </div>
                </div>

            </div>

            <!-- Edit Request Modal -->
            <div
                id="program-edit-modal"
                class="fixed inset-0 z-[1000] hidden
                       overflow-y-auto bg-slate-950/60 p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="program-edit-title"
            >
                <div class="mx-auto my-4 max-w-3xl overflow-hidden
                            rounded-[24px] border border-[#D7E2F5]
                            bg-white shadow-2xl">

                    <div class="flex items-center justify-between gap-4
                                border-b border-[#E2EAF6]
                                bg-[#F8FAFF] p-5 sm:p-6">

                        <div>
                            <h3 id="program-edit-title"
                                class="font-pelak text-lg font-bold text-[#172B67]">
                                درخواست ویرایش برنامه
                            </h3>

                            <p class="mt-2 font-estedad text-xs
                                      leading-7 text-slate-500">
                                تغییرات پس از تأیید مدیر منتشر خواهند شد.
                            </p>
                        </div>

                        <button
                            id="program-edit-close"
                            type="button"
                            class="rounded-xl border border-[#C8D7F2]
                                   bg-white px-4 py-2.5
                                   font-pelak text-xs text-slate-600"
                        >
                            بستن
                        </button>

                    </div>

                    <form id="program-edit-form"
                          class="flex flex-col gap-6 p-5 sm:p-6">

                        <div id="program-edit-fields"
                             class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        </div>

                        <div id="program-edit-feedback"
                             class="hidden rounded-xl px-4 py-3
                                    font-pelak text-xs leading-7"
                             role="alert">
                        </div>

                        <div class="flex flex-wrap justify-end gap-3
                                    border-t border-[#E2EAF6] pt-5">

                            <button type="button" id="program-edit-cancel"
                                class="rounded-xl border border-[#C8D7F2]
                                       px-5 py-3 font-pelak
                                       text-xs text-slate-600">
                                انصراف
                            </button>

                            <button type="submit" id="program-edit-submit"
                                class="rounded-xl bg-blue1 px-6 py-3
                                       font-pelak text-xs font-semibold
                                       text-white disabled:opacity-50">
                                ارسال درخواست ویرایش
                            </button>

                        </div>

                    </form>
                </div>
            </div>

            <!-- Details Modal -->
            <div
                id="manage-detail-modal"
                class="fixed inset-0 z-[1100] hidden
                       overflow-y-auto bg-slate-950/60 p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="manage-detail-title"
            >
                <div class="mx-auto my-4 max-w-5xl overflow-hidden
                            rounded-[24px] border border-[#D7E2F5]
                            bg-white shadow-2xl">

                    <div class="flex flex-wrap items-start justify-between
                                gap-4 border-b border-[#DCE6F7]
                                bg-[#F4F7FF] p-5 sm:p-7">

                        <div>
                            <p class="mb-2 font-pelak text-xs text-blue1">
                                پنل مدیریت برگزارکننده
                            </p>

                            <h2 id="manage-detail-title"
                                class="font-pelak text-lg font-bold
                                       leading-8 text-[#172B67]">
                                مدیریت برنامه
                            </h2>

                            <div id="manage-detail-status" class="mt-3"></div>
                        </div>

                        <button
                            id="manage-detail-close"
                            type="button"
                            class="rounded-xl border border-[#C8D7F2]
                                   bg-white px-5 py-3 font-pelak
                                   text-xs text-slate-700
                                   transition hover:bg-blue2"
                        >
                            بستن
                        </button>

                    </div>

                    <div class="border-b border-[#E2EAF6] px-5 py-4 sm:px-7">

                        <div id="manage-detail-tabs"
                             class="flex flex-wrap gap-2">

                            <button type="button" data-detail-tab="overview">
                                نمای کلی
                            </button>

                            <button type="button" data-detail-tab="registrations">
                                ثبت‌نام‌کنندگان
                            </button>

                            <button type="button" data-detail-tab="information">
                                اطلاعات برنامه
                            </button>

                            <button type="button" data-detail-tab="reports">
                                گزارش‌ها
                            </button>

                        </div>

                    </div>

                    <div id="manage-detail-content"
                         class="min-h-[300px] p-5 sm:p-7">
                    </div>

                </div>
            </div>

        </section>
    `;
}

function manageLatestEditRequest(programId) {
    return manageEditRequests
        .filter(item => {
            const id = typeof item.program === "object"
                ? item.program?.id
                : item.program;

            return Number(id) === Number(programId);
        })
        .sort((a, b) =>
            new Date(b.created_at).getTime()
            - new Date(a.created_at).getTime()
        )[0] || null;
}

function manageUpdateStats() {
    const stats = {
        "stat-total": managePrograms.length,
        "stat-pending": managePrograms.filter(
            item => item.status === "pending"
        ).length,
        "stat-approved": managePrograms.filter(
            item => item.status === "approved"
        ).length,
        "stat-rejected": managePrograms.filter(
            item => item.status === "rejected"
        ).length
    };

    Object.entries(stats).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = manageNumber(value);
        }
    });
}

function manageRenderPrograms() {
    const container = document.getElementById("manage-programs-list");
    if (!container) return;

    const filtered = managePrograms.filter(program => {
        const typeMatches =
            manageActiveFilter === "all"
            || program.type === manageActiveFilter;

        const searchMatches = String(program.title || "")
            .toLowerCase()
            .includes(manageSearch);

        return typeMatches && searchMatches;
    });

    if (!filtered.length) {
        container.innerHTML = `
            <div class="col-span-full rounded-2xl
                        border border-dashed border-[#C8D7F2]
                        bg-[#F8FAFF] p-12 text-center">

                <h3 class="font-pelak text-sm font-bold text-[#172B67]">
                    برنامه‌ای برای نمایش وجود ندارد.
                </h3>

                <p class="mt-3 font-estedad text-xs text-slate-500">
                    برنامه‌های ثبت‌شده شما در این قسمت نمایش داده می‌شوند.
                </p>

            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(program => {
        const status = manageProgramStatuses[program.status]
            || manageProgramStatuses.pending;

        const editRequest = manageLatestEditRequest(program.id);

        const editStatus = editRequest
            ? manageRequestStatuses[editRequest.status]
            : null;

        const hasPendingEdit = editRequest?.status === "pending";

        const canEdit =
            program.status === "approved"
            && manageRequestsLoaded
            && !hasPendingEdit;

        return `
            <article class="flex h-full flex-col overflow-hidden
                            rounded-[22px] border-2 border-[#D7E2F5]
                            bg-white
                            shadow-[0_6px_22px_rgba(23,43,103,0.045)]
                            transition-all duration-200
                            hover:border-[#B6C9EB]
                            hover:shadow-[0_12px_30px_rgba(23,43,103,0.08)]">

                <div class="p-5 md:p-6">

                    <div class="mb-4 flex flex-wrap items-center gap-2">

                        <span class="rounded-lg border border-[#CAD8F5]
                                     bg-blue2 px-3 py-1.5
                                     font-pelak text-xs font-semibold text-blue1">
                            ${manageProgramType(program)}
                        </span>

                        <span class="inline-flex items-center gap-2
                                     rounded-lg border px-3 py-1.5
                                     font-pelak text-xs font-semibold
                                     ${status.style}">
                            <span class="h-2 w-2 rounded-full ${status.dot}"></span>
                            ${status.title}
                        </span>

                    </div>

                    <h3 class="break-words font-pelak text-base
                               font-bold leading-8 text-[#172B67]">
                        ${manageEscape(program.title)}
                    </h3>

                    <p class="mt-3 font-pelak text-xs text-slate-500">
                        ${manageEscape(program.category_name || "بدون دسته‌بندی")}
                    </p>

                </div>

                <div class="mx-5 border-t border-[#E2EAF6] md:mx-6"></div>

                <div class="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 md:p-6">

                    ${manageInfoItem(
                        "تاریخ شروع",
                        manageDate(program.start_date)
                    )}

                    ${manageInfoItem(
                        "ساعت شروع",
                        manageInputTime(program.start_time) || "—"
                    )}

                    ${manageInfoItem(
                        "ظرفیت",
                        `${manageNumber(program.capacity)} نفر`
                    )}

                    ${manageInfoItem(
                        "هزینه ثبت‌نام",
                        manageProgramPrice(program)
                    )}

                    ${manageInfoItem(
                        "شیوه برگزاری",
                        program.method === "online" ? "آنلاین" : "حضوری"
                    )}

                    ${manageInfoItem(
                        "تاریخ ثبت",
                        manageDate(program.created_at)
                    )}

                </div>

                <div class="mt-auto flex flex-col gap-3 px-5 pb-5 md:px-6 md:pb-6">

                    <div class="rounded-xl border px-4 py-3 ${status.style}">
                        <p class="font-pelak text-xs font-bold">
                            ${status.title}
                        </p>

                        <p class="mt-2 font-estedad text-xs leading-7">
                            ${status.message}
                        </p>
                    </div>

                    ${editStatus ? `
                        <div class="rounded-xl border px-4 py-3 ${editStatus.style}">

                            <p class="font-pelak text-xs font-bold">
                                ${editStatus.title}
                            </p>

                            <p class="mt-2 font-estedad text-xs leading-7">
                                ${editStatus.message}
                            </p>

                            ${editRequest.status === "rejected"
                                && editRequest.rejection_reason ? `
                                <p class="mt-2 border-t border-current/10
                                          pt-2 font-estedad text-xs leading-7">
                                    دلیل رد:
                                    ${manageEscape(editRequest.rejection_reason)}
                                </p>
                            ` : ""}

                        </div>
                    ` : ""}

                    <button
                        type="button"
                        data-manage-details="${Number(program.id)}"
                        class="mt-2 w-full rounded-xl border border-blue1
                               bg-blue1 px-5 py-3.5 font-pelak
                               text-xs font-semibold text-white
                               shadow-[0_5px_16px_rgba(43,86,221,0.15)]
                               transition hover:bg-[#2148C5]"
                    >
                        مدیریت و مشاهده جزئیات
                    </button>

                    ${program.status === "approved" ? `
                        <button
                            type="button"
                            data-edit-program="${Number(program.id)}"
                            ${canEdit ? "" : "disabled"}
                            class="w-full rounded-xl border border-[#C8D7F2]
                                   bg-blue2 px-5 py-3.5 font-pelak
                                   text-xs font-semibold text-blue1
                                   transition hover:border-blue1
                                   disabled:cursor-not-allowed
                                   disabled:border-slate-200
                                   disabled:bg-slate-100
                                   disabled:text-slate-400"
                        >
                            ${hasPendingEdit
                                ? "در انتظار بررسی درخواست ویرایش"
                                : !manageRequestsLoaded
                                    ? "امکان بررسی وضعیت ویرایش وجود ندارد"
                                    : "ویرایش اطلاعات برنامه"}
                        </button>
                    ` : ""}

                </div>

            </article>
        `;
    }).join("");
}

/* ==========================================
   Program Details
   ========================================== */

function manageSelectedProgram() {
    return managePrograms.find(
        program => String(program.id) === String(manageSelectedProgramId)
    );
}

function manageRegistrationRecordIsActive(item) {
    return !["cancelled", "canceled"].includes(
        String(item.status || "").toLowerCase()
    );
}

function manageRegistrationCount(programId) {
    const cache = manageRegistrationCache.get(String(programId));

    if (cache?.status !== "success") return null;

    return cache.items.filter(manageRegistrationRecordIsActive).length;
}

function manageOverviewHTML(program) {
    const capacity = Number(program.capacity || 0);
    const count = manageRegistrationCount(program.id);

    const remaining = count === null
        ? null
        : Math.max(0, capacity - count);

    const percentage = count !== null && capacity > 0
        ? Math.min(100, Math.round(count / capacity * 100))
        : null;

    return `
        <div class="space-y-7">

            <div>
                <h3 class="font-pelak text-base font-bold text-[#172B67]">
                    نمای کلی برنامه
                </h3>

                <p class="mt-2 font-estedad text-sm text-slate-500">
                    وضعیت برگزاری و اطلاعات اصلی برنامه
                </p>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                ${manageInfoItem(
                    "ظرفیت کل",
                    `${manageNumber(capacity)} نفر`
                )}

                ${manageInfoItem(
                    "ثبت‌نام‌کنندگان",
                    count === null
                        ? "اطلاعات دریافت نشده"
                        : `${manageNumber(count)} نفر`
                )}

                ${manageInfoItem(
                    "ظرفیت باقی‌مانده",
                    remaining === null
                        ? "نامشخص"
                        : `${manageNumber(remaining)} نفر`
                )}

                ${manageInfoItem(
                    "هزینه شرکت",
                    manageProgramPrice(program)
                )}

            </div>

            ${percentage !== null ? `
                <div class="rounded-2xl border border-[#D7E2F5] p-5">

                    <div class="mb-4 flex justify-between
                                font-pelak text-sm text-[#172B67]">
                        <span>میزان تکمیل ظرفیت</span>
                        <span>${manageNumber(percentage)}٪</span>
                    </div>

                    <div class="h-3 overflow-hidden rounded-full bg-blue2">
                        <div class="h-full rounded-full bg-blue1"
                             style="width:${percentage}%"></div>
                    </div>

                </div>
            ` : `
                <div class="rounded-xl border border-[#D7E2F5]
                            bg-[#F8FAFF] p-4 font-estedad
                            text-xs leading-7 text-slate-600">
                    برای مشاهده آمار ثبت‌نام، اطلاعات شرکت‌کنندگان
                    باید از سرور دریافت شود.
                </div>
            `}

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

                ${manageInfoItem(
                    "تاریخ شروع",
                    manageDate(program.start_date)
                )}

                ${manageInfoItem(
                    "ساعت شروع",
                    manageInputTime(program.start_time) || "—"
                )}

                ${manageInfoItem(
                    "شیوه برگزاری",
                    program.method === "online" ? "آنلاین" : "حضوری"
                )}

                ${manageInfoItem(
                    "محل برگزاری",
                    program.location || "مشخص نشده"
                )}

            </div>

        </div>
    `;
}

function manageInformationHTML(program) {
    const fields = [
        ["عنوان برنامه", program.title],
        ["نوع برنامه", manageProgramType(program)],
        ["دسته‌بندی", program.category_name || "—"],
        ["ظرفیت", `${manageNumber(program.capacity)} نفر`],
        ["هزینه", manageProgramPrice(program)],
        ["تاریخ شروع", manageDate(program.start_date)],
        ["تاریخ پایان", manageDate(program.end_date)],
        ["ساعت شروع", manageInputTime(program.start_time) || "—"],
        ["شروع ثبت‌نام", manageDate(program.registration_start)],
        ["پایان ثبت‌نام", manageDate(program.registration_end)],
        ["شیوه برگزاری", program.method === "online" ? "آنلاین" : "حضوری"],
        ["محل برگزاری", program.location || "—"],
        ["اطلاعات تماس", program.contact || "—"],
        ["تاریخ ایجاد", manageDate(program.created_at)]
    ];

    return `
        <div class="space-y-6">

            <div>
                <h3 class="font-pelak text-base font-bold text-[#172B67]">
                    اطلاعات کامل برنامه
                </h3>

                <p class="mt-2 font-estedad text-sm text-slate-500">
                    مشخصات ثبت‌شده در سامانه
                </p>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                ${fields.map(([label, value]) =>
                    manageInfoItem(label, value)
                ).join("")}
            </div>

            <div class="rounded-2xl border border-[#D7E2F5]
                        bg-[#F8FAFF] p-5">

                <h4 class="mb-4 font-pelak text-sm font-bold text-[#172B67]">
                    توضیحات برنامه
                </h4>

                <p class="whitespace-pre-wrap break-words
                          font-estedad text-sm leading-9 text-slate-600">
                    ${manageEscape(program.description || "توضیحی ثبت نشده است.")}
                </p>

            </div>

        </div>
    `;
}

async function manageLoadRegistrations(programId, force = false) {
    const key = String(programId);

    if (!force && manageRegistrationCache.has(key)) {
        return manageRegistrationCache.get(key);
    }

    try {
        const result = await manageRequest(
            REGISTRATIONS_API(programId)
        );

        const data = {
            status: "success",
            items: manageArray(result)
        };

        manageRegistrationCache.set(key, data);
        return data;

    } catch (error) {
        const data = {
            status: "error",
            message: error.message
        };

        manageRegistrationCache.set(key, data);
        return data;
    }
}

function manageRegistrationName(item) {
    return item.full_name || item.user?.full_name
        || item.user?.username || "—";
}


function manageRegistrationsHTML(program, data) {
    if (data.status === "error") {
        return `
            <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <h3 class="font-pelak text-sm font-bold text-amber-800">
                    دریافت ثبت‌نام‌کنندگان امکان‌پذیر نیست
                </h3>

                <p class="mt-3 font-estedad text-sm leading-8 text-amber-700">
                    ${manageEscape(data.message)}
                </p>

                <button
                    type="button"
                    data-refresh-registrations="${Number(program.id)}"
                    class="mt-5 rounded-xl border border-amber-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-amber-800"
                >
                    تلاش مجدد
                </button>
            </div>
        `;
    }

    const registrations = data.items || [];

    const activeCount = registrations.filter(
        item => !["cancelled", "canceled"].includes(
            String(item.status || "").toLowerCase()
        )
    ).length;

    const cancelledCount = registrations.length - activeCount;

    if (!registrations.length) {
        return `
            <div class="rounded-2xl border border-dashed border-[#C8D7F2] bg-[#F8FAFF] p-12 text-center">
                <h3 class="font-pelak text-sm font-bold text-[#172B67]">
                    هنوز ثبت‌نامی وجود ندارد
                </h3>

                <p class="mt-3 font-estedad text-xs text-slate-500">
                    ثبت‌نام‌کنندگان این برنامه در این قسمت نمایش داده می‌شوند.
                </p>

                <button
                    type="button"
                    data-refresh-registrations="${Number(program.id)}"
                    class="mt-5 rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs text-white"
                >
                    به‌روزرسانی
                </button>
            </div>
        `;
    }

    return `
        <div class="space-y-6">

            <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h3 class="font-pelak text-base font-bold text-[#172B67]">
                        ثبت‌نام‌کنندگان برنامه
                    </h3>

                    <p class="mt-2 font-estedad text-xs text-slate-500">
                        مدیریت و مشاهده وضعیت ثبت‌نام شرکت‌کنندگان
                    </p>
                </div>

                <div class="flex flex-wrap gap-2">
                    <button
                        type="button"
                        data-refresh-registrations="${Number(program.id)}"
                        class="rounded-xl border border-[#C8D7F2] bg-white px-4 py-3 font-pelak text-xs text-blue1"
                    >
                        به‌روزرسانی
                    </button>

                    <button
                        type="button"
                        data-export-registrations="${Number(program.id)}"
                        class="rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs text-white"
                    >
                        خروجی CSV
                    </button>
                </div>
            </div>

            <!-- Registration Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div class="rounded-2xl border border-[#D7E2F5] bg-[#F8FAFF] p-5">
                    <p class="font-pelak text-xs text-slate-500">
                        کل ثبت‌نام‌ها
                    </p>

                    <p class="mt-3 font-pelak text-2xl font-bold text-[#172B67]">
                        ${manageNumber(registrations.length)}
                    </p>
                </div>

                <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <p class="font-pelak text-xs text-emerald-700">
                        ثبت‌نام‌های فعال
                    </p>

                    <p class="mt-3 font-pelak text-2xl font-bold text-emerald-700">
                        ${manageNumber(activeCount)}
                    </p>
                </div>

                <div class="rounded-2xl border border-red-200 bg-red-50 p-5">
                    <p class="font-pelak text-xs text-red-700">
                        ثبت‌نام‌های لغوشده
                    </p>

                    <p class="mt-3 font-pelak text-2xl font-bold text-red-700">
                        ${manageNumber(cancelledCount)}
                    </p>
                </div>

            </div>

            <!-- Search -->
            <input
                id="manage-registration-search"
                type="search"
                placeholder="جست‌وجوی نام، شماره تماس یا ایمیل..."
                class="w-full rounded-xl border border-[#C8D7F2] bg-[#F8FAFF] px-4 py-3.5 font-pelak text-sm outline-none focus:border-blue1"
            >

            <!-- Registration Table -->
            <div class="overflow-x-auto rounded-2xl border border-[#D7E2F5]">

                <table class="w-full min-w-[750px] text-right">

                    <thead class="bg-[#F4F7FF]">
                        <tr class="font-pelak text-xs text-[#172B67]">
                            <th class="p-4">نام و نام خانوادگی</th>
                            <th class="p-4">شماره تماس</th>
                            <th class="p-4">ایمیل</th>
                            <th class="p-4">تاریخ ثبت‌نام</th>
                            <th class="p-4">وضعیت ثبت‌نام</th>
                            <th class="p-4">توضیحات</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${registrations.map(item => {
                            const name = manageRegistrationName(item);

                            const isCancelled = [
                                "cancelled",
                                "canceled"
                            ].includes(
                                String(item.status || "").toLowerCase()
                            );

                            const searchText = [
                                name,
                                item.phone,
                                item.email
                            ].join(" ").toLowerCase();

                            return `
                                <tr
                                    data-registration-row
                                    data-search="${manageEscape(searchText)}"
                                    class="border-t border-[#E2EAF6] font-estedad text-xs text-slate-700 ${isCancelled ? "bg-red-50/30" : ""}"
                                >

                                    <td class="p-4 font-semibold">
                                        ${manageEscape(name)}
                                    </td>

                                    <td class="p-4" dir="ltr">
                                        ${manageEscape(item.phone || "—")}
                                    </td>

                                    <td class="p-4">
                                        ${manageEscape(item.email || "—")}
                                    </td>

                                    <td class="p-4">
                                        ${manageDate(item.created_at)}
                                    </td>

                                    <td class="p-4">
                                        <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${
                                            isCancelled
                                                ? "border-red-200 bg-red-50 text-red-700"
                                                : "border-emerald-200 bg-emerald-50 text-emerald-700"
                                        }">

                                            <span class="size-2 rounded-full ${
                                                isCancelled
                                                    ? "bg-red-500"
                                                    : "bg-emerald-500"
                                            }"></span>

                                            ${isCancelled
                                                ? "لغو شده"
                                                : "ثبت‌نام شده"}

                                        </span>
                                    </td>

                                    <td class="max-w-[220px] break-words p-4">
                                        ${manageEscape(item.description || "—")}
                                    </td>

                                </tr>
                            `;
                        }).join("")}
                    </tbody>

                </table>

            </div>

        </div>
    `;
}


function manageReportsHTML(program) {
    const cached = manageRegistrationCache.get(String(program.id));

    if (cached?.status !== "success") {
        return `
            <div class="rounded-xl border border-[#D7E2F5]
                        bg-[#F8FAFF] p-6 font-estedad
                        text-sm leading-8 text-slate-600">
                گزارش ثبت‌نام پس از دریافت اطلاعات واقعی
                شرکت‌کنندگان از سرور قابل نمایش خواهد بود.
            </div>
        `;
    }

    const records = cached.items;
    const active = records.filter(manageRegistrationRecordIsActive);

    const capacity = Number(program.capacity || 0);
    const count = active.length;

    const percentage = capacity > 0
        ? Math.round(count / capacity * 100)
        : 0;

    const cancelled = records.length - count;

    return `
        <div class="space-y-6">

            <div>
                <h3 class="font-pelak text-base font-bold text-[#172B67]">
                    گزارش ثبت‌نام برنامه
                </h3>

                <p class="mt-2 font-estedad text-xs text-slate-500">
                    آمار محاسبه‌شده از اطلاعات ثبت‌نام‌های دریافتی
                </p>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                ${manageInfoItem(
                    "ثبت‌نام فعال",
                    `${manageNumber(count)} نفر`
                )}

                ${manageInfoItem(
                    "ثبت‌نام لغوشده",
                    `${manageNumber(cancelled)} نفر`
                )}

                ${manageInfoItem(
                    "ظرفیت باقی‌مانده",
                    `${manageNumber(Math.max(0, capacity - count))} نفر`
                )}

                ${manageInfoItem(
                    "درصد تکمیل",
                    `${manageNumber(percentage)}٪`
                )}

            </div>

            <div class="rounded-2xl border border-[#D7E2F5]
                        bg-white p-6">

                <div class="mb-4 flex justify-between
                            font-pelak text-sm text-[#172B67]">
                    <span>میزان تکمیل ظرفیت</span>
                    <span>${manageNumber(percentage)}٪</span>
                </div>

                <div class="h-3 overflow-hidden rounded-full bg-blue2">
                    <div class="h-full rounded-full bg-blue1"
                         style="width:${Math.min(100, percentage)}%"></div>
                </div>

            </div>

        </div>
    `;
}

async function manageRenderDetailTab() {
    const program = manageSelectedProgram();
    const content = document.getElementById("manage-detail-content");

    if (!program || !content) return;

    const tabs = document.getElementById("manage-detail-tabs");

    tabs?.querySelectorAll("[data-detail-tab]").forEach(button => {
        const active = button.dataset.detailTab === manageDetailTab;

        button.className = active
            ? "rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white"
            : "rounded-xl border border-[#D7E2F5] bg-white px-5 py-3 font-pelak text-xs text-slate-600 hover:bg-blue2";
    });

    if (manageDetailTab === "overview") {
        content.innerHTML = manageOverviewHTML(program);
        return;
    }

    if (manageDetailTab === "information") {
        content.innerHTML = manageInformationHTML(program);
        return;
    }

    if (manageDetailTab === "reports") {
        content.innerHTML = manageReportsHTML(program);
        return;
    }

    content.innerHTML = `
        <div class="rounded-xl border border-[#D7E2F5]
                    bg-[#F8FAFF] p-8 text-center
                    font-pelak text-sm text-slate-500">
            در حال دریافت ثبت‌نام‌کنندگان...
        </div>
    `;

    const requestedId = String(program.id);

    const data = await manageLoadRegistrations(program.id);

    if (
        String(manageSelectedProgramId) !== requestedId ||
        manageDetailTab !== "registrations"
    ) {
        return;
    }

    content.innerHTML = manageRegistrationsHTML(program, data);
}

function manageOpenDetails(programId) {
    const program = managePrograms.find(
        item => String(item.id) === String(programId)
    );

    if (!program) return;

    manageSelectedProgramId = program.id;
    manageDetailTab = "overview";

    const modal = document.getElementById("manage-detail-modal");
    if (!modal) return;

    document.getElementById("manage-detail-title").textContent =
        program.title;

    const status = manageProgramStatuses[program.status]
        || manageProgramStatuses.pending;

    document.getElementById("manage-detail-status").innerHTML = `
        <span class="inline-flex rounded-lg border px-3 py-1.5
                     font-pelak text-xs ${status.style}">
            ${status.title}
        </span>
    `;

    modal.classList.remove("hidden");

    manageRenderDetailTab();
}

function manageCloseDetails() {
    document.getElementById("manage-detail-modal")
        ?.classList.add("hidden");

    manageSelectedProgramId = null;
}

function manageExportRegistrations(programId) {
    const cached = manageRegistrationCache.get(String(programId));

    if (cached?.status !== "success") return;

    const rows = [
        ["نام", "شماره تماس", "ایمیل", "تاریخ ثبت‌نام", "وضعیت", "توضیحات"],
        ...cached.items.map(item => [
            manageRegistrationName(item),
            item.phone || "",
            item.email || "",
            item.created_at || "",
            item.status || "registered",
            item.description || ""
        ])
    ];

    const csv = "\uFEFF" + rows.map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
    ).join("\r\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `program-${programId}-registrations.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

/* ==========================================
   Edit Request
   ========================================== */

function manageField(
    name,
    label,
    value,
    type = "text",
    options = null,
    wide = false
) {
    const baseClass = `
        w-full rounded-xl border border-[#C8D7F2]
        bg-[#F8FAFF] px-3 py-3 font-pelak text-sm
        text-slate-800 outline-none
        focus:border-blue1 focus:bg-white
    `;

    const safeName = manageEscape(name);
    const safeValue = manageEscape(value ?? "");

    let control = "";

    if (options) {
        control = `
            <select name="${safeName}" class="${baseClass}">
                ${options.map(option => `
                    <option
                        value="${manageEscape(option.value)}"
                        ${String(option.value) === String(value)
                            ? "selected"
                            : ""}
                    >
                        ${manageEscape(option.label)}
                    </option>
                `).join("")}
            </select>
        `;

    } else if (type === "textarea") {
        control = `
            <textarea
                name="${safeName}"
                rows="5"
                class="${baseClass}"
            >${safeValue}</textarea>
        `;

    } else {
        control = `
            <input
                name="${safeName}"
                type="${type}"
                value="${safeValue}"
                ${type === "number" ? 'min="0" step="1"' : ""}
                class="${baseClass}"
            >
        `;
    }

    return `
        <label class="flex flex-col gap-2 ${wide ? "sm:col-span-2" : ""}">

            <span class="font-pelak text-xs font-semibold text-[#172B67]">
                ${label}
            </span>

            ${control}

        </label>
    `;
}

function manageShowFeedback(message, isError = true) {
    const feedback = document.getElementById("program-edit-feedback");
    if (!feedback) return;

    feedback.textContent = message;

    feedback.className = `
        rounded-xl border px-4 py-3 font-pelak text-xs leading-7
        ${isError
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-emerald-200 bg-emerald-50 text-emerald-700"}
    `;
}

function manageCloseModal() {
    if (manageSubmitting) return;

    document.getElementById("program-edit-modal")
        ?.classList.add("hidden");

    document.getElementById("program-edit-form")?.reset();

    document.getElementById("program-edit-feedback")
        ?.classList.add("hidden");

    manageEditingProgram = null;
}

async function manageOpenModal(programId) {
    const program = managePrograms.find(
        item => Number(item.id) === Number(programId)
    );

    if (!program || program.status !== "approved") return;
    if (!manageRequestsLoaded) return;

    if (manageLatestEditRequest(program.id)?.status === "pending") {
        return;
    }

    manageEditingProgram = program;

    const modal = document.getElementById("program-edit-modal");
    const fields = document.getElementById("program-edit-fields");
    const feedback = document.getElementById("program-edit-feedback");

    modal.classList.remove("hidden");
    feedback.classList.add("hidden");

    fields.innerHTML = `
        <p class="sm:col-span-2 font-pelak text-sm text-slate-500">
            در حال دریافت دسته‌بندی‌ها...
        </p>
    `;

    try {
        if (!manageCategories.length) {
            manageCategories = manageArray(
                await manageRequest(CATEGORIES_API)
            );
        }

        if (!manageCategories.length) {
            throw new Error("دسته‌بندی قابل انتخابی وجود ندارد.");
        }

        if (manageEditingProgram?.id !== program.id) return;

        fields.innerHTML = [
            manageField(
                "title",
                "عنوان برنامه",
                program.title,
                "text",
                null,
                true
            ),
            manageField(
                "category",
                "دسته‌بندی",
                program.category,
                "text",
                manageCategories.map(category => ({
                    value: category.id,
                    label: category.name
                }))
            ),
            manageField(
                "capacity",
                "ظرفیت (نفر)",
                program.capacity,
                "number"
            ),
            manageField(
                "price",
                "هزینه ثبت‌نام (تومان)",
                program.price,
                "number"
            ),
            manageField(
                "start_date",
                "تاریخ شروع",
                manageInputDate(program.start_date),
                "date"
            ),
            manageField(
                "start_time",
                "ساعت شروع",
                manageInputTime(program.start_time),
                "time"
            ),
            manageField(
                "end_date",
                "تاریخ پایان",
                manageInputDate(program.end_date),
                "date"
            ),
            manageField(
                "method",
                "شیوه برگزاری",
                program.method,
                "text",
                [
                    { value: "in_person", label: "حضوری" },
                    { value: "online", label: "آنلاین" }
                ]
            ),
            manageField(
                "location",
                "محل برگزاری",
                program.location
            ),
            manageField(
                "contact",
                "اطلاعات تماس",
                program.contact
            ),
            manageField(
                "registration_start",
                "تاریخ شروع ثبت‌نام",
                manageInputDate(program.registration_start),
                "date"
            ),
            manageField(
                "registration_end",
                "تاریخ پایان ثبت‌نام",
                manageInputDate(program.registration_end),
                "date"
            ),
            manageField(
                "description",
                "توضیحات برنامه",
                program.description,
                "textarea",
                null,
                true
            )
        ].join("");

    } catch (error) {
        fields.innerHTML = "";
        manageShowFeedback(error.message);
    }
}

function manageGetChanges(program, form) {
    const data = new FormData(form);

    const fields = [
        "title",
        "category",
        "description",
        "start_date",
        "start_time",
        "end_date",
        "method",
        "location",
        "contact",
        "capacity",
        "price",
        "registration_start",
        "registration_end"
    ];

    const numericFields = new Set([
        "category",
        "capacity",
        "price"
    ]);

    const dateFields = new Set([
        "start_date",
        "end_date",
        "registration_start",
        "registration_end"
    ]);

    const changes = {};

    for (const name of fields) {
        const raw = String(data.get(name) ?? "").trim();

        let newValue = raw;
        let oldValue = program[name];

        if (numericFields.has(name)) {
            newValue = raw === "" ? null : Number(raw);

            oldValue = oldValue === null || oldValue === ""
                ? null
                : Number(oldValue);

        } else if (dateFields.has(name)) {
            newValue = raw || null;
            oldValue = manageInputDate(oldValue) || null;

        } else if (name === "start_time") {
            newValue = manageInputTime(raw);
            oldValue = manageInputTime(oldValue);

        } else {
            oldValue = String(oldValue ?? "").trim();
        }

        if (newValue !== oldValue) {
            changes[name] = newValue;
        }
    }

    return changes;
}

async function manageSubmitEdit(event) {
    event.preventDefault();

    if (!manageEditingProgram || manageSubmitting) return;

    const program = manageEditingProgram;
    const form = event.currentTarget;

    const changes = manageGetChanges(program, form);

    if (!Object.keys(changes).length) {
        manageShowFeedback(
            "هیچ تغییری نسبت به اطلاعات فعلی برنامه ثبت نکرده‌اید."
        );
        return;
    }

    if (!String(new FormData(form).get("title") || "").trim()) {
        manageShowFeedback("عنوان برنامه نمی‌تواند خالی باشد.");
        return;
    }

    const button = document.getElementById("program-edit-submit");
    const modal = document.getElementById("program-edit-modal");
    const feedback = document.getElementById("program-edit-feedback");
    const fields = document.getElementById("program-edit-fields");

    manageSubmitting = true;
    button.disabled = true;
    button.textContent = "در حال ارسال درخواست...";

    feedback.classList.add("hidden");

    try {
        const result = await manageRequest(
            `${API_BASE}${program.id}/edit-request/`,
            {
                method: "POST",
                body: JSON.stringify({ changes })
            }
        );

        if (result.edit_request) {
            manageEditRequests = manageEditRequests.filter(
                item => Number(item.id) !== Number(result.edit_request.id)
            );

            manageEditRequests.unshift(result.edit_request);
        }

        try {
            manageEditRequests = manageArray(
                await manageRequest(EDIT_REQUESTS_API)
            );

            manageRequestsLoaded = true;

        } catch (error) {
            console.error("دریافت وضعیت درخواست ویرایش:", error);

            if (!result.edit_request) {
                manageRequestsLoaded = false;
            }
        }

        manageEditingProgram = null;

        modal.classList.add("hidden");
        form.reset();
        fields.innerHTML = "";
        feedback.classList.add("hidden");

        manageRenderPrograms();

    } catch (error) {
        manageShowFeedback(
            error.message || "ثبت درخواست ویرایش ناموفق بود."
        );

    } finally {
        manageSubmitting = false;
        button.disabled = false;
        button.textContent = "ارسال درخواست ویرایش";
    }
}

/* ==========================================
   Data Loading
   ========================================== */

async function manageLoadPrograms() {
    const container = document.getElementById("manage-programs-list");
    if (!container) return;

    container.innerHTML = `
        <div class="col-span-full rounded-2xl border border-[#D7E2F5]
                    bg-[#F8FAFF] p-10 text-center
                    font-pelak text-sm text-slate-500">
            در حال دریافت برنامه‌ها...
        </div>
    `;

    try {
        const [programsResult, editsResult] = await Promise.allSettled([
            manageRequest(PROGRAMS_API),
            manageRequest(EDIT_REQUESTS_API)
        ]);

        if (programsResult.status === "rejected") {
            throw programsResult.reason;
        }

        managePrograms = manageArray(programsResult.value);

        if (editsResult.status === "fulfilled") {
            manageEditRequests = manageArray(editsResult.value);
            manageRequestsLoaded = true;

        } else {
            manageEditRequests = [];
            manageRequestsLoaded = false;

            console.error(
                "دریافت درخواست‌های ویرایش:",
                editsResult.reason
            );
        }

        manageUpdateStats();
        manageRenderPrograms();

    } catch (error) {
        console.error("Manage programs error:", error);

        container.innerHTML = `
            <div class="col-span-full rounded-2xl
                        border border-red-200 bg-red-50
                        p-8 text-center">

                <p class="font-pelak text-sm font-bold text-red-700">
                    دریافت اطلاعات برنامه‌ها ناموفق بود.
                </p>

                <p class="mt-3 font-estedad text-xs
                          leading-7 text-red-600">
                    ${manageEscape(error.message)}
                </p>

                <button
                    type="button"
                    id="manage-programs-retry"
                    class="mt-5 rounded-xl border border-red-200
                           bg-white px-5 py-3 font-pelak
                           text-xs text-red-700"
                >
                    تلاش مجدد
                </button>

            </div>
        `;

        document.getElementById("manage-programs-retry")
            ?.addEventListener("click", manageLoadPrograms);
    }
}

/* ==========================================
   Initialization
   ========================================== */

export async function initManageEvents() {
    const container = document.getElementById("manage-programs-list");
    const filters = document.getElementById("program-filters");
    const editModal = document.getElementById("program-edit-modal");
    const editForm = document.getElementById("program-edit-form");
    const detailModal = document.getElementById("manage-detail-modal");

    if (
        !container ||
        !filters ||
        !editModal ||
        !editForm ||
        !detailModal
    ) {
        return;
    }

    managePrograms = [];
    manageEditRequests = [];
    manageCategories = [];

    manageActiveFilter = "all";
    manageSearch = "";
    manageEditingProgram = null;
    manageSubmitting = false;
    manageRequestsLoaded = false;

    manageSelectedProgramId = null;
    manageDetailTab = "overview";
    manageRegistrationCache.clear();

    if (!manageToken()) {
        container.innerHTML = `
            <div class="col-span-full rounded-2xl
                        border border-red-200 bg-red-50
                        p-8 text-center">

                <p class="font-pelak text-sm text-red-700">
                    برای مشاهده برنامه‌ها ابتدا وارد حساب کاربری شوید.
                </p>

            </div>
        `;
        return;
    }

    // Program Filters
    filters.onclick = event => {
        const button = event.target.closest("[data-filter]");

        if (!button || !filters.contains(button)) return;

        manageActiveFilter = button.dataset.filter;

        filters.querySelectorAll("[data-filter]").forEach(item => {
            const active = item.dataset.filter === manageActiveFilter;

            item.className = active
                ? "rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white"
                : "rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600";
        });

        manageRenderPrograms();
    };

    // Program Search
    const searchInput = document.getElementById("manage-program-search");

    if (searchInput) {
        searchInput.oninput = event => {
            manageSearch = event.target.value.trim().toLowerCase();
            manageRenderPrograms();
        };
    }

    // Program Card Actions
    container.onclick = event => {
        const detailButton = event.target.closest(
            "[data-manage-details]"
        );

        if (detailButton) {
            manageOpenDetails(detailButton.dataset.manageDetails);
            return;
        }

        const editButton = event.target.closest(
            "[data-edit-program]"
        );

        if (!editButton || editButton.disabled) return;

        manageOpenModal(editButton.dataset.editProgram);
    };

    // Edit Modal
    document.getElementById("program-edit-close").onclick =
        manageCloseModal;

    document.getElementById("program-edit-cancel").onclick =
        manageCloseModal;

    editModal.onclick = event => {
        if (event.target === editModal) {
            manageCloseModal();
        }
    };

    editForm.onsubmit = manageSubmitEdit;

    // Details Modal
    detailModal.onclick = async event => {
        if (
            event.target === detailModal ||
            event.target.closest("#manage-detail-close")
        ) {
            manageCloseDetails();
            return;
        }

        const tabButton = event.target.closest("[data-detail-tab]");

        if (tabButton) {
            manageDetailTab = tabButton.dataset.detailTab;
            await manageRenderDetailTab();
            return;
        }

        const refreshButton = event.target.closest(
            "[data-refresh-registrations]"
        );

        if (refreshButton) {
            const id = refreshButton.dataset.refreshRegistrations;

            manageRegistrationCache.delete(String(id));

            await manageRenderDetailTab();
            return;
        }

        const exportButton = event.target.closest(
            "[data-export-registrations]"
        );

        if (exportButton) {
            manageExportRegistrations(
                exportButton.dataset.exportRegistrations
            );
        }
    };

    detailModal.oninput = event => {
        if (event.target.id !== "manage-registration-search") {
            return;
        }

        const query = event.target.value.trim().toLowerCase();

        detailModal.querySelectorAll("[data-registration-row]")
            .forEach(row => {
                row.classList.toggle(
                    "hidden",
                    !row.dataset.search.includes(query)
                );
            });
    };

    // Refresh
    const refreshButton = document.getElementById("manage-refresh");

    if (refreshButton) {
        refreshButton.onclick = async () => {
            manageRegistrationCache.clear();
            await manageLoadPrograms();
        };
    }

    await manageLoadPrograms();
}
