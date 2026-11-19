
const API_URL = "http://127.0.0.1:8000/api/programs/my-registrations/";

export function myCoursesSection() {
    return `
        <section class="flex flex-col gap-6" dir="rtl">

            <!-- Header -->
            <div class="flex flex-col gap-2">
                <h2 class="font-pelak text-base font-semibold text-gray-800">
                    برنامه های من
                </h2>

                <p class="font-pelak text-sm text-gray-500">
                    دوره‌ها و رویدادهایی که در آن‌ها ثبت‌نام یا رزرو کرده‌اید.
                </p>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">
                        کل برنامه‌ها
                    </p>
                    <p id="my-stat-total" class="mt-2 font-pelak text-xl font-semibold text-gray-800">—</p>
                </div>

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">
                        برنامه‌های فعال
                    </p>
                    <p id="my-stat-active" class="mt-2 font-pelak text-xl font-semibold text-green-600">—</p>
                </div>

                <div class="rounded-xl border border-gray-200 bg-white p-4">
                    <p class="font-pelak text-xs text-gray-500">
                        پایان‌یافته
                    </p>
                    <p id="my-stat-finished" class="mt-2 font-pelak text-xl font-semibold text-gray-600">—</p>
                </div>

            </div>

            <!-- Programs Section -->
            <div class="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">

                <div class="flex flex-col gap-4">

                    <div>
                        <h3 class="font-pelak text-sm font-semibold text-gray-800">
                            برنامه‌های ثبت‌نام‌شده
                        </h3>

                        <p class="mt-2 font-pelak text-xs text-gray-500">
                            فهرست دوره‌ها و رویدادهای شما
                        </p>
                    </div>

                    <!-- Filters -->
                    <div id="my-program-filters" class="flex flex-wrap gap-2">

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

                <!-- Loading -->
                <div id="my-programs-loading"
                    class="hidden rounded-xl border border-gray-200 bg-white p-10 text-center">

                    <div class="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue2 border-t-blue1"></div>

                    <p class="mt-4 font-pelak text-xs text-gray-500">
                        در حال دریافت برنامه‌ها...
                    </p>
                </div>

                <!-- Error -->
                <div id="my-programs-error"
                    class="hidden rounded-xl border border-red-100 bg-red-50 p-4 font-pelak text-xs leading-6 text-red-600">
                </div>

                <!-- List -->
                <div id="my-programs-list" class="grid grid-cols-1 gap-4 xl:grid-cols-2">

                    <div class="col-span-full rounded-xl border border-gray-200 bg-white p-8 text-center font-pelak text-sm text-gray-500">
                        برنامه‌های شما در این قسمت نمایش داده می‌شوند.
                    </div>

                </div>

                <!-- Empty -->
                <div id="my-programs-empty"
                    class="hidden flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-10 text-center">

                    <div class="flex size-14 items-center justify-center rounded-xl bg-blue2 text-blue1">
                        <svg class="size-7" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M12 6v12m6-6H6m15 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </div>

                    <p class="font-pelak text-sm font-semibold text-gray-700">
                        هنوز در برنامه‌ای ثبت‌نام نکرده‌اید.
                    </p>

                    <p class="font-pelak text-xs leading-6 text-gray-500">
                        پس از ثبت‌نام در دوره‌ها یا رزرو رویدادها، اطلاعات آن‌ها در این قسمت نمایش داده می‌شود.
                    </p>

                </div>

            </div>

        </section>
    `;
}


