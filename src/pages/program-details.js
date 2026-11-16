
import "../style.css";
import { header } from "../components/header.js";
import { footer } from "../components/footer.js";

const API_URL = "http://127.0.0.1:8000/api/programs/";

document.querySelector("#header").innerHTML = header();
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
        <div class="mb-8 flex items-center justify-between">
            <div class="flex items-center gap-2 font-pelak text-sm text-gray-400">
                <a href="./courses.html" class="transition hover:text-blue1">
                    دوره‌ها و رویدادها
                </a>
                <span>/</span>
                <span class="text-gray-700">جزئیات برنامه</span>
            </div>

            <a href="./courses.html"
               class="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 font-pelak text-sm text-gray-600 transition hover:border-blue1 hover:text-blue1">
                <span>بازگشت</span>
                <span>←</span>
            </a>
        </div>

        <section class="overflow-hidden rounded-[28px] border border-gray-200 bg-blue2">

            <div class="grid grid-cols-1 items-center gap-8 p-6 md:grid-cols-2 md:p-10">

                <div class="flex flex-col items-start">

                    <div class="mb-6 flex flex-wrap items-center gap-3">
                        <span class="rounded-lg bg-blue1 px-4 py-2 font-pelak text-xs text-white">
                            ${escapeHTML(getProgramType(program.type))}
                        </span>

                        <span class="rounded-lg bg-white px-4 py-2 font-pelak text-xs text-gray-600">
                            ${escapeHTML(category)}
                        </span>
                    </div>

                    <h1 class="mb-5 font-pelak text-2xl font-bold leading-relaxed text-gray-900 md:text-4xl">
                        ${escapeHTML(program.title)}
                    </h1>

                    <p class="mb-8 max-w-xl font-estedad text-sm leading-8 text-gray-500">
                        ${escapeHTML(program.description || "توضیحاتی برای این برنامه ثبت نشده است.")}
                    </p>

                    <div class="flex flex-wrap gap-3">

                        <div class="rounded-xl bg-white px-4 py-3">
                            <span class="block mb-1 font-pelak text-xs text-gray-400">
                                تاریخ شروع
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatDate(program.start_date)}
                            </span>
                        </div>

                        <div class="rounded-xl bg-white px-4 py-3">
                            <span class="block mb-1 font-pelak text-xs text-gray-400">
                                ساعت شروع
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatTime(program.start_time)}
                            </span>
                        </div>

                    </div>
                </div>

                <div class="relative min-h-[260px] overflow-hidden rounded-2xl bg-gradient-to-br from-blue1 to-blue2 md:min-h-[340px]">

                    ${
                        image
                        ? `<img src="${escapeHTML(image)}"
                               alt="${escapeHTML(program.title)}"
                               class="absolute inset-0 h-full w-full object-cover">`
                        : `
                            <div class="absolute inset-0 flex flex-col items-center justify-center text-white">
                                <span class="mb-4 text-6xl opacity-80">✦</span>
                                <span class="font-pelak text-lg font-medium">
                                    ${escapeHTML(category)}
                                </span>
                                <span class="mt-2 font-estedad text-sm text-white/70">
                                    دورچی، مسیر یادگیری و تجربه
                                </span>
                            </div>
                        `
                    }

                </div>

            </div>
        </section>

        <div class="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            <div class="space-y-8 lg:col-span-2">

                <section class="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">

                    <div class="mb-6 flex items-center gap-3">
                        <div class="h-10 w-1.5 rounded-full bg-blue1"></div>
                        <h2 class="font-pelak text-xl font-bold text-gray-900">
                            درباره برنامه
                        </h2>
                    </div>

                    <p class="whitespace-pre-line font-estedad text-sm leading-9 text-gray-600">
                        ${escapeHTML(program.description || "توضیحات بیشتری برای این برنامه ثبت نشده است.")}
                    </p>

                </section>

                <section class="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">

                    <div class="mb-6 flex items-center gap-3">
                        <div class="h-10 w-1.5 rounded-full bg-blue1"></div>
                        <h2 class="font-pelak text-xl font-bold text-gray-900">
                            اطلاعات برنامه
                        </h2>
                    </div>

                    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div class="rounded-xl bg-blue2 p-5">
                            <span class="mb-2 block font-pelak text-xs text-gray-400">
                                نوع برگزاری
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${escapeHTML(getMethod(program.method))}
                            </span>
                        </div>

                        <div class="rounded-xl bg-blue2 p-5">
                            <span class="mb-2 block font-pelak text-xs text-gray-400">
                                تاریخ پایان
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatDate(program.end_date)}
                            </span>
                        </div>

                        <div class="rounded-xl bg-blue2 p-5">
                            <span class="mb-2 block font-pelak text-xs text-gray-400">
                                محل برگزاری
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${escapeHTML(program.location || "مشخص نشده")}
                            </span>
                        </div>

                        <div class="rounded-xl bg-blue2 p-5">
                            <span class="mb-2 block font-pelak text-xs text-gray-400">
                                ظرفیت کل
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${program.capacity ? `${Number(program.capacity).toLocaleString("fa-IR")} نفر` : "مشخص نشده"}
                            </span>
                        </div>

                    </div>

                </section>

                <section class="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">

                    <div class="mb-6 flex items-center gap-3">
                        <div class="h-10 w-1.5 rounded-full bg-blue1"></div>
                        <h2 class="font-pelak text-xl font-bold text-gray-900">
                            برگزارکننده
                        </h2>
                    </div>

                    <div class="flex items-center justify-between gap-4 rounded-xl bg-blue2 p-5">

                        <div>
                            <span class="mb-2 block font-pelak text-xs text-gray-400">
                                برگزارکننده این برنامه
                            </span>
                            <span class="font-pelak text-sm font-semibold text-gray-800">
                                ${escapeHTML(program.organizer || "مشخص نشده")}
                            </span>
                        </div>

                        <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white font-pelak text-xl text-blue1">
                            D
                        </div>

                    </div>

                </section>

            </div>

            <aside class="lg:sticky lg:top-8">

                <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                    <div class="bg-blue1 p-6 text-white">
                        <span class="font-pelak text-sm text-white/80">
                            هزینه شرکت در برنامه
                        </span>

                        <div class="mt-3 flex items-center gap-2">
                            <span class="font-pelak text-3xl font-bold">
                                ${escapeHTML(formatPrice(program.price))}
                            </span>
                        </div>
                    </div>

                    <div class="space-y-5 p-6">

                        <div class="flex items-center justify-between gap-3">
                            <span class="font-pelak text-sm text-gray-400">
                                شروع برنامه
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatDate(program.start_date)}
                            </span>
                        </div>

                        <div class="h-px bg-gray-100"></div>

                        <div class="flex items-center justify-between gap-3">
                            <span class="font-pelak text-sm text-gray-400">
                                شروع ثبت‌نام
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatDate(program.registration_start)}
                            </span>
                        </div>

                        <div class="h-px bg-gray-100"></div>

                        <div class="flex items-center justify-between gap-3">
                            <span class="font-pelak text-sm text-gray-400">
                                پایان ثبت‌نام
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${formatDate(program.registration_end)}
                            </span>
                        </div>

                        <div class="h-px bg-gray-100"></div>

                        <div class="flex items-center justify-between gap-3">
                            <span class="font-pelak text-sm text-gray-400">
                                شیوه برگزاری
                            </span>
                            <span class="font-pelak text-sm font-medium text-gray-800">
                                ${escapeHTML(getMethod(program.method))}
                            </span>
                        </div>

                        <button
                            id="program-action"
                            class="mt-3 w-full rounded-xl bg-blue1 px-5 py-4 font-pelak text-sm font-medium text-white transition hover:opacity-90">
                            ${actionText}
                        </button>

                        <p id="program-action-message"
                           class="hidden rounded-xl bg-blue2 p-3 text-center font-estedad text-xs leading-6 text-gray-600">
                        </p>

                        <p class="text-center font-estedad text-xs leading-6 text-gray-400">
                            برای شرکت در این برنامه، از طریق دکمه بالا اقدام کنید.
                        </p>

                    </div>
                </div>

            </aside>

        </div>
    `;

    document.querySelector("#program-action").addEventListener("click", () => {
        const message = document.querySelector("#program-action-message");

        message.textContent = "فرایند ثبت‌نام و رزرو این برنامه در مرحله بعد به سامانه متصل خواهد شد.";
        message.classList.remove("hidden");
    });
}

async function loadProgram() {
    if (!programId) {
        container.innerHTML = `
            <div class="py-32 text-center">
                <h2 class="mb-4 font-pelak text-xl font-bold text-gray-800">
                    برنامه موردنظر پیدا نشد
                </h2>
                <a href="./courses.html" class="font-pelak text-sm text-blue1">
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
        const programs = Array.isArray(data) ? data : data.results || [];

        const program = programs.find(item => String(item.id) === String(programId));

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
                <a href="./courses.html" class="font-pelak text-sm text-blue1">
                    بازگشت به دوره‌ها و رویدادها
                </a>
            </div>
        `;
    }
}

loadProgram();
