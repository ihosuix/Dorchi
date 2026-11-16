
const API_URL = "http://127.0.0.1:8000/api/programs/my-programs/";

export function manageEventsSection() {
    return `
        <section class="flex flex-col gap-6">

            <div class="flex flex-col gap-2">
                <h2 class="font-pelak text-base font-semibold text-gray-800">
                    مدیریت دوره‌ها و رویدادها
                </h2>

                <p class="font-pelak text-sm text-gray-500">
                    برنامه‌های ثبت‌شده خود را مشاهده و پیگیری کنید.
                </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4">

                <div class="flex flex-wrap gap-2" id="program-filters">

                    <button
                        type="button"
                        data-filter="all"
                        class="rounded-lg bg-blue1 px-4 py-2 font-pelak text-xs font-semibold text-white">
                        همه برنامه‌ها
                    </button>

                    <button
                        type="button"
                        data-filter="course"
                        class="rounded-lg border border-gray-200 bg-white px-4 py-2 font-pelak text-xs font-semibold text-gray-600 hover:bg-blue2">
                        دوره‌ها
                    </button>

                    <button
                        type="button"
                        data-filter="event"
                        class="rounded-lg border border-gray-200 bg-white px-4 py-2 font-pelak text-xs font-semibold text-gray-600 hover:bg-blue2">
                        رویدادها
                    </button>

                </div>
            </div>

            <div id="manage-programs-stats"
                class="grid grid-cols-2 gap-3 sm:grid-cols-4">

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">کل برنامه‌ها</p>
                    <p id="stat-total" class="mt-2 font-pelak text-xl font-semibold text-gray-800">—</p>
                </div>

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">در انتظار تأیید</p>
                    <p id="stat-pending" class="mt-2 font-pelak text-xl font-semibold text-yellow-600">—</p>
                </div>

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">تأیید شده</p>
                    <p id="stat-approved" class="mt-2 font-pelak text-xl font-semibold text-green-600">—</p>
                </div>

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">رد شده</p>
                    <p id="stat-rejected" class="mt-2 font-pelak text-xl font-semibold text-red-600">—</p>
                </div>

            </div>

            <div id="manage-programs-list" class="grid grid-cols-1 gap-4 xl:grid-cols-2">

                <div class="col-span-full rounded-xl border border-gray-200 bg-white p-8 text-center font-pelak text-sm text-gray-500">
                    در حال دریافت برنامه‌ها...
                </div>

            </div>

        </section>
    `;
}

