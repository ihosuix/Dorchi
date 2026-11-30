import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

const page = document.querySelector("#services-page");

const COURSES_URL = "/src/pages/courses.html";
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
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"/>
            <path d="m20 20-4-4"/>
        </svg>
    `,

    calendar: `
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
            <path d="m9 16 2 2 4-4"/>
        </svg>
    `,

    user: `
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/>
            <path d="M5 21v-2a7 7 0 0 1 14 0v2"/>
        </svg>
    `,

    edit: `
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
        </svg>
    `,

    users: `
        <svg width="23" height="23" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
    `,

    check: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m5 12 4 4L19 6"/>
        </svg>
    `,

    arrowUpLeft: `
        <svg width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17 17 7"/>
            <path d="M7 7h10v10"/>
        </svg>
    `
};

const participantServices = [
    {
        number: "01",
        icon: icons.search,
        title: "پیدا کردن دوره‌ها و رویدادها",
        description:
            "برنامه‌های منتشرشده را بررسی کن، اطلاعات هرکدام را بخوان و بر اساس علاقه‌ات گزینه مناسب را پیدا کن."
    },
    {
        number: "02",
        icon: icons.calendar,
        title: "ثبت‌نام در برنامه‌ها",
        description:
            "بعد از بررسی جزئیات برنامه، می‌توانی فرایند ثبت‌نام را از طریق حساب کاربری خودت انجام بدهی."
    },
    {
        number: "03",
        icon: icons.user,
        title: "مشاهده و پیگیری ثبت‌نام‌ها",
        description:
            "در حساب کاربری، ثبت‌نام‌های خودت را ببین و وضعیت آن‌ها را دنبال کن."
    }
];

const organizerServices = [
    {
        number: "01",
        title: "درخواست حساب برگزارکننده",
        description:
            "از طریق حساب کاربری، درخواست تغییر نوع حساب به برگزارکننده را ثبت کن."
    },
    {
        number: "02",
        title: "ایجاد و ارسال برنامه",
        description:
            "پس از تأیید حساب، اطلاعات دوره یا رویداد خودت را ثبت و برای بررسی ارسال کن."
    },
    {
        number: "03",
        title: "مدیریت برنامه‌ها",
        description:
            "برنامه‌های خودت را مشاهده و مدیریت کن و وضعیت بررسی آن‌ها را دنبال کن."
    },
    {
        number: "04",
        title: "مدیریت ثبت‌نام‌کنندگان",
        description:
            "فهرست افرادی را که در برنامه‌هایت ثبت‌نام کرده‌اند مشاهده و مدیریت کن."
    }
];

function participantRow(item, index) {
    return `
        <article class="group grid grid-cols-[44px_1fr] gap-5
            border-b border-gray-200 py-7 first:pt-0 last:border-0">

            <span class="pt-1 font-pelak text-xs text-gray-400">
                ${item.number}
            </span>

            <div>
                <div class="mb-4 flex items-center gap-3">
                    <span class="text-blue1">
                        ${item.icon}
                    </span>

                    <h3 class="font-pelak text-base font-semibold
                        text-gray-900 transition group-hover:text-blue1">
                        ${item.title}
                    </h3>
                </div>

                <p class="max-w-2xl font-estedad text-sm
                    leading-8 text-gray-500">
                    ${item.description}
                </p>
            </div>
        </article>
    `;
}

function organizerStep(item, index) {
    return `
        <article class="relative grid grid-cols-[48px_1fr] gap-5
            pb-10 last:pb-0">

            <div class="relative flex justify-center">
                <span class="relative z-10 flex h-11 w-11
                    items-center justify-center rounded-full
                    border border-white/20 bg-white/10
                    font-pelak text-sm text-[#FFD220]">
                    ${item.number}
                </span>

                ${index !== organizerServices.length - 1
                    ? `<span class="absolute top-11 h-full w-px bg-white/15"></span>`
                    : ""
                }
            </div>

            <div class="pt-1">
                <h3 class="font-pelak text-base font-semibold text-white">
                    ${item.title}
                </h3>

                <p class="mt-3 max-w-2xl font-estedad text-sm
                    leading-8 text-white/60">
                    ${item.description}
                </p>
            </div>
        </article>
    `;
}

