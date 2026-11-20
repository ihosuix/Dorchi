
const API_URL = "http://127.0.0.1:8000/api/programs/my-programs/";

export function manageEventsSection() {
    return `
    <section class="flex flex-col gap-6 font-pelak" dir="rtl">

        <!-- Page Heading -->
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="w-1.5 h-6 rounded-full bg-blue1"></span>
                    <h2 class="font-pelak font-bold text-xl text-slate-900">
                        مدیریت دوره‌ها و رویدادها
                    </h2>
                </div>
                <p class="font-pelak font-medium text-[13px] text-slate-500 leading-7">
                    برنامه‌های ثبت‌شده خود را مشاهده و وضعیت بررسی آن‌ها را پیگیری کنید.
                </p>
            </div>

            <div class="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue1/5 border border-blue1/15">
                <span class="w-2 h-2 rounded-full bg-blue1"></span>
                <span class="font-pelak font-semibold text-xs text-blue1">
                    برنامه‌های من
                </span>
            </div>
        </div>

        <!-- Statistics -->
        <div id="manage-programs-stats"
            class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            کل برنامه‌ها
                        </p>
                        <p id="stat-total"
                            class="font-pelak font-bold text-3xl text-slate-900">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-blue1"></div>
            </div>

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            در انتظار تأیید
                        </p>
                        <p id="stat-pending"
                            class="font-pelak font-bold text-3xl text-amber-600">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-amber-400"></div>
            </div>

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            تأیید شده
                        </p>
                        <p id="stat-approved"
                            class="font-pelak font-bold text-3xl text-emerald-600">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-emerald-500"></div>
            </div>

            <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex flex-col gap-3">
                        <p class="font-pelak font-semibold text-xs text-slate-500">
                            رد شده
                        </p>
                        <p id="stat-rejected"
                            class="font-pelak font-bold text-3xl text-red-600">
                            —
                        </p>
                    </div>

                    <div class="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </div>
                </div>
                <div class="absolute bottom-0 right-0 h-1 w-full bg-red-500"></div>
            </div>

        </div>

        <!-- Programs Section -->
        <div class="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">

            <!-- Section Header -->
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 px-6 py-6 border-b border-slate-200 bg-slate-50/80">

                <div class="flex items-center gap-3">
                    <div class="flex size-11 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            فهرست برنامه‌ها
                        </h3>
                        <p class="font-pelak font-medium text-xs text-slate-500">
                            مشاهده اطلاعات و وضعیت دوره‌ها و رویدادهای شما
                        </p>
                    </div>
                </div>

                <!-- Filters -->
                <div id="program-filters"
                    class="flex flex-wrap items-center gap-2">

                    <button type="button" data-filter="all"
                        class="rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition-all duration-200">
                        همه برنامه‌ها
                    </button>

                    <button type="button" data-filter="course"
                        class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 hover:border-blue1/40 hover:bg-blue1/5 transition-all duration-200">
                        دوره‌ها
                    </button>

                    <button type="button" data-filter="event"
                        class="rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 hover:border-blue1/40 hover:bg-blue1/5 transition-all duration-200">
                        رویدادها
                    </button>

                </div>
            </div>

            <!-- Programs List -->
            <div class="p-5 md:p-6">
                <div id="manage-programs-list"
                    class="grid grid-cols-1 xl:grid-cols-2 gap-5">

                    <div class="col-span-full rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center font-pelak text-sm text-slate-500">
                        در حال دریافت برنامه‌ها...
                    </div>

                </div>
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
            <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <p class="font-pelak font-semibold text-sm text-red-700">
                    برای مشاهده برنامه‌ها ابتدا وارد حساب خود شوید.
                </p>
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
            style: "bg-amber-50 text-amber-700 border-amber-200",
            dot: "bg-amber-500",
            indicator: "bg-amber-400",
            message: "برنامه شما ثبت شده و در انتظار بررسی و تأیید مدیر است."
        },
        approved: {
            title: "تأیید شده",
            style: "bg-emerald-50 text-emerald-700 border-emerald-200",
            dot: "bg-emerald-500",
            indicator: "bg-emerald-500",
            message: "برنامه شما توسط مدیر تأیید شده است."
        },
        rejected: {
            title: "رد شده",
            style: "bg-red-50 text-red-700 border-red-200",
            dot: "bg-red-500",
            indicator: "bg-red-500",
            message: "برنامه شما توسط مدیر تأیید نشده است."
        }
    };

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("fa-IR");
    }

    function updateStats() {
        document.querySelector("#stat-total").textContent =
            programs.length.toLocaleString("fa-IR");

        document.querySelector("#stat-pending").textContent =
            programs.filter(item => item.status === "pending")
                .length.toLocaleString("fa-IR");

        document.querySelector("#stat-approved").textContent =
            programs.filter(item => item.status === "approved")
                .length.toLocaleString("fa-IR");

        document.querySelector("#stat-rejected").textContent =
            programs.filter(item => item.status === "rejected")
                .length.toLocaleString("fa-IR");
    }

    function renderPrograms() {
        const filteredPrograms = programs.filter(program => {
            return activeFilter === "all" || program.type === activeFilter;
        });

        if (!filteredPrograms.length) {
            container.innerHTML = `
                <div class="col-span-full flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">

                    <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
                        </svg>
                    </div>

                    <h3 class="font-pelak font-bold text-sm text-slate-800">
                        برنامه‌ای برای نمایش وجود ندارد.
                    </h3>

                    <p class="font-pelak font-medium text-xs text-slate-500 leading-7">
                        ${
                            activeFilter === "all"
                                ? "برنامه‌های ثبت‌شده شما در این قسمت نمایش داده می‌شوند."
                                : "در این دسته هنوز برنامه‌ای ثبت نکرده‌اید."
                        }
                    </p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredPrograms.map(program => {
            const status = statusInfo[program.status] || {
                title: "نامشخص",
                style: "bg-slate-100 text-slate-600 border-slate-200",
                dot: "bg-slate-400",
                indicator: "bg-slate-300",
                message: "وضعیت این برنامه مشخص نیست."
            };

            const isCourse = program.type === "course";

            const price = Number(program.price || 0);
            const capacity = Number(program.capacity || 0);

            const infoItem = (label, value) => `
                <div class="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                    <span class="font-pelak font-medium text-[11px] text-slate-500">
                        ${label}
                    </span>
                    <span class="font-pelak font-semibold text-[13px] text-slate-800 break-words">
                        ${value}
                    </span>
                </div>
            `;

            return `
                <article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">

                    <!-- Card Header -->
                    <div class="p-5 md:p-6">

                        <div class="flex flex-wrap items-center gap-2 mb-4">

                            <span class="inline-flex items-center rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 font-pelak font-semibold text-xs text-blue1">
                                ${isCourse ? "دوره آموزشی" : "رویداد"}
                            </span>

                            <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-pelak font-semibold text-xs ${status.style}">
                                <span class="size-2 rounded-full ${status.dot}"></span>
                                ${status.title}
                            </span>

                        </div>

                        <h3 class="font-pelak font-bold text-[16px] leading-8 text-slate-900 break-words">
                            ${escapeHTML(program.title)}
                        </h3>

                        <div class="flex items-center gap-2 mt-3">
                            <svg class="w-4 h-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 7h18M5 7l2-4h10l2 4M5 7v13h14V7"/>
                            </svg>

                            <p class="font-pelak font-medium text-xs text-slate-500">
                                ${escapeHTML(program.category_name || "بدون دسته‌بندی")}
                            </p>
                        </div>

                    </div>

                    <div class="mx-5 md:mx-6 border-t border-slate-200"></div>

                    <!-- Program Details -->
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 p-5 md:p-6">

                        ${infoItem(
                            "تاریخ شروع",
                            formatDate(program.start_date)
                        )}

                        ${infoItem(
                            "ساعت شروع",
                            escapeHTML(program.start_time || "—")
                        )}

                        ${infoItem(
                            "ظرفیت",
                            `${capacity.toLocaleString("fa-IR")} نفر`
                        )}

                        ${infoItem(
                            "هزینه ثبت‌نام",
                            price === 0
                                ? "رایگان"
                                : `${price.toLocaleString("fa-IR")} تومان`
                        )}

                        ${infoItem(
                            "شیوه برگزاری",
                            program.method === "online" ? "آنلاین" : "حضوری"
                        )}

                        ${infoItem(
                            "تاریخ ثبت",
                            formatDate(program.created_at)
                        )}

                    </div>

                    <!-- Status Message -->
                    <div class="px-5 md:px-6 pb-5 md:pb-6 mt-auto">

                        <div class="flex items-stretch gap-3 rounded-xl border px-4 py-3.5 ${status.style}">

                            <span class="w-1 shrink-0 rounded-full ${status.indicator}"></span>

                            <div class="flex flex-col gap-1.5">
                                <p class="font-pelak font-bold text-xs">
                                    ${status.title}
                                </p>

                                <p class="font-pelak font-medium text-xs leading-7">
                                    ${status.message}
                                </p>
                            </div>

                        </div>

                    </div>

                </article>
            `;
        }).join("");
    }

    // فیلتر دوره‌ها و رویدادها
    filters.onclick = (event) => {
        const button = event.target.closest("[data-filter]");

        if (!button || !filters.contains(button)) return;

        activeFilter = button.dataset.filter;

        filters.querySelectorAll("[data-filter]").forEach(item => {
            const isActive = item.dataset.filter === activeFilter;

            item.classList.toggle("bg-blue1", isActive);
            item.classList.toggle("text-white", isActive);
            item.classList.toggle("border-blue1", isActive);

            item.classList.toggle("bg-white", !isActive);
            item.classList.toggle("text-slate-600", !isActive);
            item.classList.toggle("border-slate-300", !isActive);
        });

        renderPrograms();
    };

    // دریافت برنامه‌های برگزارکننده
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

            programs = Array.isArray(result)
                ? result
                : result.results || [];

            updateStats();
            renderPrograms();

        } catch (error) {
            console.error(error);

            container.innerHTML = `
                <div class="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                    <div class="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600 mx-auto mb-4">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </div>

                    <p class="font-pelak font-bold text-sm text-red-700">
                        دریافت اطلاعات برنامه‌ها ناموفق بود.
                    </p>

                    <p class="mt-2 font-pelak font-medium text-xs text-red-600">
                        اتصال به سرور را بررسی کرده و صفحه را دوباره بارگذاری کنید.
                    </p>

                </div>
            `;
        }
    }

    await loadPrograms();
}
