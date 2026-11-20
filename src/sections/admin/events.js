
const API_URL = "http://127.0.0.1:8000/api/programs/admin/programs/";

export function eventsSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Page Heading -->
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>

                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            مدیریت رویدادها
                        </h2>
                    </div>

                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        رویدادهای ثبت‌شده توسط برگزارکنندگان را مشاهده، بررسی و مدیریت کنید.
                    </p>
                </div>

                <div class="flex items-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="size-2 rounded-full bg-blue1"></span>
                    <span class="font-pelak text-xs font-semibold text-blue1">
                        مدیریت رویدادها
                    </span>
                </div>
            </div>

            <!-- Main Panel -->
            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <!-- Panel Header -->
                <div class="flex items-center gap-3 border-b border-slate-200 bg-slate-50/80 px-6 py-6">

                    <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        <svg class="size-5" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="17" rx="2"/>
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M16 2v4M8 2v4M3 10h18"/>
                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                            فهرست رویدادها
                        </h3>

                        <p class="font-pelak text-xs font-medium text-slate-500">
                            بررسی اطلاعات و وضعیت تأیید رویدادهای ثبت‌شده
                        </p>
                    </div>
                </div>

                <!-- Content -->
                <div id="events-content" class="flex flex-col gap-5 p-5 md:p-6">

                    <div class="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-6 py-12 text-center">
                        <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>

                        <p class="font-pelak text-sm font-medium text-slate-500">
                            در حال دریافت رویدادها...
                        </p>
                    </div>

                </div>

            </div>
        </section>
    `;
}


export async function initEvents() {
    const container = document.querySelector("#events-content");

    if (!container) return;

    const token = localStorage.getItem("adminToken");

    if (!token) {
        container.innerHTML = `
            <div class="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
                <p class="font-pelak text-sm font-medium text-red-600">
                    دسترسی مدیر پیدا نشد.
                </p>
            </div>
        `;
        return;
    }

    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    };

    const statusInfo = {
        pending: {
            title: "در انتظار تأیید",
            style: "border-amber-200 bg-amber-50 text-amber-700",
            dot: "bg-amber-500"
        },
        approved: {
            title: "تأیید شده",
            style: "border-emerald-200 bg-emerald-50 text-emerald-700",
            dot: "bg-emerald-500"
        },
        rejected: {
            title: "رد شده",
            style: "border-red-200 bg-red-50 text-red-600",
            dot: "bg-red-500"
        }
    };

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("fa-IR");
    }

    function renderEvents(events) {
        if (!events.length) {
            container.innerHTML = `
                <div class="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center">

                    <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        <svg class="size-7" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="17" rx="2"/>
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M16 2v4M8 2v4M3 10h18"/>
                        </svg>
                    </div>

                    <h3 class="font-pelak text-sm font-bold text-slate-800">
                        رویدادی وجود ندارد
                    </h3>

                    <p class="font-pelak text-xs font-medium text-slate-500">
                        هنوز هیچ رویدادی برای نمایش ثبت نشده است.
                    </p>

                </div>
            `;
            return;
        }

        container.innerHTML = events.map(event => {
            const status = statusInfo[event.status] || {
                title: "نامشخص",
                style: "border-slate-200 bg-slate-100 text-slate-600",
                dot: "bg-slate-400"
            };

            const price = Number(event.price || 0);

            return `
                <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-sm">

                    <!-- Card Header -->
                    <div class="flex flex-col gap-4 border-b border-slate-100 p-5 md:p-6">

                        <div class="flex flex-wrap items-center gap-2">

                            <span class="inline-flex items-center rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 font-pelak text-[11px] font-semibold text-blue1">
                                رویداد
                            </span>

                            <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-pelak text-[11px] font-semibold ${status.style}">
                                <span class="size-1.5 rounded-full ${status.dot}"></span>
                                ${status.title}
                            </span>

                        </div>

                        <h3 class="break-words font-pelak text-base font-bold leading-8 text-slate-900">
                            ${escapeHTML(event.title)}
                        </h3>

                        <div class="flex flex-wrap items-center gap-x-6 gap-y-3">

                            <div class="flex items-center gap-2">
                                <svg class="size-4 shrink-0 text-slate-400"
                                    fill="none" stroke="currentColor"
                                    stroke-width="1.8" viewBox="0 0 24 24">
                                    <rect x="3" y="3" width="7" height="7" rx="1"/>
                                    <rect x="14" y="3" width="7" height="7" rx="1"/>
                                    <rect x="3" y="14" width="7" height="7" rx="1"/>
                                    <rect x="14" y="14" width="7" height="7" rx="1"/>
                                </svg>

                                <span class="font-pelak text-xs font-medium text-slate-500">
                                    دسته‌بندی:
                                    <span class="font-semibold text-slate-700">
                                        ${escapeHTML(event.category_name || "—")}
                                    </span>
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <svg class="size-4 shrink-0 text-slate-400"
                                    fill="none" stroke="currentColor"
                                    stroke-width="1.8" viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="4"/>
                                    <path stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M4 21a8 8 0 0116 0"/>
                                </svg>

                                <span class="font-pelak text-xs font-medium text-slate-500">
                                    برگزارکننده:
                                    <span class="font-semibold text-slate-700">
                                        ${escapeHTML(event.organizer || "—")}
                                    </span>
                                </span>
                            </div>

                        </div>
                    </div>

                    <!-- Event Information -->
                    <div class="p-5 md:p-6">

                        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">

                            <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                                <span class="font-pelak text-[11px] font-medium text-slate-500">
                                    تاریخ برگزاری
                                </span>

                                <span class="font-pelak text-[13px] font-semibold text-slate-800">
                                    ${formatDate(event.start_date)}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                                <span class="font-pelak text-[11px] font-medium text-slate-500">
                                    ساعت شروع
                                </span>

                                <span class="font-pelak text-[13px] font-semibold text-slate-800">
                                    ${escapeHTML(event.start_time || "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                                <span class="font-pelak text-[11px] font-medium text-slate-500">
                                    ظرفیت
                                </span>

                                <span class="font-pelak text-[13px] font-semibold text-slate-800">
                                    ${escapeHTML(event.capacity ?? "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                                <span class="font-pelak text-[11px] font-medium text-slate-500">
                                    هزینه شرکت
                                </span>

                                <span class="font-pelak text-[13px] font-semibold text-slate-800">
                                    ${price === 0
                                        ? "رایگان"
                                        : `${price.toLocaleString("fa-IR")} تومان`}
                                </span>
                            </div>

                        </div>

                        <!-- Additional Information -->
                        <div class="mt-4 flex flex-col gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">

                            <div class="flex min-w-0 items-start gap-2">
                                <svg class="mt-0.5 size-4 shrink-0 text-slate-400"
                                    fill="none" stroke="currentColor"
                                    stroke-width="1.8" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0116 0z"/>
                                    <circle cx="12" cy="10" r="2.5"/>
                                </svg>

                                <span class="break-words font-pelak text-xs font-medium leading-6 text-slate-500">
                                    محل برگزاری:
                                    <span class="font-semibold text-slate-700">
                                        ${escapeHTML(event.location || "مشخص نشده")}
                                    </span>
                                </span>
                            </div>

                            <div class="flex items-start gap-2">
                                <svg class="mt-0.5 size-4 shrink-0 text-slate-400"
                                    fill="none" stroke="currentColor"
                                    stroke-width="1.8" viewBox="0 0 24 24">
                                    <rect x="3" y="4" width="18" height="16" rx="2"/>
                                    <path stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M3 10h18M8 4v6M16 4v6"/>
                                </svg>

                                <span class="font-pelak text-xs font-medium leading-6 text-slate-500">
                                    شیوه برگزاری:
                                    <span class="font-semibold text-slate-700">
                                        ${
                                            event.method === "online" ? "آنلاین" :
                                            event.method === "in_person" ? "حضوری" :
                                            "مشخص نشده"
                                        }
                                    </span>
                                </span>
                            </div>

                        </div>

                        ${event.description ? `
                            <div class="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4">

                                <span class="mb-2 block font-pelak text-[11px] font-semibold text-slate-500">
                                    توضیحات رویداد
                                </span>

                                <p class="whitespace-pre-line break-words font-pelak text-[13px] font-medium leading-8 text-slate-600">
                                    ${escapeHTML(event.description)}
                                </p>

                            </div>
                        ` : ""}

                        <!-- Actions -->
                        <div class="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">

                            ${event.status !== "approved" ? `
                                <button
                                    type="button"
                                    data-action="approve"
                                    data-id="${event.id}"
                                    class="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 font-pelak text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <svg class="size-4" fill="none"
                                        stroke="currentColor" stroke-width="2"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M5 13l4 4L19 7"/>
                                    </svg>
                                    تأیید رویداد
                                </button>
                            ` : ""}

                            ${event.status !== "rejected" ? `
                                <button
                                    type="button"
                                    data-action="reject"
                                    data-id="${event.id}"
                                    class="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 font-pelak text-xs font-semibold text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <svg class="size-4" fill="none"
                                        stroke="currentColor" stroke-width="1.8"
                                        viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="9"/>
                                        <path stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M9 9l6 6M15 9l-6 6"/>
                                    </svg>
                                    رد رویداد
                                </button>
                            ` : ""}

                            <button
                                type="button"
                                data-action="delete"
                                data-id="${event.id}"
                                class="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-pelak text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <svg class="size-4" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/>
                                </svg>
                                حذف رویداد
                            </button>

                        </div>

                    </div>

                </article>
            `;
        }).join("");
    }

    async function loadEvents() {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("دریافت رویدادها با خطا مواجه شد.");
            }

            const result = await response.json();

            const programs = Array.isArray(result)
                ? result
                : result.results || [];

            const events = programs.filter(
                program => program.type === "event"
            );

            renderEvents(events);

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="flex flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50/50 px-6 py-12 text-center">

                    <div class="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <svg class="size-6" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </div>

                    <p class="font-pelak text-sm font-medium text-red-600">
                        دریافت اطلاعات رویدادها ناموفق بود.
                    </p>

                    <button
                        type="button"
                        data-action="retry"
                        class="rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition hover:opacity-90"
                    >
                        تلاش مجدد
                    </button>

                </div>
            `;
        }
    }

    container.onclick = async (event) => {
        const button = event.target.closest("[data-action]");

        if (!button || button.disabled) return;

        const action = button.dataset.action;

        if (action === "retry") {
            await loadEvents();
            return;
        }

        const id = button.dataset.id;

        const messages = {
            approve: "آیا از تأیید این رویداد مطمئن هستید؟",
            reject: "آیا از رد این رویداد مطمئن هستید؟",
            delete: "آیا از حذف این رویداد مطمئن هستید؟"
        };

        if (!confirm(messages[action])) return;

        button.disabled = true;

        try {
            let response;

            if (action === "approve" || action === "reject") {
                response = await fetch(`${API_URL}${id}/decision/`, {
                    method: "PATCH",
                    headers: {
                        "Authorization": `Token ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: action === "approve" ? "approved" : "rejected"
                    })
                });
            }

            if (action === "delete") {
                response = await fetch(`${API_URL}${id}/`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Token ${token}`
                    }
                });
            }

            if (!response || !response.ok) {
                throw new Error("عملیات انجام نشد.");
            }

            await loadEvents();

        } catch (error) {
            console.error(error);
            alert(error.message);
            button.disabled = false;
        }
    };

    await loadEvents();
}
