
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
        (end.getTime() - today.getTime()) / 86400000
    );

    if (days < 0) return "مهلت تمام شده";
    if (days === 0) return "آخرین مهلت";

    return `${days.toLocaleString("fa-IR")} روز تا پایان ثبت‌نام`;
}

const icons = {
    arrow: `
        <svg width="17" height="17" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <path d="m12 19-7-7 7-7"/>
        </svg>
    `,

    calendar: `
        <svg width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
        </svg>
    `,

    clock: `
        <svg width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        </svg>
    `,

    book: `
        <svg width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
        </svg>
    `,

    event: `
        <svg width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18M8 15h3"/>
        </svg>
    `
};

function renderProgramCard(program) {
    const isCourse = program.type === "course";
    const type = isCourse ? "دوره آموزشی" : "رویداد";
    const remainingTime = getRemainingTime(program.registration_end);
    const isExpired = remainingTime === "مهلت تمام شده";

    const id = encodeURIComponent(String(program.id));

    return `
        <article
            class="group flex h-full flex-col overflow-hidden
            rounded-[24px] border border-gray-200 bg-white
            transition-all duration-200 hover:border-blue1/30"
        >

            <!-- Top -->
            <div
                class="relative flex min-h-[175px] flex-col
                justify-between overflow-hidden
                ${isCourse ? "bg-[#EFF3FF]" : "bg-[#FFF6E0]"}
                p-6 md:p-7"
            >

                <div
                    class="pointer-events-none absolute -left-16 -top-24
                    h-64 w-64 rounded-full border
                    ${isCourse ? "border-blue1/10" : "border-[#B88420]/15"}"
                ></div>

                <div
                    class="pointer-events-none absolute -left-5 -top-12
                    h-40 w-40 rounded-full border
                    ${isCourse ? "border-blue1/10" : "border-[#B88420]/15"}"
                ></div>

                <div class="relative z-10 flex items-start justify-between gap-4">

                    <span
                        class="inline-flex items-center gap-2 rounded-lg
                        bg-white px-3 py-2 font-pelak text-xs font-medium
                        ${isCourse ? "text-blue1" : "text-[#9B6815]"}"
                    >
                        ${isCourse ? icons.book : icons.event}
                        ${type}
                    </span>

                    <span
                        class="inline-flex items-center rounded-lg
                        px-3 py-2 font-estedad text-[11px]
                        ${isExpired
                            ? "bg-red-50 text-red-600"
                            : "bg-white/80 text-gray-600"
                        }"
                    >
                        ${escapeHTML(remainingTime)}
                    </span>

                </div>

                <div class="relative z-10 mt-9">

                    <span
                        class="font-estedad text-[11px]
                        ${isCourse ? "text-blue1/70" : "text-[#9B6815]/80"}"
                    >
                        ${isCourse ? "مسیر یادگیری" : "تجربه و مشارکت"}
                    </span>

                    <h3
                        class="mt-2 line-clamp-2 font-pelak
                        text-lg font-semibold leading-9
                        text-[#172B67] md:text-xl"
                    >
                        ${escapeHTML(program.title || "بدون عنوان")}
                    </h3>

                </div>

            </div>

            <!-- Information -->
            <div class="flex flex-1 flex-col px-6 py-6 md:px-7">

                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div class="flex items-start gap-3">

                        <span
                            class="flex h-10 w-10 shrink-0
                            items-center justify-center rounded-xl
                            bg-blue2 text-blue1"
                        >
                            ${icons.calendar}
                        </span>

                        <div class="min-w-0">

                            <p class="font-estedad text-[11px] text-gray-400">
                                تاریخ برگزاری
                            </p>

                            <p
                                class="mt-2 font-estedad text-xs
                                font-medium leading-6 text-gray-700"
                            >
                                ${escapeHTML(formatDate(program.start_date))}
                            </p>

                        </div>

                    </div>

                    <div class="flex items-start gap-3">

                        <span
                            class="flex h-10 w-10 shrink-0
                            items-center justify-center rounded-xl
                            bg-[#FFF6E0] text-[#A67518]"
                        >
                            ${icons.clock}
                        </span>

                        <div>

                            <p class="font-estedad text-[11px] text-gray-400">
                                ساعت شروع
                            </p>

                            <p
                                class="mt-2 font-estedad text-xs
                                font-medium leading-6 text-gray-700"
                            >
                                ${escapeHTML(program.start_time || "تعیین نشده")}
                            </p>

                        </div>

                    </div>

                </div>

                <div class="mt-auto pt-7">

                    <div class="mb-5 h-px bg-gray-100"></div>

                    <div class="flex items-center justify-between gap-3">

                        <span class="font-estedad text-xs text-gray-400">
                            اطلاعات برنامه
                        </span>

                        <button
                            type="button"
                            data-program-id="${id}"
                            class="program-details-btn inline-flex
                            min-h-11 items-center justify-center gap-2
                            rounded-xl bg-blue1 px-5 py-3
                            font-pelak text-xs font-medium
                            text-white transition hover:opacity-90"
                        >
                            مشاهده جزئیات
                            ${icons.arrow}
                        </button>

                    </div>

                </div>

            </div>

        </article>
    `;
}

