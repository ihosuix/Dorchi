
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

const page = document.querySelector("#about-page");

const COURSES_URL = "/src/pages/courses.html";
const SERVICES_URL = "/src/pages/services.html";

const LOCATION_NAME = "دانشگاه ملی مهارت دختران اصفهان";

const LOCATION_QUERY = encodeURIComponent(
    `${LOCATION_NAME}، اصفهان، ایران`
);

const MAP_EMBED_URL =
    `https://maps.google.com/maps?q=${LOCATION_QUERY}&z=15&output=embed`;

const MAP_DIRECTIONS_URL =
    `https://www.google.com/maps/search/?api=1&query=${LOCATION_QUERY}`;

const icons = {
    arrow: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <path d="m12 19-7-7 7-7"/>
        </svg>
    `,

    location: `
        <svg width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="2.5"/>
        </svg>
    `,

    compass: `
        <svg width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>
        </svg>
    `,

    book: `
        <svg width="25" height="25" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
            <path d="M9 7h6M9 11h6"/>
        </svg>
    `,

    users: `
        <svg width="25" height="25" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 1 3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
    `,

    calendar: `
        <svg width="25" height="25" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18"/>
            <path d="m9 16 2 2 4-4"/>
        </svg>
    `,

    layers: `
        <svg width="25" height="25" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 2 9 5-9 5-9-5 9-5Z"/>
            <path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>
        </svg>
    `,

    check: `
        <svg width="19" height="19" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="m5 12 4 4L19 6"/>
        </svg>
    `,

    target: `
        <svg width="25" height="25" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.7"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <circle cx="12" cy="12" r="5"/>
            <circle cx="12" cy="12" r="1"/>
        </svg>
    `,

    external: `
        <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M13 5h6v6"/>
            <path d="m19 5-9 9"/>
            <path d="M19 13v6H5V5h6"/>
        </svg>
    `
};

const values = [
    {
        number: "۰۱",
        icon: icons.book,
        title: "یادگیری در دسترس",
        description: "پیدا کردن فرصت‌های یادگیری نباید سخت و زمان‌بر باشه. دورچی کمک می‌کنه برنامه‌های مختلف رو راحت‌تر پیدا و بررسی کنی."
    },
    {
        number: "۰۲",
        icon: icons.users,
        title: "ارتباط بهتر",
        description: "شرکت‌کنندگان و برگزارکنندگان به یک فضای مشخص برای ثبت‌نام، انتشار برنامه‌ها و مدیریت اطلاعات نیاز دارن."
    },
    {
        number: "۰۳",
        icon: icons.target,
        title: "تجربه ساده‌تر",
        description: "هدف ما کم کردن مراحل اضافی و ارائه اطلاعات روشنه تا کاربر بدونه چه برنامه‌ای انتخاب می‌کنه و چطور باید در اون شرکت کنه."
    }
];

const features = [
    {
        icon: icons.layers,
        title: "برنامه‌ها در یک محیط",
        description: "دوره‌ها و رویدادها با اطلاعات مشخص و قابل بررسی در دسترس قرار می‌گیرن."
    },
    {
        icon: icons.calendar,
        title: "ثبت‌نام و پیگیری",
        description: "کاربران می‌تونن در برنامه‌ها ثبت‌نام کنن و اطلاعات ثبت‌نام خودشون رو ببینن."
    },
    {
        icon: icons.users,
        title: "فضایی برای برگزارکنندگان",
        description: "برگزارکنندگان تأییدشده می‌تونن برنامه ایجاد کنن و ثبت‌نام‌کنندگان رو مدیریت کنن."
    }
];

function valueCard(item, index) {
    const featured = index === 1;

    return `
        <article
            class="flex h-full flex-col rounded-[24px] p-7
            ${featured
                ? "bg-blue1 text-white"
                : "border border-gray-200 bg-white text-gray-900"
            }"
        >
            <div class="mb-10 flex items-center justify-between">

                <div
                    class="flex h-13 w-13 items-center justify-center
                    rounded-2xl
                    ${featured
                        ? "bg-white/15 text-white"
                        : "bg-blue2 text-blue1"
                    }"
                >
                    ${item.icon}
                </div>

                <span
                    class="font-pelak text-sm
                    ${featured ? "text-white/60" : "text-gray-300"}"
                >
                    ${item.number}
                </span>

            </div>

            <h3 class="font-pelak text-base font-semibold">
                ${item.title}
            </h3>

            <p
                class="mt-4 font-estedad text-sm leading-8
                ${featured ? "text-white/75" : "text-gray-500"}"
            >
                ${item.description}
            </p>

        </article>
    `;
}

function featureRow(item, index) {
    return `
        <div
            class="flex items-start gap-5
            ${index !== 0 ? "border-t border-gray-200 pt-7" : ""}"
        >

            <div
                class="flex h-12 w-12 shrink-0 items-center
                justify-center rounded-xl bg-blue2 text-blue1"
            >
                ${item.icon}
            </div>

            <div>
                <h3 class="font-pelak text-sm font-semibold text-gray-900">
                    ${item.title}
                </h3>

                <p class="mt-2 font-estedad text-sm leading-8 text-gray-500">
                    ${item.description}
                </p>
            </div>

        </div>
    `;
}

function renderAboutPage() {
    page.innerHTML = `

        <!-- Hero -->
        <section class="overflow-hidden">

            <div class="site-container px-5 py-16 md:py-24 xl:px-0">

                <div
                    class="grid grid-cols-1 items-center gap-12
                    lg:grid-cols-12 lg:gap-16"
                >

                    <div class="lg:col-span-7">

                        <p class="mb-5 font-pelak text-sm text-blue1">
                            آشنایی با دورچی
                        </p>

                        <h1
                            class="max-w-[700px] font-pelak
                            text-3xl font-semibold leading-[1.9]
                            text-gray-900 md:text-[42px] md:leading-[1.8]"
                        >
                            فرصتی برای یادگیری،
                            <br>
                            جایی برای
                            <span class="text-blue1">تجربه‌های تازه.</span>
                        </h1>

                        <p
                            class="mt-6 max-w-[630px] font-estedad
                            text-sm leading-9 text-gray-600"
                        >
                            دورچی یک سامانه برای معرفی، ثبت‌نام و مدیریت
                            دوره‌ها و رویدادهاست. اینجا تلاش می‌کنیم
                            فاصله بین کسانی که دنبال یادگیری و تجربه‌های
                            جدید هستن و افرادی که برنامه‌ای برای
                            ارائه دارن، کمتر بشه.
                        </p>

                        <p
                            class="mt-4 max-w-[630px] font-estedad
                            text-sm leading-9 text-gray-600"
                        >
                            از بررسی اطلاعات یک دوره تا ثبت‌نام و
                            پیگیری برنامه‌ها، بخش‌های مختلف دورچی
                            برای ساده‌تر شدن این مسیر طراحی شدن.
                        </p>

                        <div class="mt-9 flex flex-wrap items-center gap-3">

                            <a
                                href="${COURSES_URL}"
                                class="inline-flex min-h-12 items-center
                                justify-center gap-2 rounded-xl
                                bg-blue1 px-6 py-3 font-pelak
                                text-sm font-medium text-white
                                transition hover:opacity-90"
                            >
                                مشاهده دوره‌ها و رویدادها
                                ${icons.arrow}
                            </a>

                            <a
                                href="#our-story"
                                class="inline-flex min-h-12 items-center
                                justify-center rounded-xl border
                                border-blue1/15 bg-white px-6 py-3
                                font-pelak text-sm text-gray-700
                                transition hover:border-blue1 hover:text-blue1"
                            >
                                بیشتر درباره دورچی
                            </a>

                        </div>

                    </div>

                    <!-- Hero Visual -->
                    <div class="lg:col-span-5">

                        <div
                            class="relative overflow-hidden
                            rounded-[28px] bg-blue1 p-7 text-white
                            sm:p-9"
                        >

                            <div
                                class="absolute -left-20 -top-20
                                h-60 w-60 rounded-full
                                border border-white/10"
                            ></div>

                            <div
                                class="absolute -left-8 -top-8
                                h-36 w-36 rounded-full
                                border border-white/10"
                            ></div>

                            <div class="relative z-10">

                                <div class="flex items-center justify-between">

                                    <span class="font-pelak text-xs text-white/65">
                                        دورچی / درباره ما
                                    </span>

                                    <span
                                        class="flex h-11 w-11 items-center
                                        justify-center rounded-xl
                                        bg-white/15 text-white"
                                    >
                                        ${icons.book}
                                    </span>

                                </div>

                                <div class="mt-14">

                                    <h2
                                        class="font-pelak text-2xl
                                        font-semibold leading-[1.9]"
                                    >
                                        یک مسیر مشخص
                                        <br>
                                        برای یادگیری و برگزاری
                                    </h2>

                                    <p
                                        class="mt-5 max-w-sm font-estedad
                                        text-sm leading-8 text-white/70"
                                    >
                                        از پیدا کردن برنامه مناسب تا
                                        مدیریت ثبت‌نام‌ها.
                                    </p>

                                </div>

                                <div
                                    class="mt-12 grid grid-cols-2 gap-3"
                                >

                                    <div
                                        class="rounded-2xl border
                                        border-white/15 bg-white/10 p-5"
                                    >
                                        <div class="mb-5 text-white">
                                            ${icons.book}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            یادگیری
                                        </p>

                                        <p
                                            class="mt-2 font-estedad text-xs
                                            leading-7 text-white/65"
                                        >
                                            پیدا کردن فرصت‌های تازه
                                        </p>
                                    </div>

                                    <div
                                        class="rounded-2xl border
                                        border-white/15 bg-white/10 p-5"
                                    >
                                        <div class="mb-5 text-white">
                                            ${icons.users}
                                        </div>

                                        <p class="font-pelak text-sm font-semibold">
                                            برگزاری
                                        </p>

                                        <p
                                            class="mt-2 font-estedad text-xs
                                            leading-7 text-white/65"
                                        >
                                            مدیریت برنامه‌ها و شرکت‌کنندگان
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Our Story -->
        <section id="our-story" class="py-20 md:py-24 bg-[#F7F9FE]">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="grid grid-cols-1 items-center gap-12
                    lg:grid-cols-12 lg:gap-20"
                >

                    <!-- Story Content -->
                    <div class="lg:col-span-7">

                        <p class="mb-4 font-pelak text-sm text-blue1">
                            داستان دورچی
                        </p>

                        <h2
                            class="font-pelak text-2xl
                            font-semibold leading-[1.8]
                            text-gray-900 md:text-3xl"
                        >
                            چرا دورچی شکل گرفت؟
                        </h2>

                        <p
                            class="mt-6 font-estedad text-sm
                            leading-9 text-gray-500"
                        >
                            وقتی اطلاعات دوره‌ها و رویدادها در
                            مسیرهای مختلف منتشر می‌شه، پیدا کردن
                            یک برنامه مناسب یا پیگیری ثبت‌نام
                            می‌تونه وقت‌گیر باشه.
                        </p>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-9 text-gray-500"
                        >
                            ایده دورچی از همین نیاز شروع شد:
                            داشتن یک محیط مشخص که کاربران
                            بتونن برنامه‌ها رو ببینن و در اون‌ها
                            ثبت‌نام کنن؛ در مقابل، برگزارکنندگان
                            هم ابزارهایی برای ثبت برنامه و مدیریت
                            شرکت‌کنندگان داشته باشن.
                        </p>

                        <p
                            class="mt-4 font-estedad text-sm
                            leading-9 text-gray-500"
                        >
                            دورچی با تمرکز روی سادگی استفاده،
                            دسترسی روشن به اطلاعات و مدیریت
                            بهتر فرایند ثبت‌نام طراحی شده.
                        </p>

                    </div>

                    <!-- Mission Panel -->
                    <div class="lg:col-span-5">

                        <div
                            class="rounded-[26px] bg-[#172B67]
                            p-7 text-white sm:p-9"
                        >

                            <div
                                class="mb-8 flex h-13 w-13
                                items-center justify-center
                                rounded-2xl bg-white/15"
                            >
                                ${icons.target}
                            </div>

                            <h3
                                class="font-pelak text-xl
                                font-semibold leading-relaxed"
                            >
                                هدف ما
                            </h3>

                            <p
                                class="mt-3 font-estedad text-sm
                                leading-8 text-white/70"
                            >
                                ساده‌تر کردن مسیر شرکت در
                                برنامه‌ها و مدیریت برگزاری اون‌ها.
                            </p>

                            <div class="my-8 h-px bg-white/15"></div>

                            <div class="space-y-5">

                                <div class="flex items-start gap-3">

                                    <span class="mt-1 shrink-0 text-[#FFD220]">
                                        ${icons.check}
                                    </span>

                                    <p
                                        class="font-estedad text-sm
                                        leading-8 text-white/85"
                                    >
                                        دسترسی ساده‌تر به اطلاعات دوره‌ها و رویدادها
                                    </p>

                                </div>

                                <div class="flex items-start gap-3">

                                    <span class="mt-1 shrink-0 text-[#FFD220]">
                                        ${icons.check}
                                    </span>

                                    <p
                                        class="font-estedad text-sm
                                        leading-8 text-white/85"
                                    >
                                        مشخص بودن مراحل ثبت‌نام و پیگیری
                                    </p>

                                </div>

                                <div class="flex items-start gap-3">

                                    <span class="mt-1 shrink-0 text-[#FFD220]">
                                        ${icons.check}
                                    </span>

                                    <p
                                        class="font-estedad text-sm
                                        leading-8 text-white/85"
                                    >
                                        مدیریت منظم‌تر برنامه‌ها برای برگزارکنندگان
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Values -->
        <section class=" py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-11 max-w-2xl">

                    <p class="mb-3 font-pelak text-sm text-blue1">
                        نگاه ما به دورچی
                    </p>

                    <h2
                        class="font-pelak text-2xl font-semibold
                        leading-relaxed md:text-3xl"
                    >
                        چیزی فراتر از یک فرم ثبت‌نام
                    </h2>

                    <p
                        class="mt-4 font-estedad text-sm
                        leading-8 text-gray-500"
                    >
                        دورچی فقط برای نمایش برنامه‌ها ساخته نشده.
                        هدف، ایجاد یک تجربه منظم برای کاربران
                        و برگزارکنندگان در مراحل مختلفه.
                    </p>

                </div>

                <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
                    ${values.map(valueCard).join("")}
                </div>

            </div>

        </section>


        <!-- What We Do -->
        <section class="py-20 md:py-24 bg-[#F7F9FE]">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="grid grid-cols-1 items-center gap-12
                    lg:grid-cols-12 lg:gap-20"
                >

                    <div class="lg:col-span-5">

                        <p class="mb-4 font-pelak text-sm text-blue1">
                            دورچی در عمل
                        </p>

                        <h2
                            class="font-pelak text-2xl font-semibold
                            leading-[1.8] md:text-3xl"
                        >
                            برای هر دو طرف ماجرا
                        </h2>

                        <p
                            class="mt-5 font-estedad text-sm
                            leading-9 text-gray-500"
                        >
                            یک طرف کسانی هستن که می‌خوان
                            در برنامه‌ای شرکت کنن؛ طرف دیگه
                            افرادی که مسئول برگزاری اون برنامه‌ان.
                            دورچی تلاش می‌کنه کار هر دو گروه
                            رو ساده‌تر کنه.
                        </p>

                        <a
                            href="${SERVICES_URL}"
                            class="mt-8 inline-flex min-h-12
                            items-center justify-center gap-2
                            rounded-xl border border-blue1/20
                            px-6 py-3 font-pelak text-sm text-blue1
                            transition hover:bg-blue2"
                        >
                            آشنایی با خدمات دورچی
                            ${icons.arrow}
                        </a>

                    </div>

                    <div class="lg:col-span-7">

                        <div
                            class="rounded-[26px] border
                            border-gray-200 bg-[#F7F9FE]
                            p-7 sm:p-9"
                        >

                            <div class="space-y-7">
                                ${features.map(featureRow).join("")}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Location -->
        <section id="location" class=" py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div class="mb-11 max-w-2xl">

                    <p class="mb-3 font-pelak text-sm text-blue1">
                        موقعیت مکانی
                    </p>

                    <h2
                        class="font-pelak text-2xl font-semibold
                        leading-relaxed md:text-3xl"
                    >
                        دورچی کجا فعالیت می‌کنه؟
                    </h2>

                    <p
                        class="mt-4 font-estedad text-sm
                        leading-8 text-gray-600"
                    >
                        محل فعالیت معرفی‌شده برای دورچی در
                        دانشگاه ملی مهارت دختران اصفهانه.
                        موقعیت دانشگاه رو می‌تونی روی نقشه بررسی کنی.
                    </p>

                </div>

                <div
                    class="overflow-hidden rounded-[28px]
                    border border-blue1/10 bg-white
                    shadow-[0_15px_45px_rgba(43,86,221,0.06)]"
                >

                    <div class="grid grid-cols-1 lg:grid-cols-12">

                        <!-- Location Information -->
                        <div
                            class="flex flex-col justify-between
                            bg-[#172B67] p-7 text-white
                            md:p-10 lg:col-span-4"
                        >

                            <div>

                                <div
                                    class="mb-9 flex h-14 w-14
                                    items-center justify-center
                                    rounded-2xl bg-white/15"
                                >
                                    ${icons.location}
                                </div>

                                <span
                                    class="font-pelak text-xs
                                    text-[#FFD220]"
                                >
                                    محل فعالیت دورچی
                                </span>

                                <h3
                                    class="mt-4 font-pelak text-xl
                                    font-semibold leading-[1.9]"
                                >
                                    دانشگاه ملی مهارت
                                    <br>
                                    دختران اصفهان
                                </h3>

                                <div class="my-8 h-px bg-white/15"></div>

                                <div class="space-y-6">

                                    <div>
                                        <span
                                            class="block font-pelak
                                            text-xs text-white/50"
                                        >
                                            شهر
                                        </span>

                                        <p
                                            class="mt-2 font-pelak
                                            text-sm font-medium"
                                        >
                                            اصفهان، ایران
                                        </p>
                                    </div>

                                    <div>
                                        <span
                                            class="block font-pelak
                                            text-xs text-white/50"
                                        >
                                            محل فعالیت
                                        </span>

                                        <p
                                            class="mt-2 font-pelak
                                            text-sm font-medium leading-8"
                                        >
                                            دانشگاه ملی مهارت دختران اصفهان
                                        </p>
                                    </div>

                                </div>

                            </div>

                            <div class="mt-10">

                                <a
                                    href="${MAP_DIRECTIONS_URL}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="inline-flex min-h-12 w-full
                                    items-center justify-center gap-3
                                    rounded-xl bg-white px-5 py-3
                                    font-pelak text-sm font-medium
                                    text-[#172B67] transition
                                    hover:bg-blue2"
                                >
                                    ${icons.compass}
                                    مشاهده مسیر روی نقشه
                                    ${icons.external}
                                </a>

                                <p
                                    class="mt-4 text-center
                                    font-estedad text-xs
                                    leading-7 text-white/45"
                                >
                                    نقشه در Google Maps باز می‌شود.
                                </p>

                            </div>

                        </div>

                        <!-- Interactive Map -->
                        <div
                            class="relative min-h-[390px]
                            overflow-hidden bg-[#E9EEF5]
                            lg:col-span-8 lg:min-h-[540px]"
                        >

                            <iframe
                                title="موقعیت دانشگاه ملی مهارت دختران اصفهان روی نقشه"
                                src="${MAP_EMBED_URL}"
                                class="absolute inset-0 h-full w-full"
                                style="border:0"
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade"
                                allowfullscreen
                            ></iframe>

                            <div
                                class="pointer-events-none absolute
                                bottom-5 right-5 left-5
                                sm:left-auto sm:max-w-[320px]"
                            >

                                <div
                                    class="flex items-center gap-3
                                    rounded-2xl border border-gray-200
                                    bg-white/95 p-4
                                    shadow-[0_12px_35px_rgba(15,23,42,0.12)]"
                                >

                                    <div
                                        class="flex h-11 w-11 shrink-0
                                        items-center justify-center
                                        rounded-xl bg-blue1 text-white"
                                    >
                                        ${icons.location}
                                    </div>

                                    <div class="min-w-0">

                                        <p
                                            class="font-pelak
                                            text-xs font-semibold
                                            leading-6 text-gray-900"
                                        >
                                            دانشگاه ملی مهارت دختران اصفهان
                                        </p>

                                        <p
                                            class="mt-1 font-estedad
                                            text-xs text-gray-500"
                                        >
                                            اصفهان، ایران
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>


        <!-- Final CTA -->
        <section class="py-20 md:py-24">

            <div class="site-container px-5 xl:px-0">

                <div
                    class="flex flex-col gap-8 rounded-[28px]
                    bg-blue1 px-7 py-12 text-white
                    md:flex-row md:items-center md:justify-between
                    md:px-12 md:py-14"
                >

                    <div class="max-w-2xl">

                        <h2
                            class="font-pelak text-xl font-semibold
                            leading-relaxed md:text-2xl"
                        >
                            تجربه بعدی‌ات رو با دورچی پیدا کن.
                        </h2>

                        <p
                            class="mt-4 font-estedad
                            text-sm leading-8 text-white/75"
                        >
                            دوره‌ها و رویدادهای موجود رو بررسی کن
                            و برنامه‌ای رو انتخاب کن که
                            با علاقه‌ات هماهنگه.
                        </p>

                    </div>

                    <a
                        href="${COURSES_URL}"
                        class="inline-flex min-h-12 shrink-0
                        items-center justify-center gap-2
                        self-start rounded-xl bg-white px-7 py-3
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

renderAboutPage();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();
