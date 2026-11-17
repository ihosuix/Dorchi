
const API_URL = "http://127.0.0.1:8000/api/programs/admin/programs/";

export function coursesSection() {
    return `
        <section class="flex flex-col gap-y-8">

            <!-- Header -->
            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-2xl font-bold text-gray-800">
                    مدیریت دوره‌ها
                </h2>

                <p class="font-estedad text-sm text-gray-400">
                    مشاهده، بررسی و مدیریت دوره‌های ثبت‌شده در دورچی
                </p>
            </div>

            <!-- Content -->
            <div id="courses-content" class="flex flex-col gap-5">

                <div class="rounded-2xl border border-gray-100 bg-white p-10 text-center">
                    <p class="font-estedad text-sm text-gray-400">
                        در حال دریافت دوره‌ها...
                    </p>
                </div>

            </div>

        </section>
    `;
}

export async function initCourses() {
    const container = document.querySelector("#courses-content");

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

    function renderCourses(courses) {
        if (!courses.length) {
            container.innerHTML = `
                <div class="rounded-2xl border border-gray-100 bg-white px-6 py-14 text-center">

                    <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue1/5 text-blue1">
                        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
                        </svg>
                    </div>

                    <h3 class="font-pelak text-sm font-semibold text-gray-700">
                        دوره‌ای وجود ندارد
                    </h3>

                    <p class="mt-2 font-estedad text-xs text-gray-400">
                        هنوز هیچ دوره‌ای برای نمایش ثبت نشده است.
                    </p>

                </div>
            `;
            return;
        }

        container.innerHTML = courses.map(course => {
            const status = statusInfo[course.status] || {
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
                                    دوره آموزشی
                                </span>

                                <span class="rounded-lg px-3 py-1.5 font-estedad text-xs ${status.style}">
                                    ${status.title}
                                </span>

                            </div>

                            <h3 class="font-pelak text-base font-bold text-gray-800">
                                ${escapeHTML(course.title)}
                            </h3>

                            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-estedad text-xs text-gray-400">

                                <span>
                                    دسته‌بندی:
                                    <span class="text-gray-600">
                                        ${escapeHTML(course.category_name || "—")}
                                    </span>
                                </span>

                                <span>
                                    برگزارکننده:
                                    <span class="text-gray-600">
                                        ${escapeHTML(course.organizer || "—")}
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
                                    تاریخ شروع
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${formatDate(course.start_date)}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    ساعت شروع
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${escapeHTML(course.start_time || "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    ظرفیت
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${escapeHTML(course.capacity ?? "—")}
                                </span>
                            </div>

                            <div class="flex flex-col gap-2 rounded-xl bg-gray-50 p-4">
                                <span class="font-estedad text-xs text-gray-400">
                                    هزینه شرکت
                                </span>

                                <span class="font-pelak text-sm font-semibold text-gray-700">
                                    ${Number(course.price || 0).toLocaleString("fa-IR")}
                                    <span class="text-xs font-normal text-gray-400">تومان</span>
                                </span>
                            </div>

                        </div>

                        ${course.description ? `
                            <div class="mt-4 rounded-xl bg-gray-50 p-4">

                                <span class="mb-2 block font-estedad text-xs text-gray-400">
                                    توضیحات دوره
                                </span>

                                <p class="font-estedad text-sm leading-7 text-gray-600">
                                    ${escapeHTML(course.description)}
                                </p>

                            </div>
                        ` : ""}

                        <!-- Actions -->
                        <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-5">

                            ${course.status !== "approved" ? `
                                <button
                                    type="button"
                                    data-action="approve"
                                    data-id="${course.id}"
                                    class="rounded-xl bg-green-50 px-5 py-2.5 font-estedad text-xs font-medium text-green-700 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50">
                                    تأیید دوره
                                </button>
                            ` : ""}

                            ${course.status !== "rejected" ? `
                                <button
                                    type="button"
                                    data-action="reject"
                                    data-id="${course.id}"
                                    class="rounded-xl bg-amber-50 px-5 py-2.5 font-estedad text-xs font-medium text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50">
                                    رد دوره
                                </button>
                            ` : ""}

                            <button
                                type="button"
                                data-action="delete"
                                data-id="${course.id}"
                                class="rounded-xl bg-red-50 px-5 py-2.5 font-estedad text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50">
                                حذف دوره
                            </button>

                        </div>

                    </div>

                </article>
            `;
        }).join("");
    }

    async function loadCourses() {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("دریافت دوره‌ها با خطا مواجه شد.");
            }

            const result = await response.json();

            const programs = Array.isArray(result)
                ? result
                : result.results || [];

            const courses = programs.filter(
                program => program.type === "course"
            );

            renderCourses(courses);

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="rounded-2xl border border-gray-100 bg-white p-8 text-center">

                    <p class="font-estedad text-sm text-red-500">
                        دریافت اطلاعات دوره‌ها ناموفق بود.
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
            await loadCourses();
            return;
        }

        const id = button.dataset.id;

        const messages = {
            approve: "آیا از تأیید این دوره مطمئن هستید؟",
            reject: "آیا از رد این دوره مطمئن هستید؟",
            delete: "آیا از حذف این دوره مطمئن هستید؟"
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

            await loadCourses();

        } catch (error) {
            console.error(error);
            alert(error.message);
            button.disabled = false;
        }
    };

    await loadCourses();
}
