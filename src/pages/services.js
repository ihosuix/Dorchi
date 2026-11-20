
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

const page = document.querySelector("#services-page");

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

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
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
        </svg>
    `,
    calendar: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
            <path d="m9 16 2 2 4-4"/>
        </svg>
    `,
    ticket: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 9V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6Z"/>
            <path d="M13 5v2m0 4v2m0 4v2"/>
        </svg>
    `,
    user: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/>
            <path d="M5 21v-2a7 7 0 0 1 14 0v2"/>
        </svg>
    `,
    plus: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="4"/>
            <path d="M12 8v8M8 12h8"/>
        </svg>
    `,
    layers: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 2 9 5-9 5-9-5 9-5Z"/>
            <path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>
        </svg>
    `,
    users: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
    `,
    chart: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3v18h18"/>
            <path d="m7 16 4-5 3 3 5-7"/>
        </svg>
    `,
    check: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m5 12 4 4L19 6"/>
        </svg>
    `,
    shield: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
            <path d="m9 12 2 2 4-4"/>
        </svg>
    `,
    message: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>
        </svg>
    `
};

const userServices = [
    {
        icon: icons.search,
        title: "جست‌وجوی دوره‌ها و رویدادها",
        description: "برنامه‌های موجود رو بر اساس موضوع و علاقه‌ات پیدا کن و گزینه‌های مختلف رو بررسی کن."
    },
    {
        icon: icons.calendar,
        title: "مشاهده اطلاعات برنامه",
        description: "زمان، شیوه برگزاری، ظرفیت، هزینه و اطلاعات برگزارکننده رو قبل از ثبت‌نام ببین."
    },
    {
        icon: icons.ticket,
        title: "ثبت‌نام در برنامه‌ها",
        description: "دوره یا رویداد موردنظرت رو انتخاب کن و درخواست ثبت‌نامت رو در سامانه ثبت کن."
    },
    {
        icon: icons.user,
        title: "مدیریت ثبت‌نام‌ها",
        description: "برنامه‌های ثبت‌نام‌شده رو در حساب کاربری مشاهده کن و وضعیت اون‌ها رو پیگیری کن."
    }
];

const organizerServices = [
    {
        icon: icons.plus,
        title: "ایجاد برنامه",
        description: "اطلاعات دوره یا رویدادت رو ثبت کن و برای بررسی و انتشار بفرست."
    },
    {
        icon: icons.layers,
        title: "مدیریت دوره‌ها و رویدادها",
        description: "برنامه‌های ایجادشده و وضعیت بررسی اون‌ها رو از یک بخش مشخص مدیریت کن."
    },
    {
        icon: icons.users,
        title: "بررسی شرکت‌کنندگان",
        description: "فهرست ثبت‌نام‌کنندگان هر برنامه رو ببین و اطلاعات ثبت‌نام‌ها رو بررسی کن."
    },
    {
        icon: icons.chart,
        title: "گزارش ثبت‌نام‌ها",
        description: "آمار ثبت‌نام برنامه‌ها رو مشاهده کن و از وضعیت استقبال کاربران مطلع شو."
    }
];

function featureCard(item) {
    return `
        <article
            class="flex h-full flex-col rounded-2xl border
            border-gray-200 bg-white p-6
            transition-colors duration-200 hover:border-blue1/30"
        >
            <div
                class="mb-6 flex h-12 w-12 shrink-0
                items-center justify-center rounded-xl
                bg-blue2 text-blue1"
            >
                ${item.icon}
            </div>

            <h3
                class="mb-3 font-pelak text-base
                font-semibold leading-7 text-gray-900"
            >
                ${item.title}
            </h3>

            <p
                class="font-estedad text-sm
                leading-8 text-gray-500"
            >
                ${item.description}
            </p>
        </article>
    `;
}

function renderPage() {
    page.innerHTML = `

        <!-- Hero -->
        <section class="border-b border-gray-100 bg-white">

            <div class="site-container px-5 py-16 md:py-24 xl:px-0">

                <div class="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-2 lg:gap-16">

                    <div class="flex flex-col max-w-[610px] gap-y-4">

                        <p class="mb-5 font-pelak text-sm font-medium text-blue1">
                            امکانات و خدمات دورچی
                        </p>

                        <h1
                            class="font-pelak text-3xl font-semibold
                            leading-[1.9] text-gray-900
                            md:text-[42px] md:leading-[1.8]"
                        >
                            برای یادگیری،
                            <br>
                            برای تجربه‌های
                            <span class="text-blue1">جدید.</span>
                        </h1>

                        <p
                            class="max-w-[530px] font-estedad
                            text-sm leading-9 text-gray-500"
                        >
                            دورچی فضای مشترکی برای پیدا کردن دوره‌ها و
                            رویدادها و مدیریت برگزاری اون‌هاست.
                            اینجا می‌تونی برنامه مناسب خودت رو پیدا کنی،
                            ثبت‌نامت رو انجام بدی یا به‌عنوان برگزارکننده،
                            برنامه‌های خودت رو مدیریت کنی.
                        </p>

                        <div class="mt-9 flex flex-wrap items-center gap-3">

                            <a
                                href="${COURSES_URL}"
                                class="inline-flex min-h-12 items-center
                                justify-center gap-2 rounded-xl bg-blue1
                                px-6 py-3 font-pelak text-sm font-medium
                                text-white transition hover:opacity-90"
                            >
                                مشاهده برنامه‌ها
                                ${icons.arrow}
                            </a>

                            <a
                                href="#organizers"
                                class="inline-flex min-h-12 items-center
                                justify-center rounded-xl border
                                border-gray-200 bg-white px-6 py-3
                                font-pelak text-sm font-medium
                                text-gray-700 transition
                                hover:border-blue1 hover:text-blue1"
                            >
                                خدمات برگزارکنندگان
                            </a>

                        </div>

                    </div>

                    <!-- Visual -->
                    <div class="w-full">

                        <div
                            class="relative rounded-[28px]
                            border border-gray-200 bg-[#F8FAFF]
                            p-5 sm:p-8"
                        >

                            <div
                                class="rounded-[22px] border
                                border-gray-200 bg-white p-5
                                shadow-[0_12px_35px_rgba(15,23,42,0.04)]
                                sm:p-7"
                            >

                                <div class="mb-7 flex items-center justify-between gap-3">

                                    <div>
                                        <p class="font-pelak text-sm font-semibold">
                                            با دورچی چه کارهایی می‌شه کرد؟
                                        </p>

                                        <p class="mt-2 font-estedad text-xs text-gray-400">
                                            یک مسیر برای شرکت و برگزاری
                                        </p>
                                    </div>

                                    <div
                                        class="flex h-11 w-11 shrink-0
                                        items-center justify-center
                                        rounded-xl bg-blue2 text-blue1"
                                    >
                                        ${icons.layers}
                                    </div>

                                </div>

                                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    <div class="rounded-xl border border-gray-100 p-5">

                                        <div class="mb-5 flex h-11 w-11
                                            items-center justify-center
                                            rounded-xl bg-blue2 text-blue1">
                                            ${icons.search}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            پیدا کردن برنامه
                                        </p>

                                        <p class="mt-2 font-estedad text-xs
                                            leading-7 text-gray-500">
                                            جست‌وجو بین دوره‌ها و رویدادها
                                        </p>
                                    </div>

                                    <div class="rounded-xl border border-gray-100 p-5">

                                        <div class="mb-5 flex h-11 w-11
                                            items-center justify-center
                                            rounded-xl bg-blue2 text-blue1">
                                            ${icons.ticket}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            ثبت‌نام در برنامه
                                        </p>

                                        <p class="mt-2 font-estedad text-xs
                                            leading-7 text-gray-500">
                                            انتخاب و ثبت درخواست شرکت
                                        </p>
                                    </div>

                                    <div class="rounded-xl border border-gray-100 p-5">

                                        <div class="mb-5 flex h-11 w-11
                                            items-center justify-center
                                            rounded-xl bg-blue2 text-blue1">
                                            ${icons.plus}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            انتشار برنامه
                                        </p>

                                        <p class="mt-2 font-estedad text-xs
                                            leading-7 text-gray-500">
                                            ثبت دوره و رویداد برای بررسی
                                        </p>
                                    </div>

                                    <div class="rounded-xl border border-gray-100 p-5">

                                        <div class="mb-5 flex h-11 w-11
                                            items-center justify-center
                                            rounded-xl bg-blue2 text-blue1">
                                            ${icons.chart}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            مدیریت ثبت‌نام
                                        </p>

                                        <p class="mt-2 font-estedad text-xs
                                            leading-7 text-gray-500">
                                            مشاهده وضعیت و گزارش‌ها
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- User Services -->
        <section id="users" class="py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-10 max-w-2xl">

                    <p class="mb-3 font-pelak text-sm text-blue1">
                        خدمات کاربران
                    </p>

                    <h2
                        class="font-pelak text-2xl font-semibold
                        leading-relaxed md:text-3xl"
                    >
                        همه‌چیز برای یک انتخاب بهتر
                    </h2>

                    <p
                        class="mt-4 font-estedad text-sm
                        leading-8 text-gray-500"
                    >
                        از پیدا کردن یک برنامه مناسب تا ثبت‌نام و پیگیری،
                        امکانات موردنیازت رو در یک محیط مشخص در اختیار داری.
                    </p>

                </div>

                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    ${userServices.map(featureCard).join("")}
                </div>

                <div class="mt-8">
                    <a
                        href="${COURSES_URL}"
                        class="inline-flex min-h-12 items-center
                        justify-center gap-2 rounded-xl
                        border border-blue1/20 px-6 py-3
                        font-pelak text-sm text-blue1
                        transition hover:bg-blue2"
                    >
                        مشاهده دوره‌ها و رویدادها
                        ${icons.arrow}
                    </a>
                </div>

            </div>

        </section>


        <!-- Organizer Services -->
        <section id="organizers" class="bg-[#F8FAFF] py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

                    <div class="max-w-2xl">

                        <p class="mb-3 font-pelak text-sm text-blue1">
                            خدمات برگزارکنندگان
                        </p>

                        <h2
                            class="font-pelak text-2xl font-semibold
                            leading-relaxed md:text-3xl"
                        >
                            برنامه‌هات رو ساده‌تر مدیریت کن
                        </h2>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-8 text-gray-500"
                        >
                            برای ایجاد و مدیریت دوره‌ها و رویدادها،
                            ابزارهای موردنیاز برگزارکنندگان در
                            داشبورد دورچی قرار گرفته.
                        </p>

                    </div>

                </div>

                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    ${organizerServices.map(featureCard).join("")}
                </div>

                <div
                    class="mt-8 flex flex-col gap-4 rounded-2xl
                    border border-blue1/10 bg-white p-6
                    md:flex-row md:items-center justify-between md:justify-between"
                >

                    <div class="flex items-start gap-4">

                        <div
                            class="flex h-11 w-11 shrink-0 items-center
                            justify-center rounded-xl bg-blue2 text-blue1"
                        >
                            ${icons.shield}
                        </div>

                        <div>
                            <h3 class="font-pelak text-sm font-semibold">
                                چطور برگزارکننده بشم؟
                            </h3>

                            <p
                                class="mt-2 max-w-2xl font-estedad
                                text-sm leading-8 text-gray-500"
                            >
                                بعد از ایجاد حساب کاربری، از بخش درخواست
                                تغییر حساب در داشبورد اقدام کن.
                                امکانات برگزارکننده پس از تأیید فعال می‌شن.
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Getting Started -->
<section id="getting-started" class="py-20 md:py-24 bg-white">

    <div class="site-container px-5 xl:px-0">

        <!-- Section Heading -->
        <div class=" flex flex-col mb-12 text-center gap-y-2 mb-3">

            <span class="mb-4 block font-pelak text-sm text-blue1">
                شروع کار با دورچی
            </span>

            <h2 class="font-pelak text-2xl font-semibold text-gray-900 md:text-3xl">
                چطور از دورچی استفاده کنم؟
            </h2>

            <p class="mx-auto max-w-xl font-estedad text-sm leading-8 text-gray-500">
                از پیدا کردن برنامه مناسب تا ثبت‌نام و پیگیری،
                فقط سه مرحله پیش رو داری.
            </p>

        </div>

        <!-- Steps -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">

            <!-- Step 1 -->
            <div class="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8">

                <div class="mb-7 flex items-center justify-between">

                    <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue2">
                        <span class="font-pelak text-xl font-semibold text-blue1">
                            ۰۱
                        </span>
                    </div>

                    <span class="font-pelak text-xs text-gray-400">
                        مرحله اول
                    </span>

                </div>

                <div class="mb-5 h-px w-full bg-gray-100"></div>

                <h3 class="mb-4 font-pelak text-base font-semibold text-gray-900">
                    جست‌وجو و بررسی
                </h3>

                <p class="font-estedad text-sm leading-8 text-gray-500">
                    دوره‌ها و رویدادهای موجود رو مشاهده کن،
                    موضوع موردعلاقه‌ات رو پیدا کن و
                    اطلاعات هر برنامه رو بررسی کن.
                </p>

            </div>

            <!-- Step 2 -->
            <div class="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8">

                <div class="mb-7 flex items-center justify-between">

                    <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue2">
                        <span class="font-pelak text-xl font-semibold text-blue1">
                            ۰۲
                        </span>
                    </div>

                    <span class="font-pelak text-xs text-gray-400">
                        مرحله دوم
                    </span>

                </div>

                <div class="mb-5 h-px w-full bg-gray-100"></div>

                <h3 class="mb-4 font-pelak text-base font-semibold text-gray-900">
                    انتخاب و ثبت‌نام
                </h3>

                <p class="font-estedad text-sm leading-8 text-gray-500">
                    زمان و شرایط برگزاری رو بررسی کن،
                    برنامه مناسب خودت رو انتخاب کن
                    و مراحل ثبت‌نام رو انجام بده.
                </p>

            </div>

            <!-- Step 3 -->
            <div class="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8">

                <div class="mb-7 flex items-center justify-between">

                    <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue2">
                        <span class="font-pelak text-xl font-semibold text-blue1">
                            ۰۳
                        </span>
                    </div>

                    <span class="font-pelak text-xs text-gray-400">
                        مرحله سوم
                    </span>

                </div>

                <div class="mb-5 h-px w-full bg-gray-100"></div>

                <h3 class="mb-4 font-pelak text-base font-semibold text-gray-900">
                    پیگیری ثبت‌نام
                </h3>

                <p class="font-estedad text-sm leading-8 text-gray-500">
                    بعد از ثبت‌نام، وارد حساب کاربری شو
                    و اطلاعات برنامه‌ها و وضعیت
                    ثبت‌نام‌هات رو مشاهده و پیگیری کن.
                </p>

            </div>

        </div>

    </div>

</section>



        <!-- Support -->
        <section class="pb-20 md:pb-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="flex flex-col gap-7 rounded-[24px]
                    border border-gray-200 bg-blue2 p-7
                    md:flex-row md:items-center justify-between md:justify-between
                    md:p-10"
                >

                    <div class="flex items-start gap-5">

                        <div
                            class="flex h-12 w-12 shrink-0
                            items-center justify-center rounded-xl
                            bg-white text-blue1"
                        >
                            ${icons.message}
                        </div>

                        <div class="max-w-2xl">

                            <h2 class="font-pelak text-lg font-semibold">
                                سوالی درباره استفاده از دورچی داری؟
                            </h2>

                            <p
                                class="mt-3 font-estedad text-sm
                                leading-8 text-gray-500"
                            >
                                برای پرسیدن سوال درباره ثبت‌نام،
                                حساب کاربری یا مدیریت برنامه‌ها،
                                از گفت‌وگوی پشتیبانی استفاده کن.
                            </p>

                        </div>

                    </div>

                    <button
                        id="services-support-button"
                        type="button"
                        class="inline-flex min-h-12 shrink-0
                        items-center justify-center gap-2
                        rounded-xl bg-blue1 px-6 py-3
                        font-pelak text-sm text-white
                        transition hover:opacity-90"
                    >
                        گفت‌وگو با پشتیبانی
                        ${icons.arrow}
                    </button>

                </div>

            </div>

        </section>


        <!-- Final CTA -->
        <section class="pb-20 md:pb-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="flex flex-col gap-8 rounded-[28px]
                    bg-blue1 px-7 py-12 text-white
                    md:flex-row md:items-center justify-between md:justify-between
                    md:px-12 md:py-14"
                >

                    <div class="max-w-2xl ">

                        <h2
                            class="font-pelak text-xl font-semibold
                            leading-relaxed md:text-2xl"
                        >
                            آماده‌ای برنامه بعدی‌ات رو پیدا کنی؟
                        </h2>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-8 text-white/75"
                        >
                            دوره‌ها و رویدادهای موجود رو بررسی کن
                            و برای شرکت در برنامه موردعلاقه‌ات اقدام کن.
                        </p>

                    </div>

                    <a
                        href="${COURSES_URL}"
                        class="inline-flex min-h-12 shrink-0
                        items-center justify-center gap-2
                        rounded-xl bg-white px-7 py-3
                        font-pelak text-sm font-medium
                        text-blue1 transition hover:bg-blue2"
                    >
                        مشاهده برنامه‌ها
                        ${icons.arrow}
                    </a>

                </div>

            </div>

        </section>
    `;
}

function initPage() {
    const supportButton = document.querySelector(
        "#services-support-button"
    );

    supportButton?.addEventListener("click", () => {
        const supportWindow = document.querySelector("#support-window");

        if (!supportWindow) return;

        if (!supportWindow.classList.contains("hidden")) {
            return;
        }

        const toggleButton = document.querySelector(
            "#support-toggle, #support-button, #support-widget-button"
        );

        if (toggleButton) {
            toggleButton.click();
        }
    });
}

renderPage();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();
initPage();