function updateCounts() {
    const totalCount = document.querySelector("#program-total-count");
    const resultCount = document.querySelector("#program-result-count");

    if (totalCount) {
        totalCount.textContent = allPrograms.length.toLocaleString("fa-IR");
    }

    if (resultCount) {
        resultCount.textContent =
            `${filteredPrograms.length.toLocaleString("fa-IR")} برنامه پیدا شد`;
    }
}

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

    empty?.classList.toggle(
        "hidden",
        filteredPrograms.length !== 0
    );

    if (loadMore) {
        const hasMore = visiblePrograms.length < filteredPrograms.length;

        loadMore.classList.toggle("hidden", !hasMore);
        loadMore.classList.toggle("inline-flex", hasMore);
    }

    updateCounts();
}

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
            <option value="">همه دسته‌بندی‌ها</option>
            ${categories.map(category => `
                <option value="${escapeHTML(category.id)}">
                    ${escapeHTML(category.name)}
                </option>
            `).join("")}
        `;

    } catch (error) {
        console.error("Category loading error:", error);
    }
}

function applyFilters() {
    const searchInput = document.querySelector("#program-search");
    const categorySelect = document.querySelector("#program-category");

    const searchValue = searchInput?.value.trim().toLowerCase() || "";
    const categoryValue = categorySelect?.value || "";

    filteredPrograms = allPrograms.filter(program => {
        const title = String(program.title || "").toLowerCase();
        const description = String(program.description || "").toLowerCase();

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

export function coursesCard() {
    return `
        <div
            id="program-list"
            class="grid grid-cols-1 gap-6 md:grid-cols-2"
            aria-live="polite"
        >
            ${Array.from({ length: 4 }, () => `
                <div
                    class="h-[365px] animate-pulse rounded-[24px]
                    border border-gray-100 bg-white p-6"
                >
                    <div class="h-32 rounded-xl bg-gray-100"></div>
                    <div class="mt-7 h-5 w-3/4 rounded bg-gray-100"></div>
                    <div class="mt-5 h-4 w-1/2 rounded bg-gray-100"></div>
                    <div class="mt-12 h-10 w-36 rounded bg-gray-100"></div>
                </div>
            `).join("")}
        </div>

        <div
            id="program-empty"
            class="hidden rounded-[22px] border border-gray-200
            bg-white px-6 py-16 text-center"
        >

            <div
                class="mx-auto mb-5 flex h-14 w-14 items-center
                justify-center rounded-2xl bg-blue2 text-blue1"
            >
                ${icons.book}
            </div>

            <h3 class="font-pelak text-base font-semibold text-gray-900">
                برنامه‌ای پیدا نشد
            </h3>

            <p class="mt-3 font-estedad text-sm leading-8 text-gray-500">
                عبارت جست‌وجو یا دسته‌بندی رو تغییر بده.
            </p>

        </div>
    `;
}

export async function initCoursesCard() {
    const list = document.querySelector("#program-list");

    if (!list) return;

    // رویدادها قبل از دریافت اطلاعات ثبت می‌شوند.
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

    // دریافت دسته‌بندی‌ها و برنامه‌ها
    const categoriesPromise = loadCategories();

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
        console.error("Programs loading error:", error);

        list.innerHTML = `
            <div
                class="col-span-full rounded-[22px]
                border border-red-100 bg-red-50
                px-6 py-12 text-center"
            >
                <h3 class="font-pelak text-base font-semibold text-red-600">
                    دریافت برنامه‌ها انجام نشد
                </h3>

                <p class="mt-3 font-estedad text-sm leading-8 text-red-500">
                    اتصال به سرور رو بررسی کن و صفحه رو دوباره بارگذاری کن.
                </p>
            </div>
        `;

        const resultCount = document.querySelector("#program-result-count");

        if (resultCount) {
            resultCount.textContent = "خطا در دریافت اطلاعات";
        }

        const loadMore = document.querySelector("#program-load-more");
        loadMore?.classList.add("hidden");

    }

    await categoriesPromise;
}