export async function initManageEvents() {
    const container = document.querySelector("#manage-programs-list");
    const filters = document.querySelector("#program-filters");

    if (!container || !filters) return;

    const token = localStorage.getItem("token");

    if (!token) {
        container.innerHTML = `
            <div class="col-span-full rounded-xl border border-gray-200 bg-white p-6 text-center font-pelak text-sm text-red-500">
                برای مشاهده برنامه‌ها ابتدا وارد حساب خود شوید.
            </div>
        `;
        return;
    }

    let programs = [];
    let activeFilter = "all";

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
            style: "bg-yellow-50 text-yellow-700",
            dot: "bg-yellow-500"
        },
        approved: {
            title: "تأیید شده",
            style: "bg-green-50 text-green-700",
            dot: "bg-green-500"
        },
        rejected: {
            title: "رد شده",
            style: "bg-red-50 text-red-700",
            dot: "bg-red-500"
        }
    };

    function formatDate(value) {
        if (!value) return "—";

        return new Date(value).toLocaleDateString("fa-IR");
    }

    function updateStats() {
        document.querySelector("#stat-total").textContent =
            programs.length.toLocaleString("fa-IR");

        document.querySelector("#stat-pending").textContent =
            programs.filter(item => item.status === "pending").length.toLocaleString("fa-IR");

        document.querySelector("#stat-approved").textContent =
            programs.filter(item => item.status === "approved").length.toLocaleString("fa-IR");

        document.querySelector("#stat-rejected").textContent =
            programs.filter(item => item.status === "rejected").length.toLocaleString("fa-IR");
    }

    function renderPrograms() {
        const filteredPrograms = programs.filter(program => {
            return activeFilter === "all" || program.type === activeFilter;
        });

        if (!filteredPrograms.length) {
            container.innerHTML = `
                <div class="col-span-full flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-10 text-center">
                    <div class="flex size-12 items-center justify-center rounded-xl bg-blue2 text-blue1">
                        <span class="text-xl">—</span>
                    </div>

                    <p class="font-pelak text-sm font-semibold text-gray-700">
                        برنامه‌ای برای نمایش وجود ندارد.
                    </p>

                    <p class="font-pelak text-xs text-gray-500">
                        برنامه‌های ثبت‌شده شما در این قسمت نمایش داده می‌شوند.
                    </p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredPrograms.map(program => {
            const status = statusInfo[program.status] || {
                title: "نامشخص",
                style: "bg-gray-100 text-gray-600",
                dot: "bg-gray-400"
            };

            const isCourse = program.type === "course";

            return `
                <article class="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">

                    <div class="flex items-start justify-between gap-3 p-4">

                        <div class="flex min-w-0 flex-col gap-2">

                            <div class="flex flex-wrap items-center gap-2">

                                <span class="rounded-md bg-blue2 px-2.5 py-1 font-pelak text-[11px] font-semibold text-blue1">
                                    ${isCourse ? "دوره آموزشی" : "رویداد"}
                                </span>

                                <span class="flex items-center gap-1.5 rounded-md px-2.5 py-1 font-pelak text-[11px] font-medium ${status.style}">
                                    <span class="size-1.5 rounded-full ${status.dot}"></span>
                                    ${status.title}
                                </span>

                            </div>

                            <h3 class="font-pelak text-sm font-semibold leading-7 text-gray-800">
                                ${escapeHTML(program.title)}
                            </h3>

                            <p class="font-pelak text-xs text-gray-500">
                                ${escapeHTML(program.category_name || "بدون دسته‌بندی")}
                            </p>

                        </div>

                    </div>

                    <div class="mx-4 border-t border-gray-100"></div>

                    <div class="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3">

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                تاریخ شروع
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${formatDate(program.start_date)}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                ساعت شروع
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${escapeHTML(program.start_time || "—")}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                ظرفیت
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${Number(program.capacity || 0).toLocaleString("fa-IR")} نفر
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                هزینه ثبت‌نام
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${Number(program.price || 0).toLocaleString("fa-IR")} تومان
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                شیوه برگزاری
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${program.method === "online" ? "آنلاین" : "حضوری"}
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                تاریخ ثبت
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${formatDate(program.created_at)}
                            </span>
                        </div>

                    </div>

                    ${program.status === "pending" ? `
                        <div class="mx-4 mb-4 rounded-lg bg-yellow-50 p-3">
                            <p class="font-pelak text-xs leading-6 text-yellow-800">
                                برنامه شما ثبت شده و پس از بررسی مدیر، وضعیت آن مشخص می‌شود.
                            </p>
                        </div>
                    ` : ""}

                    ${program.status === "approved" ? `
                        <div class="mx-4 mb-4 rounded-lg bg-green-50 p-3">
                            <p class="font-pelak text-xs leading-6 text-green-800">
                                برنامه شما توسط مدیر تأیید شده است.
                            </p>
                        </div>
                    ` : ""}

                    ${program.status === "rejected" ? `
                        <div class="mx-4 mb-4 rounded-lg bg-red-50 p-3">
                            <p class="font-pelak text-xs leading-6 text-red-800">
                                برنامه شما توسط مدیر تأیید نشده است.
                            </p>
                        </div>
                    ` : ""}

                </article>
            `;
        }).join("");
    }

    filters.onclick = (event) => {
        const button = event.target.closest("[data-filter]");

        if (!button) return;

        activeFilter = button.dataset.filter;

        filters.querySelectorAll("[data-filter]").forEach(item => {
            item.classList.remove("bg-blue1", "text-white");
            item.classList.add("border", "border-gray-200", "bg-white", "text-gray-600");
        });

        button.classList.remove("border", "border-gray-200", "bg-white", "text-gray-600");
        button.classList.add("bg-blue1", "text-white");

        renderPrograms();
    };

    async function loadPrograms() {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem("token");
                localStorage.removeItem("isLoggedIn");
                window.location.href = "./auth.html";
                return;
            }

            if (!response.ok) {
                throw new Error("دریافت برنامه‌ها با خطا مواجه شد.");
            }

            const result = await response.json();

            programs = Array.isArray(result) ? result : result.results || [];

            updateStats();
            renderPrograms();

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="col-span-full rounded-xl border border-gray-200 bg-white p-6 text-center font-pelak text-sm text-red-500">
                    دریافت اطلاعات برنامه‌ها ناموفق بود.
                </div>
            `;
        }
    }

    await loadPrograms();
}
