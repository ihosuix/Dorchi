
const COURSES_API = "http://127.0.0.1:8000/api/programs/admin/programs/";
const COURSE_EDITS_API = "http://127.0.0.1:8000/api/programs/edit-requests/admin/";

let adminCourses = [];
let adminCourseEdits = [];
let activeCourseTab = "courses";
let courseBusy = false;
let courseModalState = null;

const courseStatusMap = {
    pending: {
        label: "در انتظار تأیید",
        className: "bg-amber-50 text-amber-700 border-amber-200"
    },
    approved: {
        label: "تأیید شده",
        className: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    rejected: {
        label: "رد شده",
        className: "bg-red-50 text-red-700 border-red-200"
    }
};

const courseFieldNames = {
    title: "عنوان",
    description: "توضیحات",
    category: "دسته‌بندی",
    start_date: "تاریخ شروع",
    start_time: "ساعت شروع",
    end_date: "تاریخ پایان",
    method: "شیوه برگزاری",
    location: "محل برگزاری",
    contact: "اطلاعات تماس",
    capacity: "ظرفیت",
    price: "هزینه",
    registration_start: "شروع ثبت‌نام",
    registration_end: "پایان ثبت‌نام"
};

function courseEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function courseArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

function courseDate(value) {
    if (!value) return "—";

    const raw = String(value);
    const date = new Date(
        /^\d{4}-\d{2}-\d{2}$/.test(raw)
            ? `${raw}T12:00:00`
            : raw
    );

    if (Number.isNaN(date.getTime())) return raw;

    return date.toLocaleDateString("fa-IR");
}

function courseValue(field, value) {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    if (field === "method") {
        return value === "online" ? "آنلاین" : "حضوری";
    }

    if (field === "price") {
        const number = Number(value);
        return number === 0
            ? "رایگان"
            : `${number.toLocaleString("fa-IR")} تومان`;
    }

    if (field === "capacity") {
        return `${Number(value).toLocaleString("fa-IR")} نفر`;
    }

    if (field === "start_time") {
        return String(value).slice(0, 5);
    }

    if ([
        "start_date",
        "end_date",
        "registration_start",
        "registration_end"
    ].includes(field)) {
        return courseDate(value);
    }

    return String(value);
}

function courseBadge(status) {
    const info = courseStatusMap[status] || {
        label: "نامشخص",
        className: "bg-slate-100 text-slate-600 border-slate-200"
    };

    return `
        <span class="inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${info.className}">
            ${info.label}
        </span>
    `;
}

function courseInfo(label, value) {
    return `
        <div class="min-w-0">
            <p class="text-[11px] text-slate-400">${label}</p>
            <p class="mt-1 truncate text-xs font-semibold text-slate-700"
                title="${courseEscape(value)}">
                ${courseEscape(value)}
            </p>
        </div>
    `;
}

async function courseFetch(url, options = {}) {
    const token = localStorage.getItem("adminToken");

    if (!token) {
        throw new Error("دسترسی مدیر پیدا نشد.");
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

    const data = response.status === 204
        ? {}
        : await response.json().catch(() => ({}));

    if (!response.ok) {
        const detail = data.detail || data.message;

        const errors = Object.entries(data)
            .map(([key, value]) => {
                if (key === "detail" || key === "message") return "";
                return Array.isArray(value)
                    ? value.join("، ")
                    : typeof value === "string"
                        ? value
                        : JSON.stringify(value);
            })
            .filter(Boolean)
            .join("، ");

        throw new Error(
            detail || errors || `خطای سرور (${response.status})`
        );
    }

    return data;
}

export function coursesSection() {
    return `
        <section class="flex flex-col gap-5 font-pelak" dir="rtl">

            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                        <h2 class="text-xl font-bold text-slate-900">
                            مدیریت دوره‌ها
                        </h2>
                    </div>

                    <p class="text-[13px] leading-7 text-slate-500">
                        بررسی دوره‌های آموزشی و درخواست‌های ویرایش برگزارکنندگان
                    </p>
                </div>

                <button id="course-refresh" type="button"
                    class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
                    به‌روزرسانی
                </button>
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">کل دوره‌ها</p>
                    <p id="course-stat-total"
                        class="mt-2 text-2xl font-bold text-slate-900">—</p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">در انتظار تأیید</p>
                    <p id="course-stat-pending"
                        class="mt-2 text-2xl font-bold text-amber-600">—</p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">درخواست ویرایش جدید</p>
                    <p id="course-stat-edits"
                        class="mt-2 text-2xl font-bold text-blue1">—</p>
                </div>

            </div>

            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">

                    <div>
                        <h3 class="text-sm font-bold text-slate-900">
                            فهرست مدیریت دوره‌ها
                        </h3>
                        <p class="mt-1 text-xs text-slate-500">
                            مدیریت وضعیت و بررسی تغییرات
                        </p>
                    </div>

                    <div id="course-tabs"
                        class="flex items-center gap-2 rounded-xl bg-slate-100 p-1">

                        <button type="button" data-course-tab="courses"
                            class="rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-blue1 shadow-sm">
                            دوره‌ها
                        </button>

                        <button type="button" data-course-tab="edits"
                            class="flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-slate-500">
                            درخواست‌های ویرایش
                            <span id="course-edit-count"
                                class="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700">
                                ۰
                            </span>
                        </button>
                    </div>
                </div>

                <div id="courses-content" class="p-4 md:p-5">
                    <div class="py-12 text-center text-sm text-slate-500">
                        در حال دریافت اطلاعات...
                    </div>
                </div>
            </div>

            <div id="course-decision-modal"
                class="hidden fixed inset-0 z-[1000] overflow-y-auto bg-slate-950/50 p-4"
                role="dialog"
                aria-modal="true">

                <div class="mx-auto my-12 max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

                    <div class="flex items-center justify-between border-b border-slate-100 p-5">
                        <h3 id="course-modal-title"
                            class="text-sm font-bold text-slate-900">
                            بررسی درخواست
                        </h3>

                        <button type="button" id="course-modal-close"
                            class="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-500">
                            بستن
                        </button>
                    </div>

                    <form id="course-decision-form" class="flex flex-col gap-4 p-5">

                        <p id="course-modal-description"
                            class="text-xs leading-7 text-slate-600">
                        </p>

                        <div id="course-reason-box" class="hidden flex-col gap-2">
                            <label class="text-xs font-semibold text-slate-700">
                                دلیل رد درخواست
                            </label>

                            <textarea id="course-rejection-reason"
                                rows="4"
                                class="w-full resize-none rounded-xl border border-slate-200 p-3 text-xs leading-7 outline-none focus:border-blue1"
                                placeholder="دلیل رد درخواست را وارد کنید..."></textarea>
                        </div>

                        <p id="course-modal-error"
                            class="hidden rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-700">
                        </p>

                        <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
                            <button type="button" id="course-modal-cancel"
                                class="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600">
                                انصراف
                            </button>

                            <button type="submit" id="course-modal-submit"
                                class="rounded-xl bg-blue1 px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50">
                                تأیید
                            </button>
                        </div>
                    </form>
                </div>
            </div>

        </section>
    `;
}

function renderCourseCard(course) {
    const price = Number(course.price || 0);

    return `
        <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm">

            <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-lg bg-blue1/5 px-2.5 py-1 text-[11px] font-semibold text-blue1">
                    دوره آموزشی
                </span>

                ${courseBadge(course.status)}
            </div>

            <h3 class="mt-3 line-clamp-2 text-[14px] font-bold leading-7 text-slate-900">
                ${courseEscape(course.title)}
            </h3>

            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                <span>
                    دسته‌بندی:
                    <strong class="font-semibold text-slate-700">
                        ${courseEscape(course.category_name || "—")}
                    </strong>
                </span>

                <span>
                    برگزارکننده:
                    <strong class="font-semibold text-slate-700">
                        ${courseEscape(course.organizer || "—")}
                    </strong>
                </span>
            </div>

            <div class="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                ${courseInfo("تاریخ شروع", courseDate(course.start_date))}
                ${courseInfo("ساعت شروع", courseValue("start_time", course.start_time))}
                ${courseInfo("ظرفیت", courseValue("capacity", course.capacity))}
                ${courseInfo(
                    "هزینه",
                    price === 0
                        ? "رایگان"
                        : `${price.toLocaleString("fa-IR")} تومان`
                )}
            </div>

            ${course.description ? `
                <p class="mt-3 line-clamp-2 text-xs leading-6 text-slate-500"
                    title="${courseEscape(course.description)}">
                    ${courseEscape(course.description)}
                </p>
            ` : ""}

            <div class="mt-auto flex flex-wrap gap-2 border-t border-slate-100 pt-4"
                style="margin-top:16px">

                ${course.status !== "approved" ? `
                    <button type="button"
                        data-course-action="approve"
                        data-id="${Number(course.id)}"
                        class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100">
                        تأیید
                    </button>
                ` : ""}

                ${course.status !== "rejected" ? `
                    <button type="button"
                        data-course-action="reject"
                        data-id="${Number(course.id)}"
                        class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-700 hover:bg-amber-100">
                        رد
                    </button>
                ` : ""}

                <button type="button"
                    data-course-action="delete"
                    data-id="${Number(course.id)}"
                    class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-600 hover:bg-red-100">
                    حذف
                </button>
            </div>

        </article>
    `;
}

function renderCourseEditCard(request) {
    const course = adminCourses.find(
        item => Number(item.id) === Number(request.program)
    );

    const status = courseStatusMap[request.status] || courseStatusMap.pending;
    const changes = request.changes || {};
    const entries = Object.entries(changes);

    return `
        <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:shadow-sm">

            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-blue1">
                    درخواست ویرایش دوره
                </span>

                ${courseBadge(request.status)}
            </div>

            <h3 class="mt-3 line-clamp-2 text-sm font-bold leading-7 text-slate-900">
                ${courseEscape(request.program_title || course?.title || "دوره")}
            </h3>

            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                <span>
                    برگزارکننده:
                    ${courseEscape(request.organizer_username || "—")}
                </span>

                <span>
                    ${courseDate(request.created_at)}
                </span>
            </div>

            <div class="mt-4 flex flex-col gap-3">

                <div class="flex items-center justify-between">
                    <p class="text-xs font-bold text-slate-700">
                        تغییرات درخواستی
                    </p>

                    <span class="text-[11px] text-slate-400">
                        ${entries.length.toLocaleString("fa-IR")} فیلد
                    </span>
                </div>

                <div class="flex flex-col gap-2">
                    ${entries.length ? entries.map(([field, value]) => {
                        const oldValue = course
                            ? courseValue(field, course[field])
                            : "—";

                        const newValue = courseValue(field, value);

                        return `
                            <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">

                                <p class="mb-2 text-[11px] font-bold text-slate-700">
                                    ${courseEscape(courseFieldNames[field] || field)}
                                </p>

                                <div class="grid grid-cols-2 gap-2">

                                    <div class="min-w-0 rounded-lg bg-white p-2.5">
                                        <p class="text-[10px] text-slate-400">
                                            مقدار فعلی
                                        </p>

                                        <p class="mt-1 break-words text-[11px] leading-6 text-slate-600">
                                            ${courseEscape(oldValue)}
                                        </p>
                                    </div>

                                    <div class="min-w-0 rounded-lg bg-blue1/5 p-2.5">
                                        <p class="text-[10px] text-blue1">
                                            مقدار پیشنهادی
                                        </p>

                                        <p class="mt-1 break-words text-[11px] font-semibold leading-6 text-slate-800">
                                            ${courseEscape(newValue)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join("") : `
                        <p class="text-xs text-slate-500">
                            تغییری ثبت نشده است.
                        </p>
                    `}
                </div>
            </div>

            ${request.status === "rejected" && request.rejection_reason ? `
                <div class="mt-3 rounded-xl border border-red-100 bg-red-50 p-3">
                    <p class="text-[11px] font-semibold text-red-700">
                        دلیل رد
                    </p>

                    <p class="mt-1 break-words text-xs leading-6 text-red-600">
                        ${courseEscape(request.rejection_reason)}
                    </p>
                </div>
            ` : ""}

            ${request.status === "pending" ? `
                <div class="mt-4 flex gap-2 border-t border-slate-100 pt-4">

                    <button type="button"
                        data-course-action="approve-edit"
                        data-id="${Number(request.id)}"
                        class="flex-1 rounded-lg bg-emerald-600 px-3 py-2.5 text-[11px] font-semibold text-white hover:bg-emerald-700">
                        تأیید تغییرات
                    </button>

                    <button type="button"
                        data-course-action="reject-edit"
                        data-id="${Number(request.id)}"
                        class="flex-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[11px] font-semibold text-red-600 hover:bg-red-100">
                        رد درخواست
                    </button>
                </div>
            ` : ""}

        </article>
    `;
}

function updateCourseStats() {
    const pendingEdits = adminCourseEdits.filter(
        item => item.status === "pending"
    ).length;

    const values = {
        "course-stat-total": adminCourses.length,
        "course-stat-pending": adminCourses.filter(
            item => item.status === "pending"
        ).length,
        "course-stat-edits": pendingEdits,
        "course-edit-count": pendingEdits
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value.toLocaleString("fa-IR");
        }
    });
}

function renderCourseContent() {
    const container = document.getElementById("courses-content");
    if (!container) return;

    const isEdits = activeCourseTab === "edits";
    const items = isEdits ? adminCourseEdits : adminCourses;

    if (!items.length) {
        container.innerHTML = `
            <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
                <p class="text-sm font-semibold text-slate-700">
                    ${isEdits
                        ? "درخواست ویرایشی وجود ندارد."
                        : "دوره‌ای برای نمایش وجود ندارد."}
                </p>

                <p class="mt-2 text-xs text-slate-500">
                    ${isEdits
                        ? "درخواست‌های برگزارکنندگان در این قسمت نمایش داده می‌شوند."
                        : "دوره‌های ثبت‌شده در این قسمت نمایش داده می‌شوند."}
                </p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="grid grid-cols-1 gap-4 xl:grid-cols-2">
            ${items.map(item => (
                isEdits
                    ? renderCourseEditCard(item)
                    : renderCourseCard(item)
            )).join("")}
        </div>
    `;
}

function setCourseTab(tab) {
    activeCourseTab = tab;

    document.querySelectorAll("[data-course-tab]").forEach(button => {
        const active = button.dataset.courseTab === tab;

        button.classList.toggle("bg-white", active);
        button.classList.toggle("text-blue1", active);
        button.classList.toggle("shadow-sm", active);
        button.classList.toggle("text-slate-500", !active);
    });

    renderCourseContent();
}

async function loadAdminCourses() {
    const container = document.getElementById("courses-content");

    container.innerHTML = `
        <div class="py-12 text-center text-xs text-slate-500">
            در حال دریافت اطلاعات...
        </div>
    `;

    try {
        const [coursesResult, editsResult] = await Promise.allSettled([
            courseFetch(COURSES_API),
            courseFetch(COURSE_EDITS_API)
        ]);

        if (coursesResult.status === "rejected") {
            throw coursesResult.reason;
        }

        adminCourses = courseArray(coursesResult.value)
            .filter(item => item.type === "course");

        if (editsResult.status === "fulfilled") {
            adminCourseEdits = courseArray(editsResult.value)
                .filter(item => {
                    const program = adminCourses.find(
                        course => Number(course.id) === Number(item.program)
                    );

                    return program?.type === "course";
                });

        } else {
            console.error(editsResult.reason);

            adminCourseEdits = [];

            updateCourseStats();

            if (activeCourseTab === "edits") {
                container.innerHTML = `
                    <div class="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
                        <p class="text-xs text-red-700">
                            دریافت درخواست‌های ویرایش ناموفق بود.
                        </p>

                        <button type="button" data-course-action="retry"
                            class="mt-3 rounded-lg bg-white px-4 py-2 text-xs text-red-700">
                            تلاش مجدد
                        </button>
                    </div>
                `;
                return;
            }
        }

        updateCourseStats();
        renderCourseContent();

    } catch (error) {
        console.error(error);

        container.innerHTML = `
            <div class="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                <p class="text-xs leading-7 text-red-700">
                    ${courseEscape(error.message)}
                </p>

                <button type="button" data-course-action="retry"
                    class="mt-3 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-red-700">
                    تلاش مجدد
                </button>
            </div>
        `;
    }
}

function closeCourseModal() {
    if (courseBusy) return;

    document.getElementById("course-decision-modal")
        ?.classList.add("hidden");

    courseModalState = null;

    const reason = document.getElementById("course-rejection-reason");
    const error = document.getElementById("course-modal-error");

    if (reason) reason.value = "";
    if (error) error.classList.add("hidden");
}

function openCourseModal(action, id) {
    const isEdit = action.endsWith("-edit");
    const isReject = action.startsWith("reject");

    const item = isEdit
        ? adminCourseEdits.find(
            request => Number(request.id) === Number(id)
        )
        : adminCourses.find(
            course => Number(course.id) === Number(id)
        );

    if (!item) return;

    courseModalState = { action, id };

    const title = document.getElementById("course-modal-title");
    const description = document.getElementById("course-modal-description");
    const reasonBox = document.getElementById("course-reason-box");
    const submit = document.getElementById("course-modal-submit");
    const error = document.getElementById("course-modal-error");

    const itemTitle = isEdit
        ? item.program_title || "دوره"
        : item.title;

    const actionTitle = {
        approve: "تأیید دوره",
        reject: "رد دوره",
        delete: "حذف دوره",
        "approve-edit": "تأیید درخواست ویرایش",
        "reject-edit": "رد درخواست ویرایش"
    }[action];

    title.textContent = actionTitle;

    description.textContent = isEdit
        ? `آیا از ${isReject ? "رد" : "تأیید"} تغییرات پیشنهادی دوره «${itemTitle}» مطمئن هستید؟`
        : `آیا از ${actionTitle} «${itemTitle}» مطمئن هستید؟`;

    reasonBox.classList.toggle("hidden", !isReject);
    reasonBox.classList.toggle("flex", isReject);

    submit.textContent = action === "delete"
        ? "حذف دوره"
        : isReject
            ? "ثبت رد درخواست"
            : "تأیید";

    submit.className = `
        rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50
        ${action === "delete" || isReject ? "bg-red-600" : "bg-blue1"}
    `;

    error.classList.add("hidden");

    document.getElementById("course-rejection-reason").value = "";

    document.getElementById("course-decision-modal")
        .classList.remove("hidden");
}

async function submitCourseDecision(event) {
    event.preventDefault();

    if (!courseModalState || courseBusy) return;

    const { action, id } = courseModalState;
    const reason = document.getElementById("course-rejection-reason")
        .value.trim();

    const error = document.getElementById("course-modal-error");
    const submit = document.getElementById("course-modal-submit");

    if (action === "reject-edit" && !reason) {
        error.textContent = "دلیل رد درخواست ویرایش را وارد کنید.";
        error.classList.remove("hidden");
        return;
    }

    courseBusy = true;
    submit.disabled = true;
    submit.textContent = "در حال انجام...";

    try {
        if (action === "delete") {
            await courseFetch(`${COURSES_API}${id}/`, {
                method: "DELETE"
            });

        } else if (action === "approve" || action === "reject") {
            await courseFetch(`${COURSES_API}${id}/decision/`, {
                method: "PATCH",
                body: JSON.stringify({
                    status: action === "approve"
                        ? "approved"
                        : "rejected"
                })
            });

        } else if (action === "approve-edit" || action === "reject-edit") {
            await courseFetch(`${COURSE_EDITS_API}${id}/decision/`, {
                method: "PATCH",
                body: JSON.stringify({
                    status: action === "approve-edit"
                        ? "approved"
                        : "rejected",
                    ...(action === "reject-edit"
                        ? { rejection_reason: reason }
                        : {})
                })
            });
        }

        courseBusy = false;
        submit.disabled = false;

        closeCourseModal();

        await loadAdminCourses();

    } catch (err) {
        console.error(err);

        error.textContent = err.message || "انجام عملیات ناموفق بود.";
        error.classList.remove("hidden");

    } finally {
        courseBusy = false;
        submit.disabled = false;
    }
}

export async function initCourses() {
    const container = document.getElementById("courses-content");
    const tabs = document.getElementById("course-tabs");
    const modal = document.getElementById("course-decision-modal");
    const form = document.getElementById("course-decision-form");

    if (!container || !tabs || !modal || !form) return;

    adminCourses = [];
    adminCourseEdits = [];
    activeCourseTab = "courses";
    courseBusy = false;
    courseModalState = null;

    if (!localStorage.getItem("adminToken")) {
        container.innerHTML = `
            <div class="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-xs text-red-700">
                دسترسی مدیر پیدا نشد.
            </div>
        `;
        return;
    }

    tabs.onclick = event => {
        const button = event.target.closest("[data-course-tab]");

        if (!button || !tabs.contains(button)) return;

        setCourseTab(button.dataset.courseTab);
    };

    container.onclick = event => {
        const button = event.target.closest("[data-course-action]");

        if (!button || button.disabled || courseBusy) return;

        const action = button.dataset.courseAction;

        if (action === "retry") {
            loadAdminCourses();
            return;
        }

        openCourseModal(action, Number(button.dataset.id));
    };

    document.getElementById("course-refresh").onclick =
        loadAdminCourses;

    document.getElementById("course-modal-close").onclick =
        closeCourseModal;

    document.getElementById("course-modal-cancel").onclick =
        closeCourseModal;

    modal.onclick = event => {
        if (event.target === modal) closeCourseModal();
    };

    form.onsubmit = submitCourseDecision;

    await loadAdminCourses();
}