// Initialize
export async function initMyCourses() {
    const filters = document.querySelector("#my-program-filters");

    if (!filters) return;

    let registrations = [];
    let activeFilter = "all";

    const container = document.querySelector("#my-programs-list");
    const loading = document.querySelector("#my-programs-loading");
    const empty = document.querySelector("#my-programs-empty");
    const errorBox = document.querySelector("#my-programs-error");

    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    };


    // Date
    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(`${value}T00:00:00`);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("fa-IR");
    }


    // Finished program
    function isFinished(program) {
        const finalDate = program.end_date || program.start_date;

        if (!finalDate) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const endDate = new Date(`${finalDate}T00:00:00`);

        return !Number.isNaN(endDate.getTime()) && endDate < today;
    }


    // Statistics
    function updateStats() {
        const active = registrations.filter(item => {
            return item.status !== "cancelled" && !isFinished(item.program);
        }).length;

        const finished = registrations.filter(item => {
            return item.status !== "cancelled" && isFinished(item.program);
        }).length;

        document.querySelector("#my-stat-total").textContent =
            registrations.length.toLocaleString("fa-IR");

        document.querySelector("#my-stat-active").textContent =
            active.toLocaleString("fa-IR");

        document.querySelector("#my-stat-finished").textContent =
            finished.toLocaleString("fa-IR");
    }


    // Registration status
    function getRegistrationStatus(item) {
        if (item.status === "cancelled") {
            return {
                title: "لغو شده",
                style: "bg-red-50 text-red-700",
                dot: "bg-red-500"
            };
        }

        if (isFinished(item.program)) {
            return {
                title: "پایان‌یافته",
                style: "bg-gray-100 text-gray-600",
                dot: "bg-gray-400"
            };
        }

        return {
            title: item.program.type === "event" ? "رزرو شده" : "ثبت‌نام شده",
            style: "bg-green-50 text-green-700",
            dot: "bg-green-500"
        };
    }


    // Render
    function renderPrograms() {
        const filtered = registrations.filter(item => {
            const program = item.program || {};

            return activeFilter === "all" || program.type === activeFilter;
        });

        container.innerHTML = "";

        if (!filtered.length) {
            empty.classList.remove("hidden");
            empty.classList.add("flex");
            return;
        }

        empty.classList.add("hidden");
        empty.classList.remove("flex");

        container.innerHTML = filtered.map(item => {
            const program = item.program || {};
            const isCourse = program.type === "course";
            const status = getRegistrationStatus(item);

            const imageHTML = program.image
                ? `
                    <img
                        src="${escapeHTML(program.image)}"
                        alt="${escapeHTML(program.title)}"
                        class="h-full w-full object-cover"
                    >
                `
                : `
                    <div class="flex h-full w-full items-center justify-center bg-blue2 text-blue1">
                        <svg class="size-9" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5v-11zM4 16.5A2.5 2.5 0 016.5 14H20"/>
                        </svg>
                    </div>
                `;

            return `
                <article class="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">

                    <div class="flex items-start gap-3 p-4">

                        <div class="size-20 shrink-0 overflow-hidden rounded-lg">
                            ${imageHTML}
                        </div>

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
                                ${escapeHTML(program.title || "بدون عنوان")}
                            </h3>

                            <p class="font-pelak text-xs text-gray-500">
                                ${program.method === "online" ? "آنلاین" : "حضوری"}
                            </p>

                        </div>

                    </div>

                    <div class="mx-4 border-t border-gray-100"></div>

                    <div class="grid grid-cols-2 gap-4 p-4">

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
                                هزینه
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${Number(program.price || 0).toLocaleString("fa-IR")} تومان
                            </span>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <span class="font-pelak text-[11px] text-gray-400">
                                محل برگزاری
                            </span>
                            <span class="font-pelak text-xs font-semibold text-gray-700">
                                ${program.method === "online" ? "آنلاین" : escapeHTML(program.location || "—")}
                            </span>
                        </div>

                    </div>

                </article>
            `;
        }).join("");
    }


    // Filters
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


    // Load registrations
    async function loadRegistrations() {
        const token = localStorage.getItem("token");

        if (!token) {
            showError("برای مشاهده برنامه‌های خود ابتدا وارد حساب کاربری شوید.");
            return;
        }

        loading.classList.remove("hidden");
        container.innerHTML = "";
        empty.classList.add("hidden");
        errorBox.classList.add("hidden");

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
                throw new Error("دریافت برنامه‌های ثبت‌نام‌شده ناموفق بود.");
            }

            const result = await response.json();

            registrations = Array.isArray(result)
                ? result
                : result.results || [];

            updateStats();
            renderPrograms();

        } catch (error) {
            console.error(error);
            showError(error.message || "ارتباط با سرور برقرار نشد.");
        } finally {
            loading.classList.add("hidden");
        }
    }


    function showError(message) {
        errorBox.textContent = message;
        errorBox.classList.remove("hidden");
    }


    await loadRegistrations();
}
