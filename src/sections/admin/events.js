
const EVENTS_API = "http://127.0.0.1:8000/api/programs/admin/programs/";
const EVENT_EDITS_API = "http://127.0.0.1:8000/api/programs/edit-requests/admin/";
const EVENT_CATEGORIES_API = "http://127.0.0.1:8000/api/programs/categories/";

let adminEvents = [];
let adminEventEdits = [];
let adminEventCategories = [];
let activeEventTab = "events";
let eventBusy = false;
let eventModalState = null;
let eventLoadVersion = 0;

const eventStatuses = {
    pending: {
        label: "در انتظار تأیید",
        classes: "border-amber-200 bg-amber-50 text-amber-700"
    },
    approved: {
        label: "تأیید شده",
        classes: "border-emerald-200 bg-emerald-50 text-emerald-700"
    },
    rejected: {
        label: "رد شده",
        classes: "border-red-200 bg-red-50 text-red-700"
    }
};

const eventFieldLabels = {
    title: "عنوان رویداد",
    description: "توضیحات",
    category: "دسته‌بندی",
    start_date: "تاریخ برگزاری",
    start_time: "ساعت شروع",
    end_date: "تاریخ پایان",
    method: "شیوه برگزاری",
    location: "محل برگزاری",
    contact: "اطلاعات تماس",
    capacity: "ظرفیت",
    price: "هزینه شرکت",
    registration_start: "شروع ثبت‌نام",
    registration_end: "پایان ثبت‌نام"
};

function eventEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function eventArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

function eventDate(value) {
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

function eventValue(field, value) {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    if (field === "category") {
        const category = adminEventCategories.find(
            item => Number(item.id) === Number(value)
        );

        return category?.name || String(value);
    }

    if (field === "method") {
        if (value === "online") return "آنلاین";
        if (value === "in_person") return "حضوری";
        return String(value);
    }

    if (field === "price") {
        const price = Number(value);
        return Number.isFinite(price)
            ? price === 0
                ? "رایگان"
                : `${price.toLocaleString("fa-IR")} تومان`
            : String(value);
    }

    if (field === "capacity") {
        const capacity = Number(value);
        return Number.isFinite(capacity)
            ? `${capacity.toLocaleString("fa-IR")} نفر`
            : String(value);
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
        return eventDate(value);
    }

    return String(value);
}

function eventBadge(status) {
    const info = eventStatuses[status] || {
        label: "نامشخص",
        classes: "border-slate-200 bg-slate-100 text-slate-600"
    };

    return `
        <span class="inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${info.classes}">
            ${info.label}
        </span>
    `;
}

function eventInfo(label, value) {
    return `
        <div class="min-w-0">
            <p class="text-[11px] text-slate-400">
                ${label}
            </p>

            <p class="mt-1 truncate text-xs font-semibold text-slate-700"
                title="${eventEscape(value)}">
                ${eventEscape(value)}
            </p>
        </div>
    `;
}

async function eventFetch(url, options = {}) {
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
        let message = data.detail || data.message;

        if (Array.isArray(message)) {
            message = message.join("، ");
        }

        if (!message) {
            message = Object.entries(data)
                .map(([key, value]) => {
                    const text = Array.isArray(value)
                        ? value.join("، ")
                        : typeof value === "string"
                            ? value
                            : JSON.stringify(value);

                    return `${key}: ${text}`;
                })
                .join(" | ");
        }

        throw new Error(
            message || `عملیات ناموفق بود (${response.status}).`
        );
    }

    return data;
}

