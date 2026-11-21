
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

const API_URL = "http://127.0.0.1:8000/api/programs/";

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

const container = document.querySelector("#program-details");

const params = new URLSearchParams(window.location.search);
const programId = params.get("id");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(date) {
    if (!date) return "مشخص نشده";

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date(date));
}

function formatTime(time) {
    if (!time) return "مشخص نشده";

    return time.slice(0, 5);
}

function formatPrice(price) {
    if (!price || Number(price) === 0) return "رایگان";

    return `${Number(price).toLocaleString("fa-IR")} تومان`;
}

function getProgramType(type) {
    return type === "course" ? "دوره آموزشی" : "رویداد";
}

function getMethod(method) {
    return method === "online" ? "آنلاین" : "حضوری";
}

function renderProgram(program) {
    const isCourse = program.type === "course";

    const image = program.image
        ? new URL(program.image, API_URL).href
        : null;

    const actionText = isCourse
        ? "ثبت‌نام در دوره"
        : "رزرو جایگاه";

    const category = program.category_name || "بدون دسته‌بندی";

    container.innerHTML = `

        <!-- Breadcrumb -->
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div class="flex items-center gap-2 font-pelak text-xs text-gray-400 sm:text-sm">

                <a
                    href="./courses.html"
                    class="transition-colors hover:text-blue1"
                >
                    دوره‌ها و رویدادها
                </a>

                <span class="text-gray-300">/</span>

                <span class="font-medium text-[#172B67]">
                    جزئیات برنامه
                </span>

            </div>

            <a
                href="./courses.html"
                class="inline-flex items-center gap-3 rounded-xl
                border border-[#C8D5ED] bg-white px-5 py-3
                font-pelak text-xs font-medium text-[#172B67]
                shadow-[0_3px_12px_rgba(23,43,103,0.04)]
                transition-all duration-200
                hover:border-blue1 hover:bg-blue2 hover:text-blue1"
            >
                بازگشت
                <span class="text-lg leading-none">←</span>
            </a>

        </div>


        <!-- Main Hero -->
        <section
            class="relative overflow-hidden rounded-[26px]
            border-2 border-[#D2DFF5] bg-blue2
            shadow-[0_12px_35px_rgba(23,43,103,0.06)]"
        >

            <div class="grid grid-cols-1 items-center gap-9 p-6 md:grid-cols-2 md:p-10 lg:gap-12">

                <!-- Introduction -->
                <div class="flex flex-col items-start">

                    <div class="mb-6 flex flex-wrap items-center gap-3">

                        <span
                            class="inline-flex items-center rounded-lg
                            border border-blue1 bg-blue1 px-4 py-2
                            font-pelak text-xs font-medium text-white
                            shadow-[0_4px_12px_rgba(43,86,221,0.15)]"
                        >
                            ${escapeHTML(getProgramType(program.type))}
                        </span>

                        <span
                            class="inline-flex items-center rounded-lg
                            border border-[#CAD8F2] bg-white px-4 py-2
                            font-pelak text-xs font-medium text-[#172B67]"
                        >
                            ${escapeHTML(category)}
                        </span>

                    </div>

                    <h1
                        class="mb-5 font-pelak text-2xl font-bold
                        leading-[1.9] text-[#172B67] md:text-3xl lg:text-4xl"
                    >
                        ${escapeHTML(program.title)}
                    </h1>

                    <p
                        class="mb-8 max-w-xl font-estedad text-sm
                        leading-9 text-[#52617C]"
                    >
                        ${escapeHTML(
                            program.description ||
                            "توضیحاتی برای این برنامه ثبت نشده است."
                        )}
                    </p>

                    <div class="flex flex-wrap gap-3">

                        <!-- Start Date -->
                        <div
                            class="min-w-[145px] rounded-xl
                            border border-[#C8D7F2] bg-white
                            px-5 py-4
                            shadow-[0_4px_14px_rgba(23,43,103,0.04)]"
                        >

                            <span
                                class="mb-2 block font-pelak
                                text-[11px] text-gray-500"
                            >
                                تاریخ شروع
                            </span>

                            <span
                                class="font-pelak text-sm
                                font-semibold text-[#172B67]"
                            >
                                ${formatDate(program.start_date)}
                            </span>

                        </div>

                        <!-- Start Time -->
                        <div
                            class="min-w-[145px] rounded-xl
                            border border-[#C8D7F2] bg-white
                            px-5 py-4
                            shadow-[0_4px_14px_rgba(23,43,103,0.04)]"
                        >

                            <span
                                class="mb-2 block font-pelak
                                text-[11px] text-gray-500"
                            >
                                ساعت شروع
                            </span>

                            <span
                                class="font-pelak text-sm
                                font-semibold text-[#172B67]"
                            >
                                ${formatTime(program.start_time)}
                            </span>

                        </div>

                    </div>

                </div>


                <!-- Program Image -->
                <div
                    class="relative min-h-[260px] overflow-hidden
                    rounded-[22px] border-2 border-white/70
                    bg-gradient-to-br from-blue1 to-[#172B67]
                    shadow-[0_14px_30px_rgba(23,43,103,0.14)]
                    md:min-h-[340px]"
                >

                    ${
                        image
                            ? `
                                <img
                                    src="${escapeHTML(image)}"
                                    alt="${escapeHTML(program.title)}"
                                    class="absolute inset-0 h-full w-full object-cover"
                                >
                            `
                            : `
                                <div
                                    class="absolute inset-0 flex flex-col
                                    items-center justify-center px-6
                                    text-center text-white"
                                >

                                    <span
                                        class="mb-5 flex h-20 w-20
                                        items-center justify-center
                                        rounded-2xl border border-white/20
                                        bg-white/10"
                                    >
                                        <svg
                                            width="38"
                                            height="38"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="1.5"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        >
                                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>
                                        </svg>
                                    </span>

                                    <span
                                        class="font-pelak text-xl
                                        font-semibold leading-9"
                                    >
                                        ${escapeHTML(category)}
                                    </span>

                                    <span
                                        class="mt-4 h-1 w-12
                                        rounded-full bg-[#FFD220]"
                                    ></span>

                                    <span
                                        class="mt-5 font-estedad
                                        text-xs text-white/70"
                                    >
                                        دورچی، مسیر یادگیری و تجربه
                                    </span>

                                </div>
                            `
                    }

                </div>

            </div>

        </section>


        <!-- Content and Registration -->
        <div class="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            <!-- Main Content -->
            <div class="space-y-8 lg:col-span-2">


                <!-- About Program -->
                <section
                    class="rounded-[22px] border-2 border-[#E0E8F6]
                    bg-white p-6
                    shadow-[0_5px_22px_rgba(23,43,103,0.035)]
                    transition-all duration-300
                    hover:border-[#C6D5F0]
                    hover:shadow-[0_10px_30px_rgba(23,43,103,0.06)]
                    md:p-8"
                >

                    <div class="mb-7 flex items-center gap-4">

                        <div
                            class="h-9 w-1.5 rounded-full bg-blue1"
                        ></div>

                        <h2
                            class="font-pelak text-lg
                            font-bold text-[#172B67] md:text-xl"
                        >
                            درباره برنامه
                        </h2>

                    </div>

                    <p
                        class="whitespace-pre-line break-words
                        font-estedad text-sm leading-[2.7]
                        text-gray-600"
                    >
                        ${escapeHTML(
                            program.description ||
                            "توضیحات بیشتری برای این برنامه ثبت نشده است."
                        )}
                    </p>

                </section>


                <!-- Program Information -->
                <section
                    class="rounded-[22px] border-2 border-[#E0E8F6]
                    bg-white p-6
                    shadow-[0_5px_22px_rgba(23,43,103,0.035)]
                    transition-all duration-300
                    hover:border-[#C6D5F0]
                    hover:shadow-[0_10px_30px_rgba(23,43,103,0.06)]
                    md:p-8"
                >

                    <div class="mb-7 flex items-center gap-4">

                        <div
                            class="h-9 w-1.5 rounded-full bg-blue1"
                        ></div>

                        <h2
                            class="font-pelak text-lg
                            font-bold text-[#172B67] md:text-xl"
                        >
                            اطلاعات برنامه
                        </h2>

                    </div>

                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <!-- Method -->
                        <div
                            class="rounded-xl border border-[#D2DFF5]
                            bg-[#F4F7FF] p-5
                            transition-all duration-200
                            hover:border-[#AFC4F1]
                            hover:bg-[#EAF0FF]"
                        >

                            <span
                                class="mb-3 block font-pelak
                                text-xs text-gray-500"
                            >
                                نوع برگزاری
                            </span>

                            <span
                                class="font-pelak text-sm
                                font-semibold text-[#172B67]"
                            >
                                ${escapeHTML(getMethod(program.method))}
                            </span>

                        </div>

                        <!-- End Date -->
                        <div
                            class="rounded-xl border border-[#D2DFF5]
                            bg-[#F4F7FF] p-5
                            transition-all duration-200
                            hover:border-[#AFC4F1]
                            hover:bg-[#EAF0FF]"
                        >

                            <span
                                class="mb-3 block font-pelak
                                text-xs text-gray-500"
                            >
                                تاریخ پایان
                            </span>

                            <span
                                class="font-pelak text-sm
                                font-semibold text-[#172B67]"
                            >
                                ${formatDate(program.end_date)}
                            </span>

                        </div>

                        <!-- Location -->
                        <div
                            class="rounded-xl border border-[#D2DFF5]
                            bg-[#F4F7FF] p-5
                            transition-all duration-200
                            hover:border-[#AFC4F1]
                            hover:bg-[#EAF0FF]"
                        >

                            <span
                                class="mb-3 block font-pelak
                                text-xs text-gray-500"
                            >
                                محل برگزاری
                            </span>

                            <span
                                class="break-words font-pelak text-sm
                                font-semibold leading-8 text-[#172B67]"
                            >
                                ${escapeHTML(
                                    program.location || "مشخص نشده"
                                )}
                            </span>

                        </div>

                        <!-- Capacity -->
                        <div
                            class="rounded-xl border border-[#D2DFF5]
                            bg-[#F4F7FF] p-5
                            transition-all duration-200
                            hover:border-[#AFC4F1]
                            hover:bg-[#EAF0FF]"
                        >

                            <span
                                class="mb-3 block font-pelak
                                text-xs text-gray-500"
                            >
                                ظرفیت کل
                            </span>

                            <span
                                class="font-pelak text-sm
                                font-semibold text-[#172B67]"
                            >
                                ${
                                    program.capacity
                                        ? `${Number(program.capacity).toLocaleString("fa-IR")} نفر`
                                        : "مشخص نشده"
                                }
                            </span>

                        </div>

                    </div>

                </section>


                <!-- Organizer -->
                <section
                    class="rounded-[22px] border-2 border-[#E0E8F6]
                    bg-white p-6
                    shadow-[0_5px_22px_rgba(23,43,103,0.035)]
                    transition-all duration-300
                    hover:border-[#C6D5F0]
                    hover:shadow-[0_10px_30px_rgba(23,43,103,0.06)]
                    md:p-8"
                >

                    <div class="mb-7 flex items-center gap-4">

                        <div
                            class="h-9 w-1.5 rounded-full bg-blue1"
                        ></div>

                        <h2
                            class="font-pelak text-lg
                            font-bold text-[#172B67] md:text-xl"
                        >
                            برگزارکننده
                        </h2>

                    </div>

                    <div
                        class="flex items-center gap-4 rounded-xl
                        border border-[#D2DFF5]
                        bg-[#F4F7FF] p-5"
                    >

                        <div
                            class="flex h-12 w-12 shrink-0
                            items-center justify-center
                            rounded-xl border border-[#CAD8F5]
                            bg-white text-blue1"
                        >

                            <svg
                                width="23"
                                height="23"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <circle cx="12" cy="8" r="4"/>
                                <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
                            </svg>

                        </div>

                        <div class="min-w-0">

                            <span
                                class="mb-2 block font-pelak
                                text-xs text-gray-500"
                            >
                                برگزارکننده این برنامه
                            </span>

                            <span
                                class="break-words font-pelak
                                text-sm font-semibold
                                leading-8 text-[#172B67]"
                            >
                                ${escapeHTML(
                                    program.organizer || "مشخص نشده"
                                )}
                            </span>

                        </div>

                    </div>

                </section>

            </div>


            <!-- Registration Sidebar -->
            <aside class="lg:sticky lg:top-8">

                <div
                    class="overflow-hidden rounded-[22px]
                    border-2 border-[#C6D5F0] bg-white
                    shadow-[0_12px_35px_rgba(23,43,103,0.10)]"
                >

                    <!-- Price -->
                    <div
                        class="border-b-[3px] border-[#4269E5]
                        bg-[#172B67] p-7 text-white"
                    >

                        <span
                            class="font-pelak text-xs
                            font-medium text-white/70"
                        >
                            هزینه شرکت در برنامه
                        </span>

                        <div class="mt-4">

                            <span
                                class="font-pelak text-2xl
                                font-bold leading-relaxed md:text-3xl"
                            >
                                ${escapeHTML(formatPrice(program.price))}
                            </span>

                        </div>

                    </div>

                    <!-- Details -->
                    <div class="space-y-5 p-6 md:p-7">

                        <div class="flex items-start justify-between gap-4">

                            <span
                                class="shrink-0 font-estedad
                                text-xs text-gray-500"
                            >
                                شروع برنامه
                            </span>

                            <span
                                class="text-left font-estedad text-xs
                                font-semibold leading-7 text-[#172B67]"
                            >
                                ${formatDate(program.start_date)}
                            </span>

                        </div>

                        <div class="h-px bg-[#E2EAF6]"></div>

                        <div class="flex items-start justify-between gap-4">

                            <span
                                class="shrink-0 font-estedad
                                text-xs text-gray-500"
                            >
                                شروع ثبت‌نام
                            </span>

                            <span
                                class="text-left font-estedad text-xs
                                font-semibold leading-7 text-[#172B67]"
                            >
                                ${formatDate(program.registration_start)}
                            </span>

                        </div>

                        <div class="h-px bg-[#E2EAF6]"></div>

                        <div class="flex items-start justify-between gap-4">

                            <span
                                class="shrink-0 font-estedad
                                text-xs text-gray-500"
                            >
                                پایان ثبت‌نام
                            </span>

                            <span
                                class="text-left font-estedad text-xs
                                font-semibold leading-7 text-[#172B67]"
                            >
                                ${formatDate(program.registration_end)}
                            </span>

                        </div>

                        <div class="h-px bg-[#E2EAF6]"></div>

                        <div class="flex items-start justify-between gap-4">

                            <span
                                class="shrink-0 font-estedad
                                text-xs text-gray-500"
                            >
                                شیوه برگزاری
                            </span>

                            <span
                                class="text-left font-estedad text-xs
                                font-semibold leading-7 text-[#172B67]"
                            >
                                ${escapeHTML(getMethod(program.method))}
                            </span>

                        </div>

                        <!-- Registration Button -->
                        <button
                            id="program-action"
                            type="button"
                            class="mt-4 flex min-h-[56px] w-full
                            items-center justify-center gap-2
                            rounded-xl border border-[#2148C5]
                            bg-blue1 px-5 py-4
                            font-pelak text-sm font-semibold text-white
                            shadow-[0_7px_18px_rgba(43,86,221,0.22)]
                            transition-all duration-200
                            hover:-translate-y-0.5
                            hover:bg-[#2148C5]
                            hover:shadow-[0_10px_25px_rgba(43,86,221,0.28)]
                            focus-visible:outline
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-blue1"
                        >
                            ${actionText}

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
                                <path d="M19 12H5"/>
                                <path d="m12 19-7-7 7-7"/>
                            </svg>

                        </button>

                        <p
                            id="program-action-message"
                            class="hidden rounded-xl border
                            border-[#D2DFF5] bg-blue2 p-3
                            text-center font-estedad
                            text-xs leading-7 text-gray-600"
                        ></p>

                        <p
                            class="text-center font-estedad
                            text-xs leading-7 text-gray-400"
                        >
                            برای شرکت در این برنامه، از طریق دکمه بالا اقدام کنید.
                        </p>

                    </div>

                </div>

            </aside>

        </div>
    `;

    document.querySelector("#program-action").addEventListener("click", () => {
        window.location.href = `./reservation.html?id=${program.id}`;
    });
}

async function loadProgram() {
    if (!programId) {
        container.innerHTML = `
            <div class="py-32 text-center">

                <h2 class="mb-4 font-pelak text-xl font-bold text-gray-800">
                    برنامه موردنظر پیدا نشد
                </h2>

                <a
                    href="./courses.html"
                    class="font-pelak text-sm text-blue1"
                >
                    بازگشت به دوره‌ها و رویدادها
                </a>

            </div>
        `;
        return;
    }

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("خطا در دریافت اطلاعات");
        }

        const data = await response.json();

        const programs = Array.isArray(data)
            ? data
            : data.results || [];

        const program = programs.find(
            item => String(item.id) === String(programId)
        );

        if (!program) {
            throw new Error("برنامه موردنظر پیدا نشد");
        }

        renderProgram(program);

        document.title = `${program.title} | دورچی`;

    } catch (error) {
        container.innerHTML = `
            <div class="py-32 text-center">

                <h2 class="mb-4 font-pelak text-xl font-bold text-gray-800">
                    دریافت اطلاعات برنامه با مشکل مواجه شد
                </h2>

                <p class="mb-6 font-estedad text-sm text-gray-500">
                    ${escapeHTML(error.message)}
                </p>

                <a
                    href="./courses.html"
                    class="font-pelak text-sm text-blue1"
                >
                    بازگشت به دوره‌ها و رویدادها
                </a>

            </div>
        `;
    }
}

loadProgram();

document.body.insertAdjacentHTML(
    "beforeend",
    supportWidget()
);

initSupportWidget();