function renderServicesPage() {
    page.innerHTML = `

        <!-- Hero -->
        <section class="relative overflow-hidden">

            <div class="site-container px-5 py-20 md:py-28 xl:px-0">

                <div class="max-w-4xl">

                    <p class="mb-6 font-pelak text-sm text-blue1">
                        خدمات دورچی
                    </p>

                    <h1 class="font-pelak text-3xl font-semibold
                        leading-[1.9] text-[#172B67]
                        md:text-[46px] md:leading-[1.8]">
                        از پیدا کردن یک فرصت تازه
                        <br class="hidden md:block">
                        تا مدیریت یک
                        <span class="text-blue1">برنامه آموزشی.</span>
                    </h1>

                    <p class="mt-7 max-w-2xl font-estedad text-sm
                        leading-9 text-gray-600 md:text-base">
                        دورچی امکانات موردنیاز شرکت‌کنندگان و برگزارکنندگان
                        را در یک محیط یکپارچه فراهم می‌کند؛
                        تا پیدا کردن برنامه‌ها، ثبت‌نام و مدیریت آن‌ها
                        مسیر روشن‌تری داشته باشد.
                    </p>

                    <div class="mt-9 flex flex-wrap items-center gap-5">

                        <a href="${COURSES_URL}"
                            class="inline-flex min-h-12 items-center
                            justify-center gap-3 rounded-xl bg-blue1
                            px-6 py-3 font-pelak text-sm text-white
                            transition hover:bg-[#172B67]">
                            مشاهده دوره‌ها و رویدادها
                            ${icons.arrow}
                        </a>

                        <a href="#participants"
                            class="inline-flex items-center gap-2
                            font-pelak text-sm text-gray-600
                            transition hover:text-blue1">
                            آشنایی با خدمات
                        </a>

                    </div>

                </div>

                <div class="mt-16 flex flex-col gap-4 border-t
                    border-blue1/10 pt-6 sm:flex-row sm:items-center
                    sm:justify-between">

                    <p class="font-pelak text-xs text-gray-500">
                        خدمات برای دو گروه اصلی
                    </p>

                    <div class="flex flex-wrap gap-x-8 gap-y-3">

                        <a href="#participants"
                            class="flex items-center gap-2 font-pelak
                            text-sm text-[#172B67] transition hover:text-blue1">
                            <span class="h-2 w-2 rounded-full bg-[#FFD220]"></span>
                            شرکت‌کنندگان
                        </a>

                        <a href="#organizers"
                            class="flex items-center gap-2 font-pelak
                            text-sm text-[#172B67] transition hover:text-blue1">
                            <span class="h-2 w-2 rounded-full bg-blue1"></span>
                            برگزارکنندگان
                        </a>

                    </div>

                </div>

            </div>

        </section>


        <!-- Participants -->
        <section id="participants" class="py-20 md:py-28">

            <div class="site-container px-5 xl:px-0">

                <div class="grid grid-cols-1 gap-12
                    lg:grid-cols-12 lg:gap-20">

                    <div class="lg:col-span-4">

                        <p class="mb-4 font-pelak text-sm text-blue1">
                            برای شرکت‌کنندگان
                        </p>

                        <h2 class="font-pelak text-2xl font-semibold
                            leading-[1.9] text-gray-900 md:text-3xl">
                            فرصت مناسب خودت را پیدا کن.
                        </h2>

                        <p class="mt-5 font-estedad text-sm
                            leading-9 text-gray-500">
                            اگر به دنبال یادگیری یا شرکت در یک رویداد
                            هستی، دورچی مسیر پیدا کردن برنامه و
                            ثبت‌نام در آن را ساده‌تر می‌کند.
                        </p>

                        <a href="${COURSES_URL}"
                            class="mt-8 inline-flex min-h-12 items-center
                            gap-3 rounded-xl border border-blue1/20
                            px-5 py-3 font-pelak text-sm text-blue1
                            transition hover:bg-[#F7F9FE]">
                            دیدن برنامه‌های موجود
                            ${icons.arrow}
                        </a>

                    </div>

                    <div class="lg:col-span-8">

                        <div class="border-t border-gray-200 pt-7">
                            ${participantServices.map(participantRow).join("")}
                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Organizers -->
        <section id="organizers"
            class="overflow-hidden bg-[#172B67] py-20 text-white md:py-28">

            <div class="site-container px-5 xl:px-0">

                <div class="grid grid-cols-1 gap-14
                    lg:grid-cols-12 lg:gap-20">

                    <div class="lg:col-span-5">

                        <p class="mb-4 font-pelak text-sm text-[#FFD220]">
                            برای برگزارکنندگان
                        </p>

                        <h2 class="font-pelak text-2xl font-semibold
                            leading-[1.9] md:text-3xl">
                            برنامه‌ات را منتشر کن،
                            <br>
                            مدیریت آن را به دورچی بسپار.
                        </h2>

                        <p class="mt-6 font-estedad text-sm
                            leading-9 text-white/65">
                            اگر برگزارکننده یک دوره یا رویداد هستی،
                            می‌توانی پس از تأیید حساب کاربری،
                            برنامه‌هایت را در دورچی ثبت کنی و
                            اطلاعات ثبت‌نام‌کنندگان را مدیریت کنی.
                        </p>

                        <div class="mt-9 border-t border-white/15 pt-6">

                            <div class="flex items-start gap-3">
                                <span class="mt-1 shrink-0 text-[#FFD220]">
                                    ${icons.check}
                                </span>

                                <p class="font-estedad text-sm leading-8
                                    text-white/75">
                                    امکان ثبت دوره و رویداد
                                </p>
                            </div>

                            <div class="mt-3 flex items-start gap-3">
                                <span class="mt-1 shrink-0 text-[#FFD220]">
                                    ${icons.check}
                                </span>

                                <p class="font-estedad text-sm leading-8
                                    text-white/75">
                                    پیگیری وضعیت بررسی برنامه‌ها
                                </p>
                            </div>

                            <div class="mt-3 flex items-start gap-3">
                                <span class="mt-1 shrink-0 text-[#FFD220]">
                                    ${icons.check}
                                </span>

                                <p class="font-estedad text-sm leading-8
                                    text-white/75">
                                    مشاهده و مدیریت ثبت‌نام‌کنندگان
                                </p>
                            </div>

                        </div>

                    </div>

                    <div class="lg:col-span-7">

                        <div class="border-t border-white/15 pt-8">

                            <div class="mb-9 flex items-center justify-between">
                                <span class="font-pelak text-sm text-white/80">
                                    مسیر شروع همکاری
                                </span>

                                <span class="font-pelak text-xs text-white/40">
                                    ۴ مرحله
                                </span>
                            </div>

                            <div class="space-y-0">
                                ${organizerServices.map(organizerStep).join("")}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Program lifecycle -->
        <section class="bg-[#F7F9FE] py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="grid grid-cols-1 items-center
                    gap-10 lg:grid-cols-12 lg:gap-20">

                    <div class="lg:col-span-5">

                        <p class="mb-4 font-pelak text-sm text-blue1">
                            یک مسیر مشخص
                        </p>

                        <h2 class="font-pelak text-2xl font-semibold
                            leading-[1.9] text-gray-900 md:text-3xl">
                            همه‌چیز از انتخاب برنامه شروع می‌شود.
                        </h2>

                    </div>

                    <div class="lg:col-span-7">

                        <p class="font-estedad text-sm leading-9 text-gray-600">
                            از زمانی که کاربر یک برنامه را پیدا می‌کند
                            تا وقتی که ثبت‌نامش را پیگیری می‌کند،
                            مراحل اصلی در دورچی به هم متصل هستند.
                            برگزارکننده هم از سمت دیگر می‌تواند
                            برنامه و ثبت‌نام‌کنندگانش را مدیریت کند.
                        </p>

                    </div>

                </div>

                <div class="mt-16 grid grid-cols-1 gap-8
                    border-t border-gray-200 pt-8
                    sm:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <span class="font-pelak text-xs text-blue1">۰۱</span>
                        <h3 class="mt-4 font-pelak text-sm font-semibold text-gray-900">
                            جست‌وجو و انتخاب
                        </h3>
                        <p class="mt-3 font-estedad text-sm leading-8 text-gray-500">
                            بررسی برنامه‌ها و انتخاب گزینه مناسب.
                        </p>
                    </div>

                    <div>
                        <span class="font-pelak text-xs text-blue1">۰۲</span>
                        <h3 class="mt-4 font-pelak text-sm font-semibold text-gray-900">
                            مشاهده جزئیات
                        </h3>
                        <p class="mt-3 font-estedad text-sm leading-8 text-gray-500">
                            مطالعه اطلاعات و شرایط برنامه.
                        </p>
                    </div>

                    <div>
                        <span class="font-pelak text-xs text-blue1">۰۳</span>
                        <h3 class="mt-4 font-pelak text-sm font-semibold text-gray-900">
                            ثبت‌نام
                        </h3>
                        <p class="mt-3 font-estedad text-sm leading-8 text-gray-500">
                            ثبت درخواست شرکت در برنامه.
                        </p>
                    </div>

                    <div>
                        <span class="font-pelak text-xs text-blue1">۰۴</span>
                        <h3 class="mt-4 font-pelak text-sm font-semibold text-gray-900">
                            پیگیری
                        </h3>
                        <p class="mt-3 font-estedad text-sm leading-8 text-gray-500">
                            مشاهده اطلاعات و وضعیت ثبت‌نام.
                        </p>
                    </div>

                </div>

            </div>

        </section>


        <!-- Final CTA -->
        <section class="py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="relative overflow-hidden rounded-[26px]
                    bg-blue1 px-7 py-12 text-white
                    md:px-12 md:py-14">

                    <div class="relative z-10 flex flex-col gap-8
                        md:flex-row md:items-center md:justify-between">

                        <div class="max-w-2xl">

                            <p class="mb-4 font-pelak text-xs text-white/60">
                                شروع از همین‌جا
                            </p>

                            <h2 class="font-pelak text-xl font-semibold
                                leading-[1.9] md:text-2xl">
                                آماده‌ای فرصت بعدی‌ات را پیدا کنی؟
                            </h2>

                            <p class="mt-3 font-estedad text-sm
                                leading-8 text-white/70">
                                برنامه‌های منتشرشده در دورچی را ببین
                                و مسیر یادگیری تازه‌ای را شروع کن.
                            </p>

                        </div>

                        <a href="${COURSES_URL}"
                            class="inline-flex min-h-12 shrink-0
                            items-center justify-center gap-3
                            self-start rounded-xl bg-white px-6 py-3
                            font-pelak text-sm text-blue1
                            transition hover:bg-[#FFD220]">
                            مشاهده دوره‌ها و رویدادها
                            ${icons.arrow}
                        </a>

                    </div>

                    <div class="pointer-events-none absolute
                        -left-16 -top-28 h-72 w-72 rounded-full
                        border border-white/10"></div>

                    <div class="pointer-events-none absolute
                        -left-5 -top-16 h-48 w-48 rounded-full
                        border border-white/10"></div>

                </div>

            </div>

        </section>

    `;
}

renderServicesPage();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();