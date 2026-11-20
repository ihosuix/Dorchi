
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

import {
    articles,
    blogCategories,
    getArticleUrl,
    getCoverClasses
} from "../data/blogData.js";

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

const page = document.querySelector("#blog-page");

const PAGE_SIZE = 6;

let activeCategory = "همه مقالات";
let searchValue = "";
let visibleCount = PAGE_SIZE;

const icons = {
    arrow: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <path d="m12 19-7-7 7-7"/>
        </svg>
    `,

    search: `
        <svg width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
        </svg>
    `,

    clock: `
        <svg width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        </svg>
    `,

    book: `
        <svg width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
        </svg>
    `
};

function articleCover(article, large = false) {
    return `
        <div
            class="relative flex h-full min-h-[215px]
            flex-col justify-between overflow-hidden
            ${getCoverClasses(article.cover)}
            ${large ? "p-8 sm:p-10" : "p-6"} text-white"
        >

            <div
                class="pointer-events-none absolute -left-20 -top-24
                h-72 w-72 rounded-full border border-white/15"
            ></div>

            <div
                class="pointer-events-none absolute -left-8 -top-12
                h-48 w-48 rounded-full border border-white/15"
            ></div>

            <div
                class="relative z-10 flex items-center justify-between"
            >
                <span
                    class="rounded-lg border border-white/20
                    bg-white/10 px-3 py-2 font-pelak
                    text-xs text-white"
                >
                    ${article.category}
                </span>

                <span class="text-white/80">
                    ${icons.book}
                </span>
            </div>

            <div class="relative z-10 mt-12">

                <p
                    class="font-pelak
                    ${large ? "text-2xl md:text-3xl" : "text-lg"}
                    font-semibold leading-[1.9]"
                >
                    ${article.title}
                </p>

                <div class="mt-5 h-1 w-12 rounded-full bg-[#FFD220]"></div>

            </div>

        </div>
    `;
}

function articleCard(article) {
    return `
        <article
            class="group flex h-full flex-col overflow-hidden
            rounded-[22px] border border-gray-200 bg-white
            transition-colors hover:border-blue1/30"
        >

            <a
                href="${getArticleUrl(article)}"
                class="block h-[225px] overflow-hidden"
                aria-label="مطالعه ${article.title}"
            >
                ${articleCover(article)}
            </a>

            <div class="flex flex-1 flex-col p-6">

                <div
                    class="flex flex-wrap items-center gap-3
                    font-estedad text-xs text-gray-400"
                >
                    <span>${article.date}</span>
                    <span class="h-1 w-1 rounded-full bg-gray-300"></span>
                    <span class="inline-flex items-center gap-1">
                        ${icons.clock}
                        ${article.readTime} مطالعه
                    </span>
                </div>

                <h3
                    class="mt-5 font-pelak text-base font-semibold
                    leading-8 text-gray-900"
                >
                    <a
                        href="${getArticleUrl(article)}"
                        class="transition-colors hover:text-blue1"
                    >
                        ${article.title}
                    </a>
                </h3>

                <p
                    class="mt-3 flex-1 font-estedad text-sm
                    leading-8 text-gray-500"
                >
                    ${article.excerpt}
                </p>

                <div class="mt-7 border-t border-gray-100 pt-5">

                    <a
                        href="${getArticleUrl(article)}"
                        class="inline-flex items-center gap-2
                        font-pelak text-sm font-medium text-blue1"
                    >
                        مطالعه مقاله
                        ${icons.arrow}
                    </a>

                </div>

            </div>

        </article>
    `;
}

function featuredArticle(article) {
    return `
        <article
            class="grid grid-cols-1 overflow-hidden
            rounded-[28px] bg-[#172B67] lg:grid-cols-2"
        >

            <a
                href="${getArticleUrl(article)}"
                class="block min-h-[330px] lg:min-h-[420px]"
            >
                ${articleCover(article, true)}
            </a>

            <div
                class="flex flex-col justify-center
                p-8 text-white md:p-12"
            >

                <div class="mb-6 flex items-center gap-3">

                    <span
                        class="rounded-lg bg-[#FFD220]
                        px-3 py-2 font-pelak text-xs
                        font-medium text-[#172B67]"
                    >
                        مقاله ویژه
                    </span>

                    <span class="font-estedad text-xs text-white/55">
                        ${article.date}
                    </span>

                </div>

                <h2
                    class="font-pelak text-xl font-semibold
                    leading-[1.9] md:text-2xl"
                >
                    ${article.title}
                </h2>

                <p
                    class="mt-5 font-estedad text-sm
                    leading-9 text-white/70"
                >
                    ${article.excerpt}
                </p>

                <div
                    class="mt-8 flex items-center gap-2
                    font-estedad text-xs text-white/60"
                >
                    ${icons.clock}
                    ${article.readTime} مطالعه
                </div>

                <a
                    href="${getArticleUrl(article)}"
                    class="mt-9 inline-flex min-h-12
                    items-center justify-center gap-2
                    self-start rounded-xl bg-white
                    px-6 py-3 font-pelak text-sm
                    font-medium text-[#172B67]
                    transition hover:bg-blue2"
                >
                    مطالعه مقاله
                    ${icons.arrow}
                </a>

            </div>

        </article>
    `;
}

function renderPage() {
    const featured = articles.find(article => article.featured)
        || articles[0];

    page.innerHTML = `

        <!-- Hero -->
        <section class="">

            <div class="site-container px-5 py-16 md:py-20 xl:px-0">

                <div
                    class="grid grid-cols-1 items-end gap-8
                    lg:grid-cols-12"
                >

                    <div class="lg:col-span-8">

                        <p class="mb-4 font-pelak text-sm text-blue1">
                            مجله دورچی
                        </p>

                        <h1
                            class="font-pelak text-3xl font-semibold
                            leading-[1.8] text-gray-900
                            md:text-[42px]"
                        >
                            بلاگ و
                            <span class="text-blue1">مقالات دورچی</span>
                        </h1>

                        <p
                            class="mt-5 max-w-2xl font-estedad
                            text-sm leading-9 text-gray-600"
                        >
                            درباره یادگیری، مهارت‌های فردی،
                            دوره‌ها و رویدادهای آموزشی بیشتر بخون.
                            اینجا مطالبی رو جمع کردیم که
                            به انتخاب بهتر و یادگیری مؤثرتر کمک می‌کنن.
                        </p>

                    </div>

                    <div class="lg:col-span-4">

                        <div
                            class="rounded-2xl border border-blue1/10
                            bg-white p-6"
                        >

                            <div
                                class="mb-4 flex h-11 w-11
                                items-center justify-center
                                rounded-xl bg-blue2 text-blue1"
                            >
                                ${icons.book}
                            </div>

                            <p class="font-pelak text-sm font-semibold">
                                یک قدم جلوتر در یادگیری
                            </p>

                            <p
                                class="mt-3 font-estedad text-xs
                                leading-7 text-gray-500"
                            >
                                راهنماها، تجربه‌ها و نکاتی
                                برای مسیر آموزش.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Featured Article -->
        <section class="py-16 md:py-20">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-7 flex items-center justify-between">

                    <h2
                        class="font-pelak text-xl font-semibold
                        text-gray-900"
                    >
                        پیشنهاد ویژه برای مطالعه
                    </h2>

                    <span class="font-estedad text-xs text-gray-400">
                        منتخب دورچی
                    </span>

                </div>

                ${featuredArticle(featured)}

            </div>

        </section>


        <!-- Articles -->
        <section id="articles" class="bg-[#F7F9FE] py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="mb-9 flex flex-col gap-7
                    lg:flex-row lg:items-end lg:justify-between"
                >

                    <div>

                        <p class="mb-3 font-pelak text-sm text-blue1">
                            تازه‌ترین مطالب
                        </p>

                        <h2
                            class="font-pelak text-2xl font-semibold
                            text-gray-900 md:text-3xl"
                        >
                            همه مقالات
                        </h2>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-8 text-gray-500"
                        >
                            موضوع موردعلاقه‌ات رو پیدا کن و شروع به خوندن کن.
                        </p>

                    </div>

                    <div class="relative w-full lg:max-w-[350px]">

                        <span
                            class="pointer-events-none absolute
                            right-4 top-1/2 -translate-y-1/2
                            text-gray-400"
                        >
                            ${icons.search}
                        </span>

                        <input
                            id="blog-search"
                            type="search"
                            placeholder="جست‌وجو بین مقالات..."
                            autocomplete="off"
                            class="h-13 w-full rounded-xl border
                            border-gray-200 bg-white pr-12 pl-4
                            font-estedad text-sm text-gray-900
                            outline-none transition
                            placeholder:text-gray-400
                            focus:border-blue1"
                        >

                    </div>

                </div>

                <!-- Categories -->
                <div
                    id="blog-categories"
                    class="mb-9 flex flex-wrap gap-3"
                >
                    ${blogCategories.map((category, index) => `
                        <button
                            type="button"
                            data-category="${category}"
                            aria-pressed="${index === 0}"
                            class="blog-category rounded-xl
                            border px-5 py-3 font-pelak text-xs
                            font-medium transition
                            ${index === 0
                                ? "border-blue1 bg-blue1 text-white"
                                : "border-gray-200 bg-white text-gray-600 hover:border-blue1/30"
                            }"
                        >
                            ${category}
                        </button>
                    `).join("")}
                </div>

                <div
                    class="mb-6 flex items-center justify-between
                    border-b border-gray-200 pb-5"
                >

                    <p
                        id="blog-result-count"
                        class="font-estedad text-sm text-gray-500"
                    ></p>

                    <span class="font-estedad text-xs text-gray-400">
                        مجله دورچی
                    </span>

                </div>

                <div
                    id="blog-grid"
                    class="grid grid-cols-1 gap-6
                    md:grid-cols-2 lg:grid-cols-3"
                ></div>

                <div
                    id="blog-empty"
                    class="hidden rounded-2xl border
                    border-gray-200 bg-white px-6 py-16 text-center"
                >

                    <p class="font-pelak text-base font-semibold">
                        مقاله‌ای پیدا نشد
                    </p>

                    <p
                        class="mt-3 font-estedad text-sm
                        leading-8 text-gray-500"
                    >
                        عبارت دیگه‌ای جست‌وجو کن یا دسته‌بندی رو تغییر بده.
                    </p>

                </div>

                <div
                    id="blog-load-more-wrapper"
                    class="mt-11 flex justify-center"
                >

                    <button
                        id="blog-load-more"
                        type="button"
                        class="inline-flex min-h-12 items-center
                        justify-center rounded-xl border
                        border-blue1/20 bg-white px-8 py-3
                        font-pelak text-sm font-medium text-blue1
                        transition hover:bg-blue2"
                    >
                        نمایش مقالات بیشتر
                    </button>

                </div>

            </div>

        </section>


        <!-- CTA -->
        <section class="py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="flex flex-col gap-7 rounded-[28px]
                    bg-blue1 p-8 text-white
                    md:flex-row md:items-center
                    md:justify-between md:p-12"
                >

                    <div class="max-w-2xl">

                        <h2
                            class="font-pelak text-xl font-semibold
                            leading-relaxed md:text-2xl"
                        >
                            از خوندن تا تجربه کردن
                        </h2>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-8 text-white/75"
                        >
                            حالا می‌تونی دوره‌ها و رویدادهای موجود
                            رو بررسی کنی و برای یادگیری قدم بعدی رو برداری.
                        </p>

                    </div>

                    <a
                        href="/src/pages/courses.html"
                        class="inline-flex min-h-12 shrink-0
                        items-center justify-center gap-2
                        self-start rounded-xl bg-white
                        px-7 py-3 font-pelak text-sm
                        text-blue1 transition hover:bg-blue2"
                    >
                        مشاهده دوره‌ها
                        ${icons.arrow}
                    </a>

                </div>

            </div>

        </section>
    `;
}

function getFilteredArticles() {
    return articles.filter(article => {
        const categoryMatches =
            activeCategory === "همه مقالات" ||
            article.category === activeCategory;

        const searchableText = [
            article.title,
            article.excerpt,
            article.category
        ].join(" ").toLocaleLowerCase("fa-IR");

        const searchMatches = searchableText.includes(
            searchValue.toLocaleLowerCase("fa-IR")
        );

        return categoryMatches && searchMatches;
    });
}

function renderArticles() {
    const filtered = getFilteredArticles();
    const visible = filtered.slice(0, visibleCount);

    const grid = document.querySelector("#blog-grid");
    const empty = document.querySelector("#blog-empty");
    const loadMoreWrapper = document.querySelector(
        "#blog-load-more-wrapper"
    );

    document.querySelector("#blog-result-count").textContent =
        `${filtered.length.toLocaleString("fa-IR")} مقاله`;

    grid.innerHTML = visible.map(articleCard).join("");

    empty.classList.toggle("hidden", filtered.length !== 0);

    loadMoreWrapper.classList.toggle(
        "hidden",
        visibleCount >= filtered.length
    );
}

function initBlog() {
    const searchInput = document.querySelector("#blog-search");
    const categoriesContainer = document.querySelector(
        "#blog-categories"
    );

    searchInput.addEventListener("input", event => {
        searchValue = event.target.value.trim();
        visibleCount = PAGE_SIZE;
        renderArticles();
    });

    categoriesContainer.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");

        if (!button) return;

        activeCategory = button.dataset.category;
        visibleCount = PAGE_SIZE;

        document.querySelectorAll(".blog-category").forEach(item => {
            const isActive =
                item.dataset.category === activeCategory;

            item.setAttribute("aria-pressed", String(isActive));

            item.classList.toggle("bg-blue1", isActive);
            item.classList.toggle("border-blue1", isActive);
            item.classList.toggle("text-white", isActive);

            item.classList.toggle("bg-white", !isActive);
            item.classList.toggle("border-gray-200", !isActive);
            item.classList.toggle("text-gray-600", !isActive);
        });

        renderArticles();
    });

    document.querySelector("#blog-load-more")
        .addEventListener("click", () => {
            visibleCount += PAGE_SIZE;
            renderArticles();
        });

    renderArticles();
}

renderPage();
initBlog();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();
