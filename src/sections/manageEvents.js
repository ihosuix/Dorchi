
const API_BASE = "http://127.0.0.1:8000/api/programs/";

const PROGRAMS_API = `${API_BASE}my-programs/`;
const EDIT_REQUESTS_API = `${API_BASE}edit-requests/my/`;
const CATEGORIES_API = `${API_BASE}categories/`;

let managePrograms = [];
let manageEditRequests = [];
let manageCategories = [];

let manageActiveFilter = "all";
let manageEditingProgram = null;
let manageSubmitting = false;
let manageRequestsLoaded = false;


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


export function manageEventsSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-1.5 h-6 rounded-full bg-blue1"></span>
                        <h2 class="font-pelak font-bold text-xl text-slate-900">
                            مدیریت دوره‌ها و رویدادها
                        </h2>
                    </div>

                    <p class="font-pelak font-medium text-[13px] text-slate-500 leading-7">
                        برنامه‌های خود را مدیریت کنید و وضعیت تأیید و درخواست‌های ویرایش را پیگیری کنید.
                    </p>
                </div>

                <div class="flex items-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="w-2 h-2 rounded-full bg-blue1"></span>
                    <span class="font-pelak font-semibold text-xs text-blue1">
                        برنامه‌های من
                    </span>
                </div>
            </div>

            <div id="manage-programs-stats"
                class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                ${[
                    ["stat-total", "کل برنامه‌ها", "text-slate-900", "bg-blue1"],
                    ["stat-pending", "در انتظار تأیید", "text-amber-600", "bg-amber-400"],
                    ["stat-approved", "تأیید شده", "text-emerald-600", "bg-emerald-500"],
                    ["stat-rejected", "رد شده", "text-red-600", "bg-red-500"]
                ].map(([id, label, color, indicator]) => `
                    <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div class="flex flex-col gap-3">
                            <p class="font-pelak font-semibold text-xs text-slate-500">
                                ${label}
                            </p>

                            <p id="${id}" class="font-pelak font-bold text-3xl ${color}">
                                —
                            </p>
                        </div>

                        <div class="absolute bottom-0 right-0 h-1 w-full ${indicator}"></div>
                    </div>
                `).join("")}
            </div>

            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div class="flex flex-col justify-between gap-5 border-b border-slate-200 bg-slate-50/80 px-6 py-6 lg:flex-row lg:items-center">
                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            فهرست برنامه‌ها
                        </h3>

                        <p class="font-pelak font-medium text-xs text-slate-500">
                            مشاهده و مدیریت دوره‌ها و رویدادهای ثبت‌شده
                        </p>
                    </div>

                    <div id="program-filters" class="flex flex-wrap items-center gap-2">
                        <button type="button" data-filter="all"
                            class="rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white">
                            همه برنامه‌ها
                        </button>

                        <button type="button" data-filter="course"
                            class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600">
                            دوره‌ها
                        </button>

                        <button type="button" data-filter="event"
                            class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600">
                            رویدادها
                        </button>
                    </div>
                </div>

                <div class="p-5 md:p-6">
                    <div id="manage-programs-list"
                        class="grid grid-cols-1 gap-5 xl:grid-cols-2">

                        <div class="col-span-full rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
                            در حال دریافت برنامه‌ها...
                        </div>
                    </div>
                </div>
            </div>

            <div id="program-edit-modal"
                class="hidden fixed inset-0 z-[1000] overflow-y-auto bg-slate-950/60 p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="program-edit-title">

                <div class="mx-auto my-4 max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">

                    <div class="flex items-center justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
                        <div class="flex flex-col gap-2">
                            <h3 id="program-edit-title"
                                class="font-pelak text-lg font-bold text-slate-900">
                                درخواست ویرایش برنامه
                            </h3>

                            <p class="font-pelak text-xs leading-6 text-slate-500">
                                تغییرات پس از تأیید مدیر منتشر خواهند شد.
                            </p>
                        </div>

                        <button type="button" id="program-edit-close"
                            class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">
                            بستن
                        </button>
                    </div>

                    <form id="program-edit-form" class="flex flex-col gap-6 p-5 sm:p-6">

                        <div id="program-edit-fields"
                            class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        </div>

                        <div id="program-edit-feedback"
                            class="hidden rounded-xl px-4 py-3 text-xs leading-7"
                            role="alert">
                        </div>

                        <div class="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                            <button type="button" id="program-edit-cancel"
                                class="rounded-xl border border-slate-200 px-5 py-3 text-xs font-semibold text-slate-600">
                                انصراف
                            </button>

                            <button type="submit" id="program-edit-submit"
                                class="rounded-xl bg-blue1 px-6 py-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                                ارسال درخواست ویرایش
                            </button>
                        </div>

                    </form>
                </div>
            </div>

        </section>
    `;
}


function manageInfoItem(label, value) {
    return `
        <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            <span class="font-pelak font-medium text-[11px] text-slate-500">
                ${label}
            </span>

            <span class="break-words font-pelak font-semibold text-[13px] text-slate-800">
                ${manageEscape(value)}
            </span>
        </div>
    `;
}


function manageLatestEditRequest(programId) {
    return manageEditRequests
        .filter(item => Number(item.program) === Number(programId))
        .sort((a, b) => (
            new Date(b.created_at).getTime()
            - new Date(a.created_at).getTime()
        ))[0] || null;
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
            element.textContent = value.toLocaleString("fa-IR");
        }
    });
}


function manageRenderPrograms() {
    const container = document.getElementById("manage-programs-list");

    if (!container) return;

    const filtered = managePrograms.filter(program => (
        manageActiveFilter === "all"
        || program.type === manageActiveFilter
    ));

    if (!filtered.length) {
        container.innerHTML = `
            <div class="col-span-full flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                <h3 class="font-pelak text-sm font-bold text-slate-800">
                    برنامه‌ای برای نمایش وجود ندارد.
                </h3>

                <p class="font-pelak text-xs leading-7 text-slate-500">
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

        const canEdit = (
            program.status === "approved"
            && manageRequestsLoaded
            && !hasPendingEdit
        );

        const price = Number(program.price || 0);

        return `
            <article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">

                <div class="p-5 md:p-6">
                    <div class="mb-4 flex flex-wrap items-center gap-2">

                        <span class="rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 text-xs font-semibold text-blue1">
                            ${program.type === "course"
                                ? "دوره آموزشی"
                                : "رویداد"}
                        </span>

                        <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold ${status.style}">
                            <span class="size-2 rounded-full ${status.dot}"></span>
                            ${status.title}
                        </span>
                    </div>

                    <h3 class="break-words font-pelak text-[16px] font-bold leading-8 text-slate-900">
                        ${manageEscape(program.title)}
                    </h3>

                    <p class="mt-3 font-pelak text-xs text-slate-500">
                        ${manageEscape(program.category_name || "بدون دسته‌بندی")}
                    </p>
                </div>

                <div class="mx-5 border-t border-slate-200 md:mx-6"></div>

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
                        price === 0
                            ? "رایگان"
                            : `${manageNumber(price)} تومان`
                    )}

                    ${manageInfoItem(
                        "شیوه برگزاری",
                        program.method === "online"
                            ? "آنلاین"
                            : "حضوری"
                    )}

                    ${manageInfoItem(
                        "تاریخ ثبت",
                        manageDate(program.created_at)
                    )}
                </div>

                <div class="mt-auto flex flex-col gap-3 px-5 pb-5 md:px-6 md:pb-6">

                    <div class="rounded-xl border px-4 py-3.5 ${status.style}">
                        <p class="text-xs font-bold">${status.title}</p>
                        <p class="mt-2 text-xs leading-7">${status.message}</p>
                    </div>

                    ${editStatus ? `
                        <div class="rounded-xl border px-4 py-3.5 ${editStatus.style}">
                            <p class="text-xs font-bold">
                                ${editStatus.title}
                            </p>

                            <p class="mt-2 text-xs leading-7">
                                ${editStatus.message}
                            </p>

                            ${editRequest.status === "rejected"
                                && editRequest.rejection_reason ? `
                                <p class="mt-2 border-t border-current/10 pt-2 text-xs leading-7">
                                    دلیل رد:
                                    ${manageEscape(editRequest.rejection_reason)}
                                </p>
                            ` : ""}
                        </div>
                    ` : ""}

                    ${program.status === "approved" ? `
                        <button
                            type="button"
                            data-edit-program="${Number(program.id)}"
                            ${canEdit ? "" : "disabled"}
                            class="mt-2 w-full rounded-xl border border-blue1 bg-blue1 px-5 py-3 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400">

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


