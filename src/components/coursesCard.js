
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


// کارت با طراحی اولیه
function renderProgramCard(program) {
    const type = program.type === "course" ? "دوره" : "رویداد";

    return `
        <article class="w-full border border-gray-300 bg-blue2 rounded-[20px] px-8 py-10 min-h-[208px]">

            <div class="flex flex-row justify-between items-center gap-5 h-full">

                <div class="flex flex-col gap-y-3 min-w-0">

                    <div class="flex flex-row flex-wrap justify-start items-center gap-3">

                        <span class="bg-blue1 px-2 py-1 rounded-lg font-pelak font-medium text-xs text-white">
                            ${escapeHTML(getRemainingTime(program.registration_end))}
                        </span>

                        <span class="bg-gray-300 px-2 py-2 rounded-lg font-pelak font-medium text-xs">
                            ${escapeHTML(type)}
                        </span>

                    </div>

                    <h2 class="font-pelak font-bold text-xl md:text-2xl">
                        ${escapeHTML(program.title || "بدون عنوان")}
                    </h2>

                    <div class="flex flex-row flex-wrap gap-x-1">

                        <span class="font-pelak font-medium text-sm text-gray-400">
                            زمان ${escapeHTML(formatDate(program.start_date))}
                        </span>

                        <span class="font-pelak font-medium text-sm text-gray-400">
                            | ساعت ${escapeHTML(program.start_time || "تعیین نشده")}
                        </span>

                    </div>

                </div>

                <div class="shrink-0">

                    <button
                        type="button"
                        data-program-id="${encodeURIComponent(program.id)}"
                        class="program-details-btn bg-blue1 px-7 md:px-11 py-4 md:py-5 font-pelak font-medium text-xs text-white rounded-xl hover:opacity-90 transition"
                    >
                        جزئیات
                    </button>

                </div>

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
            class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4"
        ></div>

        <p
            id="program-empty"
            class="hidden text-center font-pelak text-sm text-gray-500 py-10"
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
            <p class="col-span-full text-center font-pelak text-sm text-red-500 py-10">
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
