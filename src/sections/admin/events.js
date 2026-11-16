
const API_URL = "http://127.0.0.1:8000/api/programs/admin/programs/";

export function eventsSection() {
    return `
        <section class="flex flex-col gap-6">

            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-base font-semibold">مدیریت رویدادها</h2>
                <p class="font-pelak font-medium text-sm text-gray-500">
                    مشاهده و بررسی رویدادهای ثبت‌شده
                </p>
            </div>

            <div id="events-content" class="flex flex-col gap-4">
                <div class="rounded-xl border border-gray-200 bg-white p-8 text-center font-pelak text-sm text-gray-500">
                    در حال دریافت رویدادها...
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
            <p class="rounded-xl border border-gray-200 bg-white p-6 text-center font-pelak text-sm text-red-500">
                دسترسی مدیر پیدا نشد.
            </p>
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
            style: "bg-yellow-50 text-yellow-700"
        },
        approved: {
            title: "تأیید شده",
            style: "bg-green-50 text-green-700"
        },
        rejected: {
            title: "رد شده",
            style: "bg-red-50 text-red-700"
        }
    };

    function formatDate(value) {
        if (!value) return "—";

        return new Date(value).toLocaleDateString("fa-IR");
    }

    function renderEvents(events) {
        if (!events.length) {
            container.innerHTML = `
                <div class="rounded-xl border border-gray-200 bg-white p-8 text-center font-pelak text-sm text-gray-500">
                    هنوز رویدادی ثبت نشده است.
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
                <article class="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4">

                    <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                        <div class="flex flex-col gap-2">
                            <h3 class="font-pelak text-sm font-semibold text-gray-800">
                                ${escapeHTML(event.title)}
                            </h3>

                            <div class="flex flex-wrap items-center gap-x-3 gap-y-2 font-pelak text-xs text-gray-500">
                                <span>
                                    دسته‌بندی: ${escapeHTML(event.category_name)}
                                </span>

                                <span>
                                    برگزارکننده: ${escapeHTML(event.organizer)}
                                </span>
                            </div>
                        </div>

                        <span class="w-fit shrink-0 rounded-lg px-3 py-1.5 font-pelak text-xs ${status.style}">
                            ${status.title}
                        </span>

                    </div>

                    <div class="grid grid-cols-2 gap-3 rounded-lg bg-blue2 p-3 sm:grid-cols-4">

                        <div class="flex flex-col gap-1">
                            <span class="font-pelak text-xs text-gray-500">تاریخ رویداد</span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${formatDate(event.start_date)}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1">
                            <span class="font-pelak text-xs text-gray-500">ساعت شروع</span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${escapeHTML(event.start_time || "—")}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1">
                            <span class="font-pelak text-xs text-gray-500">ظرفیت</span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${escapeHTML(event.capacity ?? "—")}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1">
                            <span class="font-pelak text-xs text-gray-500">هزینه</span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${Number(event.price || 0).toLocaleString("fa-IR")} تومان
                            </span>
                        </div>

                    </div>

                    <div class="flex flex-col gap-2 font-pelak text-xs text-gray-500 sm:flex-row sm:flex-wrap sm:gap-5">
                        <span>
                            محل برگزاری: ${escapeHTML(event.location || "—")}
                        </span>

                        <span>
                            شیوه برگزاری: ${
                                event.method === "online" ? "آنلاین" :
                                event.method === "in_person" ? "حضوری" : "—"
                            }
                        </span>
                    </div>

                    ${event.description ? `
                        <p class="font-pelak text-xs leading-7 text-gray-500">
                            ${escapeHTML(event.description)}
                        </p>
                    ` : ""}

                    <div class="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3">

                        ${event.status !== "approved" ? `
                            <button
                                type="button"
                                data-action="approve"
                                data-id="${event.id}"
                                class="rounded-lg bg-green-50 px-4 py-2 font-pelak text-xs font-semibold text-green-700 hover:bg-green-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-600">
                                تأیید رویداد
                            </button>
                        ` : ""}

                        ${event.status !== "rejected" ? `
                            <button
                                type="button"
                                data-action="reject"
                                data-id="${event.id}"
                                class="rounded-lg bg-yellow-50 px-4 py-2 font-pelak text-xs font-semibold text-yellow-700 hover:bg-yellow-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-600">
                                رد رویداد
                            </button>
                        ` : ""}

                        <button
                            type="button"
                            data-action="delete"
                            data-id="${event.id}"
                            class="rounded-lg bg-red-50 px-4 py-2 font-pelak text-xs font-semibold text-red-600 hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600">
                            حذف رویداد
                        </button>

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
            const programs = Array.isArray(result) ? result : result.results || [];

            const events = programs.filter(program => program.type === "event");

            renderEvents(events);

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="rounded-xl border border-gray-200 bg-white p-6 text-center font-pelak text-sm text-red-500">
                    دریافت اطلاعات رویدادها ناموفق بود.
                </div>
            `;
        }
    }

    container.onclick = async (event) => {
        const button = event.target.closest("[data-action]");

        if (!button || button.disabled) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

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

            if (!response.ok) {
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
