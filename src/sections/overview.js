
export function overviewSection() {
    return `
        <section
            id="dorchi-overview"
            dir="rtl"
            class="flex min-h-[calc(100vh-220px)] w-full items-center justify-center px-4 py-10 font-pelak"
        >
            <div class="w-full max-w-xl text-center">

                <!-- Icon -->
                <div class="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">

                    <div class="absolute inset-0 rounded-[30px] bg-blue1/10 rotate-12"></div>

                    <div class="relative flex h-20 w-20 items-center justify-center rounded-[26px] bg-blue1 text-white shadow-lg shadow-blue1/20">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="36"
                            height="36"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.6"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M12 20h9"/>
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"/>
                            <path d="m15 5 4 4"/>
                        </svg>
                    </div>
                </div>

                <!-- Status -->
                <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="font-estedad text-xs font-medium text-blue1">
                        در حال توسعه
                    </span>
                </div>

                <!-- Title -->
                <h1 class="mb-5 font-pelak text-2xl font-bold text-slate-900">
                    این بخش در حال به‌روزرسانی است
                </h1>

                <!-- Description -->
                <p class="mx-auto max-w-md font-estedad text-sm leading-9 text-slate-500">
                    ما در حال آماده‌سازی امکانات جدید و بهبود تجربه کاربری
                    داشبورد دورچی هستیم.
                    این بخش به‌زودی با قابلیت‌های کاربردی‌تر در دسترس قرار می‌گیرد.
                </p>

                <!-- Divider -->
                <div class="mx-auto my-9 h-px w-40 bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                <!-- Actions -->
                <div class="flex flex-wrap items-center justify-center gap-3">

                    <button
                        type="button"
                        data-overview-page="myCourses"
                        class="inline-flex items-center gap-2 rounded-xl bg-blue1 px-6 py-3.5 font-pelak text-xs font-semibold text-white transition hover:opacity-90"
                    >
                        برنامه‌های من
                        <svg width="17" height="17" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor"
                            stroke-width="1.8" stroke-linecap="round"
                            stroke-linejoin="round">
                            <path d="M19 12H5m7 7-7-7 7-7"/>
                        </svg>
                    </button>

                    <a
                        href="/index.html"
                        class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-pelak text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        بازگشت به سایت
                    </a>

                </div>

                <!-- Footer -->
                <p class="mt-12 font-estedad text-[11px] text-slate-400">
                    دورچی | سامانه مدیریت و ثبت‌نام دوره‌ها و رویدادها
                </p>

            </div>
        </section>
    `;
}


export function initOverview() {
    const root = document.getElementById("dorchi-overview");
    if (!root) return;

    root.addEventListener("click", (event) => {
        const button = event.target.closest("[data-overview-page]");
        if (!button) return;

        const page = button.dataset.overviewPage;

        const sidebarLink = document.querySelector(
            'nav [data-page="' + page + '"]'
        );

        if (sidebarLink) {
            sidebarLink.click();
        }
    });
}
