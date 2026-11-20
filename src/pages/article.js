
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

import {
    articles,
    getArticleBySlug,
    getArticleUrl,
    getCoverClasses
} from "../data/blogData.js";

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

const page = document.querySelector("#article-page");

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const article = getArticleBySlug(slug);

const BLOG_URL = "/src/pages/blog.html";

const icons = {
    arrow: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <path d="m12 19-7-7 7-7"/>
        </svg>
    `,

    clock: `
        <svg width="17" height="17" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        </svg>
    `,

    calendar: `
        <svg width="17" height="17" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
        </svg>
    `,

    user: `
        <svg width="17" height="17" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/>
            <path d="M5 21v-2a7 7 0 0 1 14 0v2"/>
        </svg>
    `,

    link: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/>
            <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>
        </svg>
    `,

    book: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
        </svg>
    `
};

function articleCover(item) {
    return `
        <div
            class="relative flex min-h-[340px] flex-col
            justify-between overflow-hidden rounded-[26px]
            p-8 text-white md:min-h-[440px] md:p-12
            ${getCoverClasses(item.cover)}"
        >

            <div
                class="pointer-events-none absolute -left-32 -top-36
                h-[480px] w-[480px] rounded-full
                border border-white/15"
            ></div>

            <div
                class="pointer-events-none absolute -left-16 -top-20
                h-[330px] w-[330px] rounded-full
                border border-white/15"
            ></div>

            <div class="relative z-10 flex items-center justify-between">

                <span
                    class="rounded-xl border border-white/20
                    bg-white/10 px-4 py-2
                    font-pelak text-xs"
                >
                    ${item.category}
                </span>

                <span class="text-white/80">
                    ${icons.book}
                </span>

            </div>

            <div class="relative z-10 max-w-3xl">

                <p
                    class="font-pelak text-2xl font-semibold
                    leading-[1.9] md:text-4xl"
                >
                    ${item.title}
                </p>

                <div
                    class="mt-8 h-1 w-16 rounded-full
                    bg-[#FFD220]"
                ></div>

            </div>

        </div>
    `;
}

function articleBody(item) {
    return item.content.map((section, index) => `
        <section
            id="section-${index + 1}"
            class="scroll-mt-28
            ${index > 0 ? "mt-12" : ""}"
        >

            <div class="mb-5 flex items-center gap-4">

                <span
                    class="flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl bg-blue2
                    font-pelak text-sm text-blue1"
                >
                    ${(index + 1).toLocaleString("fa-IR", {
                        minimumIntegerDigits: 2,
                        useGrouping: false
                    })}
                </span>

                <h2
                    class="font-pelak text-lg font-semibold
                    leading-9 text-gray-900 md:text-xl"
                >
                    ${section.heading}
                </h2>

            </div>

            <div class="space-y-5">

                ${section.paragraphs.map(paragraph => `
                    <p
                        class="font-estedad text-[15px]
                        leading-[2.5] text-gray-600"
                    >
                        ${paragraph}
                    </p>
                `).join("")}

            </div>

        </section>
    `).join("");
}

function tableOfContents(item) {
    return `
        <div
            class="rounded-[22px] border border-gray-200
            bg-white p-6"
        >

            <div class="mb-5 flex items-center justify-between">

                <h3 class="font-pelak text-sm font-semibold">
                    فهرست مطالب
                </h3>

                <span class="font-pelak text-xs text-gray-400">
                    ${item.content.length.toLocaleString("fa-IR")} بخش
                </span>

            </div>

            <div class="h-px bg-gray-100"></div>

            <nav class="mt-5 flex flex-col gap-2">

                ${item.content.map((section, index) => `
                    <a
                        href="#section-${index + 1}"
                        class="flex items-start gap-3 rounded-lg
                        px-2 py-3 font-estedad text-sm
                        leading-7 text-gray-600
                        transition hover:bg-blue2 hover:text-blue1"
                    >
                        <span class="shrink-0 text-blue1">
                            ${(index + 1).toLocaleString("fa-IR")}
                            .
                        </span>

                        <span>${section.heading}</span>
                    </a>
                `).join("")}

            </nav>

        </div>
    `;
}

function relatedArticleCard(item) {
    return `
        <article
            class="group flex h-full flex-col overflow-hidden
            rounded-[22px] border border-gray-200 bg-white
            transition-colors hover:border-blue1/30"
        >

            <a
                href="${getArticleUrl(item)}"
                class="relative flex min-h-[190px]
                flex-col justify-between overflow-hidden
                p-6 text-white ${getCoverClasses(item.cover)}"
            >

                <span
                    class="self-start rounded-lg
                    bg-white/15 px-3 py-2
                    font-pelak text-xs"
                >
                    ${item.category}
                </span>

                <h3
                    class="mt-10 font-pelak text-lg
                    font-semibold leading-8"
                >
                    ${item.title}
                </h3>

            </a>

            <div class="flex flex-1 flex-col p-6">

                <div
                    class="flex items-center gap-3
                    font-estedad text-xs text-gray-400"
                >
                    <span>${item.date}</span>
                    <span class="h-1 w-1 rounded-full bg-gray-300"></span>
                    <span>${item.readTime}</span>
                </div>

                <p
                    class="mt-4 flex-1 font-estedad text-sm
                    leading-8 text-gray-500"
                >
                    ${item.excerpt}
                </p>

                <a
                    href="${getArticleUrl(item)}"
                    class="mt-6 inline-flex items-center
                    gap-2 font-pelak text-sm text-blue1"
                >
                    مطالعه مقاله
                    ${icons.arrow}
                </a>

            </div>

        </article>
    `;
}

function getRelatedArticles(item) {
    const others = articles.filter(other => other.id !== item.id);

    const sameCategory = others.filter(
        other => other.category === item.category
    );

    const differentCategory = others.filter(
        other => other.category !== item.category
    );

    return [
        ...sameCategory,
        ...differentCategory
    ].slice(0, 3);
}

function renderNotFound() {
    document.title = "مقاله پیدا نشد | دورچی";

    page.innerHTML = `
        <section class="py-28">

            <div class="site-container px-5 text-center xl:px-0">

                <div
                    class="mx-auto mb-7 flex h-16 w-16
                    items-center justify-center rounded-2xl
                    bg-blue2 text-blue1"
                >
                    ${icons.book}
                </div>

                <h1 class="font-pelak text-2xl font-semibold">
                    مقاله موردنظر پیدا نشد
                </h1>

                <p
                    class="mt-5 font-estedad text-sm
                    leading-8 text-gray-500"
                >
                    ممکنه آدرس مقاله اشتباه باشه یا
                    مقاله موردنظر در دسترس نباشه.
                </p>

                <a
                    href="${BLOG_URL}"
                    class="mt-8 inline-flex min-h-12
                    items-center justify-center gap-2
                    rounded-xl bg-blue1 px-7 py-3
                    font-pelak text-sm text-white"
                >
                    بازگشت به بلاگ
                    ${icons.arrow}
                </a>

            </div>

        </section>
    `;
}

function renderArticle() {
    if (!article) {
        renderNotFound();
        return;
    }

    document.title = `${article.title} | دورچی`;

    const metaDescription = document.querySelector(
        'meta[name="description"]'
    );

    if (metaDescription) {
        metaDescription.content = article.excerpt;
    }

    const related = getRelatedArticles(article);

    page.innerHTML = `

        <!-- Article Header -->
        <section class=" py-12 md:py-16">

            <div class="site-container px-5 xl:px-0">

                <!-- Breadcrumb -->
                <nav
                    aria-label="مسیر صفحه"
                    class="mb-9 flex flex-wrap items-center
                    gap-3 font-estedad text-xs text-gray-500"
                >

                    <a
                        href="/index.html"
                        class="transition hover:text-blue1"
                    >
                        صفحه اصلی
                    </a>

                    <span>/</span>

                    <a
                        href="${BLOG_URL}"
                        class="transition hover:text-blue1"
                    >
                        بلاگ
                    </a>

                    <span>/</span>

                    <span class="text-blue1">
                        ${article.category}
                    </span>

                </nav>

                <div class="max-w-4xl">

                    <span
                        class="inline-flex rounded-lg
                        border border-blue1/15 bg-white
                        px-4 py-2 font-pelak
                        text-xs text-blue1"
                    >
                        ${article.category}
                    </span>

                    <h1
                        class="mt-6 font-pelak text-2xl
                        font-semibold leading-[1.9]
                        text-gray-900 md:text-[38px]"
                    >
                        ${article.title}
                    </h1>

                    <p
                        class="mt-5 max-w-3xl font-estedad
                        text-sm leading-9 text-gray-600"
                    >
                        ${article.excerpt}
                    </p>

                    <div
                        class="mt-8 flex flex-wrap items-center
                        gap-x-7 gap-y-4 border-t
                        border-blue1/10 pt-6"
                    >

                        <span
                            class="inline-flex items-center gap-2
                            font-estedad text-xs text-gray-500"
                        >
                            ${icons.user}
                            ${article.author}
                        </span>

                        <span
                            class="inline-flex items-center gap-2
                            font-estedad text-xs text-gray-500"
                        >
                            ${icons.calendar}
                            ${article.date}
                        </span>

                        <span
                            class="inline-flex items-center gap-2
                            font-estedad text-xs text-gray-500"
                        >
                            ${icons.clock}
                            ${article.readTime} مطالعه
                        </span>

                    </div>

                </div>

            </div>

        </section>


        <!-- Article Content -->
        <section class="py-12 md:py-16">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-12">
                    ${articleCover(article)}
                </div>

                <div
                    class="grid grid-cols-1 items-start
                    gap-10 lg:grid-cols-12 lg:gap-14"
                >

                    <!-- Main Article -->
                    <article class="min-w-0 lg:col-span-8">

                        <div
                            class="mb-10 rounded-2xl border-r-4
                            border-blue1 bg-blue2 p-6 md:p-8"
                        >

                            <p
                                class="font-estedad text-sm
                                leading-9 text-gray-700"
                            >
                                ${article.excerpt}
                            </p>

                        </div>

                        ${articleBody(article)}

                        <!-- End Note -->
                        <div
                            class="mt-14 border-t
                            border-gray-200 pt-8"
                        >

                            <p
                                class="font-estedad text-sm
                                leading-9 text-gray-500"
                            >
                                این مطلب از مجله دورچی بود.
                                برای مطالعه مطالب بیشتر می‌تونی
                                به صفحه بلاگ برگردی.
                            </p>

                            <div
                                class="mt-7 flex flex-wrap
                                items-center gap-3"
                            >

                                <a
                                    href="${BLOG_URL}"
                                    class="inline-flex min-h-12
                                    items-center justify-center
                                    gap-2 rounded-xl bg-blue1
                                    px-6 py-3 font-pelak
                                    text-sm text-white
                                    transition hover:opacity-90"
                                >
                                    بازگشت به بلاگ
                                    ${icons.arrow}
                                </a>

                                <button
                                    id="copy-article-link"
                                    type="button"
                                    class="inline-flex min-h-12
                                    items-center justify-center
                                    gap-2 rounded-xl border
                                    border-gray-200 px-6 py-3
                                    font-pelak text-sm text-gray-700
                                    transition hover:border-blue1/30"
                                >
                                    ${icons.link}
                                    کپی لینک مقاله
                                </button>

                            </div>

                            <p
                                id="copy-feedback"
                                role="status"
                                aria-live="polite"
                                class="mt-3 min-h-6
                                font-estedad text-xs text-blue1"
                            ></p>

                        </div>

                    </article>

                    <!-- Sidebar -->
                    <aside class="lg:col-span-4">

                        <div class="space-y-5 lg:sticky lg:top-8">

                            ${tableOfContents(article)}

                            <div
                                class="rounded-[22px]
                                bg-[#172B67] p-7 text-white"
                            >

                                <div
                                    class="mb-6 flex h-12 w-12
                                    items-center justify-center
                                    rounded-xl bg-white/15"
                                >
                                    ${icons.book}
                                </div>

                                <h3
                                    class="font-pelak text-base
                                    font-semibold leading-8"
                                >
                                    یادگیری رو ادامه بده
                                </h3>

                                <p
                                    class="mt-3 font-estedad text-sm
                                    leading-8 text-white/70"
                                >
                                    دوره‌ها و رویدادهای موجود در دورچی
                                    رو بررسی کن.
                                </p>

                                <a
                                    href="/src/pages/courses.html"
                                    class="mt-7 inline-flex min-h-11
                                    items-center justify-center
                                    gap-2 rounded-xl bg-white
                                    px-5 py-3 font-pelak
                                    text-xs text-[#172B67]"
                                >
                                    مشاهده برنامه‌ها
                                    ${icons.arrow}
                                </a>

                            </div>

                        </div>

                    </aside>

                </div>

            </div>

        </section>


        <!-- Related Articles -->
        <section class="bg-[#F7F9FE] py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="mb-9 flex flex-col gap-5
                    sm:flex-row sm:items-end sm:justify-between"
                >

                    <div>

                        <p class="mb-3 font-pelak text-sm text-blue1">
                            مطالب پیشنهادی
                        </p>

                        <h2
                            class="font-pelak text-2xl
                            font-semibold text-gray-900"
                        >
                            مقالات مرتبط
                        </h2>

                    </div>

                    <a
                        href="${BLOG_URL}"
                        class="inline-flex items-center
                        gap-2 font-pelak text-sm text-blue1"
                    >
                        همه مقالات
                        ${icons.arrow}
                    </a>

                </div>

                <div
                    class="grid grid-cols-1 gap-6
                    md:grid-cols-2 lg:grid-cols-3"
                >
                    ${related.map(relatedArticleCard).join("")}
                </div>

            </div>

        </section>
    `;
}

function initArticle() {
    const copyButton = document.querySelector(
        "#copy-article-link"
    );

    copyButton?.addEventListener("click", async () => {
        const feedback = document.querySelector("#copy-feedback");

        try {
            await navigator.clipboard.writeText(
                window.location.href
            );

            feedback.textContent = "لینک مقاله کپی شد.";
        } catch {
            feedback.textContent =
                "کپی خودکار انجام نشد. لینک رو از نوار آدرس مرورگر کپی کن.";
        }
    });
}

renderArticle();
initArticle();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();
