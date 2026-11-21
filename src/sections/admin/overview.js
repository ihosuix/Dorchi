
export function overviewSection() {
        return `
        <section
            id="admin-overview"
            dir="rtl"
            class="flex min-h-[calc(100vh-220px)] w-full items-center justify-center px-4 py-10"
        >
            <div class="w-full max-w-xl text-center">

                <div class="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
                    <div class="absolute inset-0 rotate-12 rounded-[30px] bg-blue1/10"></div>

                    <div class="relative flex h-20 w-20 items-center justify-center rounded-[26px] bg-blue1 text-white shadow-lg shadow-blue1/20">
                        <svg
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.6"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                            <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                            <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                            <path d="M14 17h7M17.5 14v7"/>
                        </svg>
                    </div>
                </div>

                <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="font-estedad text-xs font-medium text-blue1">
                        در حال توسعه
                    </span>
                </div>

                <h1 class="mb-5 font-pelak text-2xl font-bold text-slate-900">
                    داشبورد مدیریت در حال به‌روزرسانی است
                </h1>

                <p class="mx-auto max-w-md font-estedad text-sm leading-9 text-slate-500">
                    در حال آماده‌سازی نمای جدید مدیریت دورچی هستیم.
                    به‌زودی گزارش‌های آماری، وضعیت فعالیت‌های سامانه
                    و ابزارهای مدیریتی در این بخش در دسترس قرار می‌گیرند.
                </p>

                <div class="mx-auto my-9 h-px w-40 bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                <div class="flex flex-wrap items-center justify-center gap-3">

                    <a
                        href="/index.html"
                        class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue1 px-6 py-3.5 font-pelak text-xs font-semibold text-white transition hover:opacity-90"
                    >
                        بازگشت به سایت
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M19 12H5m7 7-7-7 7-7"/>
                        </svg>
                    </a>

                </div>

                <p class="mt-12 font-estedad text-[11px] text-slate-400">
                    دورچی | پنل مدیریت سامانه
                </p>

            </div>
        </section>
    `;
}

export function initOverview() {
    // صفحه موقت نیازی به راه‌اندازی ندارد.
}