export function eventsSection() {
    return `
        <section class="flex flex-col gap-5 font-pelak" dir="rtl">

            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>

                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            مدیریت رویدادها
                        </h2>
                    </div>

                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        رویدادهای ثبت‌شده و درخواست‌های ویرایش برگزارکنندگان را بررسی و مدیریت کنید.
                    </p>
                </div>

                <button id="event-refresh" type="button"
                    class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
                    به‌روزرسانی
                </button>
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">
                        کل رویدادها
                    </p>

                    <p id="event-stat-total"
                        class="mt-2 text-2xl font-bold text-slate-900">
                        —
                    </p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">
                        در انتظار تأیید
                    </p>

                    <p id="event-stat-pending"
                        class="mt-2 text-2xl font-bold text-amber-600">
                        —
                    </p>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-4">
                    <p class="text-xs text-slate-500">
                        درخواست ویرایش جدید
                    </p>

                    <p id="event-stat-edits"
                        class="mt-2 text-2xl font-bold text-blue1">
                        —
                    </p>
                </div>

            </div>

            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">

                    <div>
                        <h3 class="text-sm font-bold text-slate-900">
                            فهرست مدیریت رویدادها
                        </h3>

                        <p class="mt-1 text-xs text-slate-500">
                            مدیریت وضعیت و بررسی تغییرات پیشنهادی
                        </p>
                    </div>

                    <div id="event-tabs"
                        class="flex flex-wrap items-center gap-2 rounded-xl bg-slate-100 p-1">

                        <button type="button" data-event-tab="events"
                            class="rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-blue1 shadow-sm">
                            رویدادها
                        </button>

                        <button type="button" data-event-tab="edits"
                            class="flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-slate-500">
                            درخواست‌های ویرایش

                            <span id="event-edit-count"
                                class="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700">
                                ۰
                            </span>
                        </button>

                    </div>
                </div>

                <div id="events-content" class="p-4 md:p-5">
                    <div class="py-12 text-center text-sm text-slate-500">
                        در حال دریافت اطلاعات...
                    </div>
                </div>

            </div>

            <div id="event-decision-modal"
                class="hidden fixed inset-0 z-[1000] overflow-y-auto bg-slate-950/50 p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="event-modal-title">

                <div class="mx-auto my-12 max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

                    <div class="flex items-center justify-between border-b border-slate-100 p-5">
                        <h3 id="event-modal-title"
                            class="text-sm font-bold text-slate-900">
                            بررسی درخواست
                        </h3>

                        <button type="button" id="event-modal-close"
                            class="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-500">
                            بستن
                        </button>
                    </div>

                    <form id="event-decision-form"
                        class="flex flex-col gap-4 p-5">

                        <p id="event-modal-description"
                            class="text-xs leading-7 text-slate-600">
                        </p>

                        <div id="event-reason-box"
                            class="hidden flex-col gap-2">

                            <label for="event-rejection-reason"
                                class="text-xs font-semibold text-slate-700">
                                دلیل رد درخواست
                            </label>

                            <textarea id="event-rejection-reason"
                                rows="4"
                                maxlength="1000"
                                class="w-full resize-none rounded-xl border border-slate-200 p-3 text-xs leading-7 outline-none focus:border-blue1"
                                placeholder="دلیل رد درخواست را وارد کنید..."></textarea>
                        </div>

                        <p id="event-modal-error"
                            class="hidden rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-700"
                            role="alert">
                        </p>

                        <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
                            <button type="button" id="event-modal-cancel"
                                class="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600">
                                انصراف
                            </button>

                            <button type="submit" id="event-modal-submit"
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

function renderEventCard(program) {
    const price = Number(program.price || 0);

    return `
        <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm">

            <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-lg bg-blue1/5 px-2.5 py-1 text-[11px] font-semibold text-blue1">
                    رویداد
                </span>

                ${eventBadge(program.status)}
            </div>

            <h3 class="mt-3 line-clamp-2 text-[14px] font-bold leading-7 text-slate-900">
                ${eventEscape(program.title)}
            </h3>

            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                <span>
                    دسته‌بندی:
                    <strong class="font-semibold text-slate-700">
                        ${eventEscape(program.category_name || "—")}
                    </strong>
                </span>

                <span>
                    برگزارکننده:
                    <strong class="font-semibold text-slate-700">
                        ${eventEscape(program.organizer || "—")}
                    </strong>
                </span>
            </div>

            <div class="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                ${eventInfo(
                    "تاریخ برگزاری",
                    eventDate(program.start_date)
                )}

                ${eventInfo(
                    "ساعت شروع",
                    eventValue("start_time", program.start_time)
                )}

                ${eventInfo(
                    "ظرفیت",
                    eventValue("capacity", program.capacity)
                )}

                ${eventInfo(
                    "هزینه شرکت",
                    price === 0
                        ? "رایگان"
                        : `${price.toLocaleString("fa-IR")} تومان`
                )}
            </div>

            <div class="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                <span>
                    شیوه:
                    <strong class="font-semibold text-slate-700">
                        ${eventEscape(eventValue("method", program.method))}
                    </strong>
                </span>

                <span class="min-w-0 break-words">
                    محل:
                    <strong class="font-semibold text-slate-700">
                        ${eventEscape(program.location || "مشخص نشده")}
                    </strong>
                </span>
            </div>

            ${program.description ? `
                <p class="mt-3 line-clamp-2 text-xs leading-6 text-slate-500"
                    title="${eventEscape(program.description)}">
                    ${eventEscape(program.description)}
                </p>
            ` : ""}

            <div class="mt-auto flex flex-wrap gap-2 border-t border-slate-100 pt-4"
                style="margin-top:16px">

                ${program.status !== "approved" ? `
                    <button type="button"
                        data-event-action="approve"
                        data-id="${Number(program.id)}"
                        class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100">
                        تأیید
                    </button>
                ` : ""}

                ${program.status !== "rejected" ? `
                    <button type="button"
                        data-event-action="reject"
                        data-id="${Number(program.id)}"
                        class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-700 hover:bg-amber-100">
                        رد
                    </button>
                ` : ""}

                <button type="button"
                    data-event-action="delete"
                    data-id="${Number(program.id)}"
                    class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-600 hover:bg-red-100">
                    حذف
                </button>
            </div>

        </article>
    `;
}

function renderEventEditCard(request) {
    const program = adminEvents.find(
        item => Number(item.id) === Number(request.program)
    );

    const changes = request.changes || {};
    const entries = Object.entries(changes);

    return `
        <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm">

            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-blue1">
                    درخواست ویرایش رویداد
                </span>

                ${eventBadge(request.status)}
            </div>

            <h3 class="mt-3 line-clamp-2 text-sm font-bold leading-7 text-slate-900">
                ${eventEscape(
                    request.program_title || program?.title || "رویداد"
                )}
            </h3>

            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                <span>
                    برگزارکننده:
                    ${eventEscape(request.organizer_username || "—")}
                </span>

                <span>
                    ${eventDate(request.created_at)}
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
                        const oldValue = program
                            ? eventValue(field, program[field])
                            : "—";

                        const newValue = eventValue(field, value);

                        return `
                            <div class="rounded-xl border border-slate-100 bg-slate-50 p-3">

                                <p class="mb-2 text-[11px] font-bold text-slate-700">
                                    ${eventEscape(eventFieldLabels[field] || field)}
                                </p>

                                <div class="grid grid-cols-2 gap-2">

                                    <div class="min-w-0 rounded-lg bg-white p-2.5">
                                        <p class="text-[10px] text-slate-400">
                                            مقدار فعلی
                                        </p>

                                        <p class="mt-1 whitespace-pre-line break-words text-[11px] leading-6 text-slate-600">
                                            ${eventEscape(oldValue)}
                                        </p>
                                    </div>

                                    <div class="min-w-0 rounded-lg bg-blue1/5 p-2.5">
                                        <p class="text-[10px] text-blue1">
                                            مقدار پیشنهادی
                                        </p>

                                        <p class="mt-1 whitespace-pre-line break-words text-[11px] font-semibold leading-6 text-slate-800">
                                            ${eventEscape(newValue)}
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
                        ${eventEscape(request.rejection_reason)}
                    </p>
                </div>
            ` : ""}

            ${request.status === "pending" ? `
                <div class="mt-auto flex gap-2 border-t border-slate-100 pt-4"
                    style="margin-top:16px">

                    <button type="button"
                        data-event-action="approve-edit"
                        data-id="${Number(request.id)}"
                        class="flex-1 rounded-lg bg-emerald-600 px-3 py-2.5 text-[11px] font-semibold text-white hover:bg-emerald-700">
                        تأیید تغییرات
                    </button>

                    <button type="button"
                        data-event-action="reject-edit"
                        data-id="${Number(request.id)}"
                        class="flex-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[11px] font-semibold text-red-600 hover:bg-red-100">
                        رد درخواست
                    </button>
                </div>
            ` : ""}

        </article>
    `;
}

function updateEventStats() {
    const pendingEdits = adminEventEdits.filter(
        item => item.status === "pending"
    ).length;

    const values = {
        "event-stat-total": adminEvents.length,
        "event-stat-pending": adminEvents.filter(
            item => item.status === "pending"
        ).length,
        "event-stat-edits": pendingEdits,
        "event-edit-count": pendingEdits
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value.toLocaleString("fa-IR");
        }
    });
}

function renderEventContent() {
    const container = document.getElementById("events-content");

    if (!container) return;

    const isEdits = activeEventTab === "edits";
    const items = isEdits ? adminEventEdits : adminEvents;

    if (!items.length) {
        container.innerHTML = `
            <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
                <p class="text-sm font-semibold text-slate-700">
                    ${isEdits
                        ? "درخواست ویرایشی وجود ندارد."
                        : "رویدادی برای نمایش وجود ندارد."}
                </p>

                <p class="mt-2 text-xs text-slate-500">
                    ${isEdits
                        ? "درخواست‌های ویرایش برگزارکنندگان در این قسمت نمایش داده می‌شوند."
                        : "رویدادهای ثبت‌شده در این قسمت نمایش داده می‌شوند."}
                </p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="grid grid-cols-1 gap-4 xl:grid-cols-2">
            ${items.map(item => (
                isEdits
                    ? renderEventEditCard(item)
                    : renderEventCard(item)
            )).join("")}
        </div>
    `;
}

function setEventTab(tab) {
    if (!["events", "edits"].includes(tab)) return;

    activeEventTab = tab;

    document.querySelectorAll("[data-event-tab]").forEach(button => {
        const active = button.dataset.eventTab === tab;

        button.classList.toggle("bg-white", active);
        button.classList.toggle("text-blue1", active);
        button.classList.toggle("shadow-sm", active);
        button.classList.toggle("text-slate-500", !active);
    });

    renderEventContent();
}

async function loadAdminEvents() {
    const container = document.getElementById("events-content");

    if (!container) return;

    const version = ++eventLoadVersion;

    container.innerHTML = `
        <div class="py-12 text-center text-xs text-slate-500">
            در حال دریافت اطلاعات...
        </div>
    `;

    try {
        const [eventsResult, editsResult, categoriesResult] =
            await Promise.allSettled([
                eventFetch(EVENTS_API),
                eventFetch(EVENT_EDITS_API),
                eventFetch(EVENT_CATEGORIES_API)
            ]);

        if (version !== eventLoadVersion) return;

        if (eventsResult.status === "rejected") {
            throw eventsResult.reason;
        }

        adminEvents = eventArray(eventsResult.value)
            .filter(item => item.type === "event");

        if (categoriesResult.status === "fulfilled") {
            adminEventCategories = eventArray(categoriesResult.value);
        } else {
            adminEventCategories = [];
        }

        if (editsResult.status === "fulfilled") {
            adminEventEdits = eventArray(editsResult.value)
                .filter(item => {
                    const program = adminEvents.find(
                        event => Number(event.id) === Number(item.program)
                    );

                    return program?.type === "event";
                });

        } else {
            adminEventEdits = [];

            console.error(
                "دریافت درخواست‌های ویرایش رویداد:",
                editsResult.reason
            );

            updateEventStats();

            if (activeEventTab === "edits") {
                container.innerHTML = `
                    <div class="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
                        <p class="text-xs leading-7 text-red-700">
                            دریافت درخواست‌های ویرایش ناموفق بود.
                        </p>

                        <button type="button"
                            data-event-action="retry"
                            class="mt-3 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-red-700">
                            تلاش مجدد
                        </button>
                    </div>
                `;
                return;
            }
        }

        updateEventStats();
        renderEventContent();

    } catch (error) {
        if (version !== eventLoadVersion) return;

        console.error(error);

        container.innerHTML = `
            <div class="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                <p class="text-xs leading-7 text-red-700">
                    ${eventEscape(error.message)}
                </p>

                <button type="button"
                    data-event-action="retry"
                    class="mt-3 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-red-700">
                    تلاش مجدد
                </button>
            </div>
        `;
    }
}

function closeEventModal() {
    if (eventBusy) return;

    document.getElementById("event-decision-modal")
        ?.classList.add("hidden");

    eventModalState = null;

    const reason = document.getElementById("event-rejection-reason");
    const error = document.getElementById("event-modal-error");

    if (reason) reason.value = "";
    if (error) error.classList.add("hidden");
}

function openEventModal(action, id) {
    if (eventBusy) return;

    const isEdit = action.endsWith("-edit");
    const isReject = action.startsWith("reject");

    const item = isEdit
        ? adminEventEdits.find(
            request => Number(request.id) === Number(id)
        )
        : adminEvents.find(
            event => Number(event.id) === Number(id)
        );

    if (!item) return;

    eventModalState = { action, id };

    const title = document.getElementById("event-modal-title");
    const description = document.getElementById("event-modal-description");
    const reasonBox = document.getElementById("event-reason-box");
    const submit = document.getElementById("event-modal-submit");
    const error = document.getElementById("event-modal-error");

    const itemTitle = isEdit
        ? item.program_title || "رویداد"
        : item.title;

    const actionTitle = {
        approve: "تأیید رویداد",
        reject: "رد رویداد",
        delete: "حذف رویداد",
        "approve-edit": "تأیید درخواست ویرایش",
        "reject-edit": "رد درخواست ویرایش"
    }[action];

    if (!actionTitle) return;

    title.textContent = actionTitle;

    description.textContent = isEdit
        ? `آیا از ${isReject ? "رد" : "تأیید"} تغییرات پیشنهادی رویداد «${itemTitle}» مطمئن هستید؟`
        : `آیا از ${actionTitle} «${itemTitle}» مطمئن هستید؟`;

    reasonBox.classList.toggle("hidden", !isReject);
    reasonBox.classList.toggle("flex", isReject);

    submit.textContent = action === "delete"
        ? "حذف رویداد"
        : isReject
            ? "ثبت رد درخواست"
            : "تأیید";

    submit.className = `
        rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50
        ${action === "delete" || isReject
            ? "bg-red-600"
            : "bg-blue1"}
    `;

    error.classList.add("hidden");

    document.getElementById("event-rejection-reason").value = "";

    document.getElementById("event-decision-modal")
        .classList.remove("hidden");
}

async function submitEventDecision(event) {
    event.preventDefault();

    if (!eventModalState || eventBusy) return;

    const { action, id } = eventModalState;

    const reason = document.getElementById("event-rejection-reason")
        .value.trim();

    const error = document.getElementById("event-modal-error");
    const submit = document.getElementById("event-modal-submit");

    if (action === "reject-edit" && !reason) {
        error.textContent = "دلیل رد درخواست ویرایش را وارد کنید.";
        error.classList.remove("hidden");
        return;
    }

    eventBusy = true;
    submit.disabled = true;
    submit.textContent = "در حال انجام...";

    try {
        if (action === "delete") {
            await eventFetch(`${EVENTS_API}${id}/`, {
                method: "DELETE"
            });

        } else if (action === "approve" || action === "reject") {
            await eventFetch(`${EVENTS_API}${id}/decision/`, {
                method: "PATCH",
                body: JSON.stringify({
                    status: action === "approve"
                        ? "approved"
                        : "rejected"
                })
            });

        } else if (action === "approve-edit" || action === "reject-edit") {
            await eventFetch(`${EVENT_EDITS_API}${id}/decision/`, {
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

        eventBusy = false;
        submit.disabled = false;

        closeEventModal();

        await loadAdminEvents();

    } catch (errorValue) {
        console.error(errorValue);

        error.textContent =
            errorValue.message || "انجام عملیات ناموفق بود.";

        error.classList.remove("hidden");

    } finally {
        eventBusy = false;
        submit.disabled = false;
    }
}

export async function initEvents() {
    const container = document.getElementById("events-content");
    const tabs = document.getElementById("event-tabs");
    const modal = document.getElementById("event-decision-modal");
    const form = document.getElementById("event-decision-form");

    if (!container || !tabs || !modal || !form) return;

    eventLoadVersion++;

    adminEvents = [];
    adminEventEdits = [];
    adminEventCategories = [];
    activeEventTab = "events";
    eventBusy = false;
    eventModalState = null;

    if (!localStorage.getItem("adminToken")) {
        container.innerHTML = `
            <div class="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-xs text-red-700">
                دسترسی مدیر پیدا نشد.
            </div>
        `;
        return;
    }

    tabs.onclick = event => {
        const button = event.target.closest("[data-event-tab]");

        if (!button || !tabs.contains(button)) return;

        setEventTab(button.dataset.eventTab);
    };

    container.onclick = event => {
        const button = event.target.closest("[data-event-action]");

        if (!button || button.disabled || eventBusy) return;

        const action = button.dataset.eventAction;

        if (action === "retry") {
            loadAdminEvents();
            return;
        }

        openEventModal(action, Number(button.dataset.id));
    };

    document.getElementById("event-refresh").onclick =
        loadAdminEvents;

    document.getElementById("event-modal-close").onclick =
        closeEventModal;

    document.getElementById("event-modal-cancel").onclick =
        closeEventModal;

    modal.onclick = event => {
        if (event.target === modal) {
            closeEventModal();
        }
    };

    form.onsubmit = submitEventDecision;

    await loadAdminEvents();
}
