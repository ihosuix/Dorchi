
const API_URL = "http://127.0.0.1:8000/api/programs/";
const PAGE_SIZE = 6;

let allPrograms = [];
let filteredPrograms = [];
let currentPage = 1;

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getArray(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

function parseDate(date, endOfDay = false) {
    if (!date) return null;

    const value = String(date);
    const parsed = new Date(
        value.length === 10
            ? `${value}T${endOfDay ? "23:59:59" : "00:00:00"}`
            : value
    );

    return Number.isNaN(parsed.getTime()) ? null : parsed;
}



function formatDate(date) {
    const parsed = parseDate(date);

    if (!parsed) return "تعیین نشده";

    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        numberingSystem: "arab",
        weekday: "long",
        day: "numeric",
        month: "long"
    }).format(parsed);
}



function getRemainingTime(date) {
    const endDate = parseDate(date, true);

    if (!endDate) return "ثبت‌نام فعال";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    const days = Math.ceil(
        (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "مهلت تمام شده";
    if (days === 0) return "آخرین مهلت";

    return `زمان باقی مانده ${days.toLocaleString("fa-IR")} روز`;
}


// کارت دوره و رویداد


function renderProgramCard(program) {
    const isCourse = program.type === "course";
    const type = isCourse ? "دوره آموزشی" : "رویداد";
    const remainingTime = getRemainingTime(program.registration_end);
    const isExpired = remainingTime === "مهلت تمام شده";

    return `
        <article class="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#e9edf3] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd8e8] hover:shadow-[0_18px_45px_rgba(23,74,126,0.09)]">

            <!-- Top Accent -->
            <div class="absolute right-0 top-0 h-[3px] w-full bg-gradient-to-l from-blue1 via-blue1/40 to-transparent"></div>

            <!-- Card Header -->
            <div class="flex items-center justify-between px-6 pt-6 md:px-7">

                <span class="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-2 font-estedad text-[11px] font-medium text-gray-500">
                    <span class="h-1.5 w-1.5 rounded-full ${isCourse ? "bg-blue1" : "bg-[#d7a928]"}"></span>
                    ${escapeHTML(type)}
                </span>

                <span class="font-estedad text-[11px] font-medium ${isExpired ? "text-red-500" : "text-gray-400"}">
                    ${escapeHTML(remainingTime)}
                </span>

            </div>

            <!-- Main Information -->
            <div class="px-6 pb-5 pt-6 md:px-7">

                <h2 class="line-clamp-2 min-h-[64px] font-pelak text-lg font-bold leading-9 text-[#202b3c] transition-colors duration-300 group-hover:text-blue1 md:text-xl">
                    ${escapeHTML(program.title || "بدون عنوان")}
                </h2>

                <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">

                    <div class="flex items-center gap-2.5">

                        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f4fa] text-blue1">
                            <svg class="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="4" width="18" height="17" rx="2"/>
                                <path d="M16 2v4M8 2v4M3 10h18"/>
                            </svg>
                        </span>

                        <div class="flex flex-col gap-0.5">
                            <span class="font-estedad text-[10px] text-gray-400">تاریخ برگزاری</span>
                            <span class="font-estedad text-xs font-medium text-gray-700">
                                ${escapeHTML(formatDate(program.start_date))}
                            </span>
                        </div>

                    </div>

                    <div class="flex items-center gap-2.5">

                        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff8e7] text-[#b58a22]">
                            <svg class="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="9"/>
                                <path d="M12 7v5l3 2"/>
                            </svg>
                        </span>

                        <div class="flex flex-col gap-0.5">
                            <span class="font-estedad text-[10px] text-gray-400">ساعت شروع</span>
                            <span class="font-estedad text-xs font-medium text-gray-700">
                                ${escapeHTML(program.start_time || "تعیین نشده")}
                            </span>
                        </div>

                    </div>

                </div>

            </div>

            <!-- Footer -->
            <div class="flex items-center justify-between border-t border-[#f0f1f4] bg-[#fafbfd] px-6 py-4 md:px-7">

                <span class="font-estedad text-[11px] text-gray-400">
                    دورچی؛ همراه یادگیری و تجربه
                </span>

                <button
                    type="button"
                    data-program-id="${encodeURIComponent(program.id)}"
                    class="program-details-btn inline-flex h-10 items-center gap-2 rounded-xl bg-blue1 px-5 font-estedad text-xs font-semibold text-white transition-all duration-300 hover:bg-[#10446f] hover:shadow-[0_5px_15px_rgba(23,74,126,0.18)]"
                >
                    جزئیات برنامه

                    <svg class="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>

                </button>

            </div>

        </article>
    `;
}




// نمایش کارت‌ها
function renderPrograms() {
    const list = document.querySelector("#program-list");
    const empty = document.querySelector("#program-empty");
    const loadMore = document.querySelector("#program-load-more");

    if (!list) return;

    const visiblePrograms = filteredPrograms.slice(
        0,
        currentPage * PAGE_SIZE
    );

    list.innerHTML = visiblePrograms.map(renderProgramCard).join("");

    empty?.classList.toggle("hidden", filteredPrograms.length > 0);

    loadMore?.classList.toggle(
        "hidden",
        visiblePrograms.length === 0 ||
        visiblePrograms.length >= filteredPrograms.length
    );
}


// دریافت دسته‌بندی‌ها
async function loadCategories() {
    const select = document.querySelector("#program-category");

    if (!select) return;

    try {
        const response = await fetch(`${API_URL}categories/`);

        if (!response.ok) {
            throw new Error("خطا در دریافت دسته‌بندی‌ها");
        }

        const categories = getArray(await response.json());

        select.innerHTML = `
            <option value="">انتخاب دسته‌بندی</option>

            ${categories.map(category => `
                <option value="${category.id}">
                    ${escapeHTML(category.name)}
                </option>
            `).join("")}
        `;

    } catch (error) {
        console.error(error);
    }
}


// جست‌وجو و فیلتر
function applyFilters() {
    const searchInput = document.querySelector("#program-search");
    const categorySelect = document.querySelector("#program-category");

    const searchValue = searchInput?.value.trim().toLowerCase() || "";
    const categoryValue = categorySelect?.value || "";

    filteredPrograms = allPrograms.filter(program => {
        const title = (program.title || "").toLowerCase();
        const description = (program.description || "").toLowerCase();

        const matchesSearch =
            title.includes(searchValue) ||
            description.includes(searchValue);

        const matchesCategory =
            !categoryValue ||
            String(program.category) === categoryValue;

        return matchesSearch && matchesCategory;
    });

    currentPage = 1;
    renderPrograms();
}


// ساختار کارت‌ها
export function coursesCard() {
    return `
        <div
            id="program-list"
            class="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 xl:gap-x-8"
        ></div>

        <p
            id="program-empty"
            class="hidden rounded-2xl border border-dashed border-gray-200 bg-white py-14 text-center font-estedad text-sm text-gray-500"
        >
            موردی برای نمایش پیدا نشد.
        </p>
    `;
}


// راه‌اندازی صفحه
export async function initCoursesCard() {
    const list = document.querySelector("#program-list");

    if (!list) return;

    await loadCategories();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("خطا در دریافت برنامه‌ها");
        }

        const data = await response.json();

        allPrograms = getArray(data);
        filteredPrograms = [...allPrograms];

        renderPrograms();

    } catch (error) {
        console.error(error);

        list.innerHTML = `
            <p class="col-span-full rounded-2xl border border-red-100 bg-red-50 py-10 text-center font-estedad text-sm text-red-500">
                دریافت دوره‌ها و رویدادها با خطا مواجه شد.
            </p>
        `;
    }

    document.querySelector("#program-search-btn")
        ?.addEventListener("click", applyFilters);

    document.querySelector("#program-search")
        ?.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                applyFilters();
            }
        });

    document.querySelector("#program-load-more")
        ?.addEventListener("click", () => {
            currentPage++;
            renderPrograms();
        });

    list.addEventListener("click", event => {
        const button = event.target.closest(".program-details-btn");

        if (!button) return;

        const programId = button.dataset.programId;

        window.location.href =
            `./program-details.html?id=${programId}`;
    });
}
