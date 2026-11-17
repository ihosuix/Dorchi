
const API_URL = "http://127.0.0.1:8000/api/programs/admin/programs/";

export function eventsSection() {
    return `
        <section class="flex flex-col gap-y-8">

            <!-- Header -->
            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-2xl font-bold text-gray-800">
                    مدیریت رویدادها
                </h2>

                <p class="font-estedad text-sm text-gray-400">
                    مشاهده، بررسی و مدیریت رویدادهای ثبت‌شده در دورچی
                </p>
            </div>

            <!-- Content -->
            <div id="events-content" class="flex flex-col gap-5">

                <div class="rounded-2xl border border-gray-100 bg-white p-10 text-center">
                    <p class="font-estedad text-sm text-gray-400">
                        در حال دریافت رویدادها...
                    </p>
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
            <div class="rounded-2xl border border-gray-100 bg-white p-8 text-center">
                <p class="font-estedad text-sm text-red-500">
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
            style: "bg-amber-50 text-amber-700"
        },
        approved: {
            title: "تأیید شده",
            style: "bg-green-50 text-green-700"
        },
        rejected: {
            title: "رد شده",
            style: "bg-red-50 text-red-600"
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
                <div class="rounded-2xl border border-gray-100 bg-white px-6 py-14 text-center">
                    <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue1/5 text-blue1">
                        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                            <rect x="3" y="4" width="18" height="17" rx="2"/>
                            <path d="M16 2v4M8 2v4M3 10h18"/>
                        </svg>
                    </div>

                    <h3 class="font-pelak text-sm font-semibold text-gray-700">
                        رویدادی وجود ندارد
                    </h3>

                    <p class="mt-2 font-estedad text-xs text-gray-400">
                        هنوز هیچ رویدادی برای نمایش ثبت نشده است.
                    </p>
                </div>
            `;
            return;
        }

        container.innerHTML = events.map(event => {
            const status = statusInfo[event.status] || {
                title: "نامشخص",
                style: "bg-gray-100 text-gray-600"
            };

            return `
                <article class="overflow-hidden rounded-2xl border border-gray-100 bg-white">

                    <!-- Card Header -->
                    <div class="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-start sm:justify-between">

                        <div class="flex min-w-0 flex-col gap-3">

                            <div class="flex flex-wrap items-center gap-2">
                                <span class="rounded-lg bg-blue1/5 px-3 py-1.5 font-estedad text-xs text-blue1">
                                    رویداد
                                </span>

                                <span class="rounded-lg px-3 py-1.5 font-estedad text-xs ${status.style}">
                                    ${status.title}
                                </span>
                            </div>

                            <h3 class="font-pelak text-base font-bold text-gray-800">
                                ${escapeHTML(event.title)}
                            </h3>

                            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-estedad text-xs text-gray-400">
                                <span>
                                    دسته‌بندی:
                                    <span class="text-gray-600">
                                        ${escapeHTML(event.category_name || "—")}
                                    </span>
                                </span>

                                <span>
                                    برگزارکننده:
                                    <span class="text-gray-600">
                                        ${escapeHTML(event.organizer || "—")}
                                    </span>
                                </span>
                            </div>

                        </div>

                    </div>

                    <!-- Information -->
                    <div class="p-5">

                        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    تاریخ برگزاری
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${formatDate(event.start_date)}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    ساعت شروع
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${escapeHTML(event.start_time || "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    ظرفیت
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${escapeHTML(event.capacity ?? "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    هزینه شرکت
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${Number(event.price || 0).toLocaleString("fa-IR")}
                                    <span class="text-xs font-normal text-gray-400">تومان</span>
                                </span>
                            </div>

                        </div>

                        <!-- Additional Information -->
                        <div class="mt-4 flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">

                            <div class="flex items-center gap-2">
                                <svg class="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
                                    <circle cx="12" cy="10" r="2.5"/>
                                </svg>

                                <span class="font-estedad text-xs text-gray-500">
                                    محل برگزاری:
                                    <span class="text-gray-700">
                                        ${escapeHTML(event.location || "مشخص نشده")}
                                    </span>
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <svg class="h-4 w-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                                    <rect x="3" y="4" width="18" height="16" rx="2"/>
                                    <path d="M3 10h18M8 4v6M16 4v6"/>
                                </svg>

                                <span class="font-estedad text-xs text-gray-500">
                                    شیوه برگزاری:
                                    <span class="text-gray-700">
                                        ${
                                            event.method === "online" ? "آنلاین" :
                                            event.method === "in_person" ? "حضوری" : "مشخص نشده"
                                        }
                                    </span>
                                </span>
                            </div>

                        </div>

                        ${event.description ? `
                            <div class="mt-4 rounded-xl bg-gray-50 p-4">
                                <span class="mb-2 block font-estedad text-xs text-gray-400">
                                    توضیحات رویداد
                                </span>

                                <p class="font-estedad text-sm leading-7 text-gray-600">
                                    ${escapeHTML(event.description)}
                                </p>
                            </div>
                        ` : ""}

                        <!-- Actions -->
                        <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-5">

                            ${event.status !== "approved" ? `
                                <button
                                    type="button"
                                    data-action="approve"
                                    data-id="${event.id}"
                                    class="rounded-xl bg-green-50 px-5 py-2.5 font-estedad text-xs font-medium text-green-700 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50">
                                    تأیید رویداد
                                </button>
                            ` : ""}

                            ${event.status !== "rejected" ? `
                                <button
                                    type="button"
                                    data-action="reject"
                                    data-id="${event.id}"
                                    class="rounded-xl bg-amber-50 px-5 py-2.5 font-estedad text-xs font-medium text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50">
                                    رد رویداد
                                </button>
                            ` : ""}

                            <button
                                type="button"
                                data-action="delete"
                                data-id="${event.id}"
                                class="rounded-xl bg-red-50 px-5 py-2.5 font-estedad text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50">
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

            const events = programs.filter(program => program.type === "event");

            renderEvents(events);

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="rounded-2xl border border-gray-100 bg-white p-8 text-center">
                    <p class="font-estedad text-sm text-red-500">
                        دریافت اطلاعات رویدادها ناموفق بود.
                    </p>

                    <button
                        type="button"
                        data-action="retry"
                        class="mt-4 rounded-xl bg-blue1 px-5 py-2.5 font-estedad text-xs text-white transition hover:opacity-90">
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