function manageField(
    name,
    label,
    value,
    type = "text",
    options = null,
    wide = false
) {
    const baseClass = `
        w-full rounded-xl border border-slate-200 bg-white
        px-3 py-3 font-pelak text-sm text-slate-800
        outline-none focus:border-blue1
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
                            : ""}>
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
            <span class="font-pelak text-xs font-semibold text-slate-700">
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
        rounded-xl px-4 py-3 font-pelak text-xs leading-7
        ${isError
            ? "bg-red-50 text-red-700"
            : "bg-emerald-50 text-emerald-700"}
    `;
}


function manageCloseModal() {
    if (manageSubmitting) return;

    document.getElementById("program-edit-modal")?.classList.add("hidden");

    const form = document.getElementById("program-edit-form");
    const feedback = document.getElementById("program-edit-feedback");

    form?.reset();
    feedback?.classList.add("hidden");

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
        <p class="sm:col-span-2 text-sm text-slate-500">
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

    if (!changes.title && !String(
        new FormData(form).get("title") || ""
    ).trim()) {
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

        // بلافاصله وضعیت درخواست ثبت‌شده را به‌روز می‌کنیم
        if (result.edit_request) {
            manageEditRequests = manageEditRequests.filter(
                item => Number(item.id) !== Number(result.edit_request.id)
            );

            manageEditRequests.unshift(result.edit_request);
        }

        // دریافت مجدد درخواست‌ها برای هماهنگی با بک‌اند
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

        // پاک‌کردن وضعیت ویرایش
        manageEditingProgram = null;

        // بستن کامل پنجره و فرم
        modal.classList.add("hidden");
        form.reset();
        fields.innerHTML = "";
        feedback.classList.add("hidden");

        // به‌روزرسانی کارت برنامه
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



async function manageLoadPrograms() {
    const container = document.getElementById("manage-programs-list");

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
        console.error(error);

        container.innerHTML = `
            <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <p class="font-pelak text-sm font-bold text-red-700">
                    دریافت اطلاعات برنامه‌ها ناموفق بود.
                </p>

                <p class="mt-2 font-pelak text-xs leading-7 text-red-600">
                    ${manageEscape(error.message)}
                </p>

                <button type="button" id="manage-programs-retry"
                    class="mt-4 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-red-700">
                    تلاش مجدد
                </button>
            </div>
        `;

        document.getElementById("manage-programs-retry")
            ?.addEventListener("click", manageLoadPrograms);
    }
}


export async function initManageEvents() {
    const container = document.getElementById("manage-programs-list");
    const filters = document.getElementById("program-filters");
    const modal = document.getElementById("program-edit-modal");
    const form = document.getElementById("program-edit-form");

    if (!container || !filters || !modal || !form) return;

    managePrograms = [];
    manageEditRequests = [];
    manageCategories = [];
    manageActiveFilter = "all";
    manageEditingProgram = null;
    manageSubmitting = false;
    manageRequestsLoaded = false;

    if (!manageToken()) {
        container.innerHTML = `
            <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <p class="font-pelak text-sm font-semibold text-red-700">
                    برای مشاهده برنامه‌ها ابتدا وارد حساب کاربری شوید.
                </p>
            </div>
        `;
        return;
    }

    filters.onclick = event => {
        const button = event.target.closest("[data-filter]");

        if (!button || !filters.contains(button)) return;

        manageActiveFilter = button.dataset.filter;

        filters.querySelectorAll("[data-filter]").forEach(item => {
            const active = item.dataset.filter === manageActiveFilter;

            item.classList.toggle("bg-blue1", active);
            item.classList.toggle("text-white", active);
            item.classList.toggle("border-blue1", active);

            item.classList.toggle("bg-white", !active);
            item.classList.toggle("text-slate-600", !active);
            item.classList.toggle("border-slate-300", !active);
        });

        manageRenderPrograms();
    };

    container.onclick = event => {
        const button = event.target.closest("[data-edit-program]");

        if (!button || button.disabled) return;

        manageOpenModal(button.dataset.editProgram);
    };

    document.getElementById("program-edit-close").onclick =
        manageCloseModal;

    document.getElementById("program-edit-cancel").onclick =
        manageCloseModal;

    modal.onclick = event => {
        if (event.target === modal) {
            manageCloseModal();
        }
    };

    form.onsubmit = manageSubmitEdit;

    await manageLoadPrograms();
}
