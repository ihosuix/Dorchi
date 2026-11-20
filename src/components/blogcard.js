
import {
    articles,
    getArticleUrl,
    getCoverClasses
} from "../data/blogData.js";

const icons = {
    arrow: `
        <svg width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <path d="m12 19-7-7 7-7"/>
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
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
        </svg>
    `
};

function blogCard(article, index) {
    const isFeatured = index === 0;

    return `
        <article
            class="group flex h-full flex-col overflow-hidden
            rounded-[26px] border border-gray-200 bg-white
            transition-colors duration-200 hover:border-blue1/30"
        >

            <a
                href="${getArticleUrl(article)}"
                class="relative flex min-h-[250px] flex-col
                justify-between overflow-hidden p-7
                ${getCoverClasses(article.cover)}
                ${isFeatured ? "lg:min-h-[290px]" : ""}
                text-white"
                aria-label="مطالعه ${article.title}"
            >

                <div
                    class="pointer-events-none absolute -left-20 -top-20
                    h-64 w-64 rounded-full border border-white/15"
                ></div>

                <div
                    class="pointer-events-none absolute -left-8 -top-8
                    h-40 w-40 rounded-full border border-white/15"
                ></div>

                <div
                    class="relative z-10 flex items-center justify-between"
                >

                    <span
                        class="rounded-lg border border-white/20
                        bg-white/10 px-3 py-2 font-pelak text-xs"
                    >
                        ${article.category}
                    </span>

                    <span class="text-white/80">
                        ${icons.book}
                    </span>

                </div>

                <div class="relative z-10 mt-12">

                    <h3
                        class="font-pelak text-lg font-semibold
                        leading-[1.9] md:text-xl"
                    >
                        ${article.title}
                    </h3>

                    <div
                        class="mt-5 h-1 w-12 rounded-full
                        bg-[#FFD220]"
                    ></div>

                </div>

            </a>

            <div class="flex flex-1 flex-col p-6">

                <div
                    class="flex flex-wrap items-center gap-3
                    font-estedad text-xs text-gray-400"
                >
                    <span>${article.date}</span>

                    <span
                        class="h-1 w-1 rounded-full bg-gray-300"
                    ></span>

                    <span class="inline-flex items-center gap-1">
                        ${icons.clock}
                        ${article.readTime} مطالعه
                    </span>
                </div>

                <p
                    class="mt-5 flex-1 font-estedad
                    text-sm leading-8 text-gray-500"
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

export function blogcard() {
    const latestArticles = [...articles]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3);

    return `
        <section class="mt-24 py-16 md:py-20 site.container">

            <div class="px-36 lg:px-12 xl:px-20">

                <!-- Section Heading -->
                <div
                    class="mb-10 flex flex-col gap-6
                    sm:flex-row sm:items-end sm:justify-between"
                >

                    <div>

                        <p class="mb-3 font-pelak text-sm text-blue1">
                            مجله دورچی
                        </p>

                        <h2
                            class="font-pelak text-2xl font-semibold
                            leading-relaxed text-gray-900 md:text-3xl"
                        >
                            تازه‌ترین مقالات
                        </h2>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-8 text-gray-500"
                        >
                            مطالبی درباره یادگیری، مهارت‌ها و رویدادهای آموزشی.
                        </p>

                    </div>

                    <a
                        href="/src/pages/blog.html"
                        class="inline-flex min-h-12 shrink-0
                        items-center justify-center gap-2
                        self-start rounded-xl border border-blue1/20
                        bg-white px-6 py-3 font-pelak
                        text-sm font-medium text-blue1
                        transition hover:border-blue1/40"
                    >
                        مشاهده همه مقالات
                        ${icons.arrow}
                    </a>

                </div>

                <!-- Articles -->
                <div
                    class="grid grid-cols-1 gap-6
                    md:grid-cols-2 lg:grid-cols-3"
                >
                    ${latestArticles.map(blogCard).join("")}
                </div>

            </div>

        </section>
    `;
}
