
import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    reservationForm,
    initReservationForm
} from "../components/reservationForm.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

const API_URL = "http://127.0.0.1:8000/api/programs/";
const MY_COURSES_URL = "/src/pages/dashboard.html?page=myCourses";

const container = document.querySelector("#reservation-container");

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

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

// جلوگیری از گیرکردن دائمی درخواست‌ها
async function fetchWithTimeout(url, options = {}, timeout = 10000) {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, timeout);

    try {
        return await fetch(url, {
            ...options,
            signal: controller.signal
        });
    } finally {
        clearTimeout(timer);
    }
}

function showError(title, description = "") {
    if (!container) return;

    container.innerHTML = `
        <div class="mx-auto max-w-xl py-24 text-center">

            <div class="rounded-[22px] border-2 border-[#D7E2F5]
                        bg-white px-6 py-12
                        shadow-[0_10px_30px_rgba(23,43,103,0.06)]">

                <div class="mx-auto mb-6 flex h-16 w-16
                            items-center justify-center rounded-full
                            bg-red-50 text-2xl text-red-500">
                    !
                </div>

                <h2 class="mb-4 font-pelak text-xl font-bold text-[#172B67]">
                    ${escapeHTML(title)}
                </h2>

                ${
                    description
                        ? `
                            <p class="mb-7 font-estedad text-sm
                                      leading-8 text-gray-500">
                                ${escapeHTML(description)}
                            </p>
                        `
                        : ""
                }

                <a href="./courses.html"
                   class="inline-flex rounded-xl bg-blue1 px-6 py-3
                          font-pelak text-sm text-white
                          transition hover:opacity-90">
                    بازگشت به دوره‌ها و رویدادها
                </a>

            </div>

        </div>
    `;
}

function showRegistrationResult(program, alreadyRegistered = false) {
    const isCourse = program.type === "course";
    const programType = isCourse ? "دوره" : "رویداد";

    const title = alreadyRegistered
        ? "شما قبلاً ثبت‌نام کرده‌اید"
        : isCourse
            ? "ثبت‌نام شما با موفقیت انجام شد"
            : "رزرو شما با موفقیت انجام شد";

    const description = alreadyRegistered
        ? `شما قبلاً در ${programType} موردنظر ثبت‌نام کرده‌اید و اطلاعات آن در حساب کاربری شما موجود است.`
        : `درخواست شما برای شرکت در این ${programType} با موفقیت ثبت شد و اطلاعات آن در حساب کاربری شما قابل مشاهده است.`;

    container.innerHTML = `
        <section class="mx-auto max-w-2xl py-16 text-center">

            <div class="rounded-[24px] border-2 border-[#D2DFF5]
                        bg-white px-6 py-12
                        shadow-[0_12px_35px_rgba(23,43,103,0.08)]
                        md:px-12">

                <div class="mx-auto mb-7 flex h-20 w-20
                            items-center justify-center rounded-full bg-green-50">

                    <div class="flex h-12 w-12 items-center justify-center
                                rounded-full bg-green-100
                                text-2xl text-green-600">
                        ✓
                    </div>

                </div>

                <h1 class="mb-4 font-pelak text-xl font-bold
                           text-[#172B67] md:text-2xl">
                    ${escapeHTML(title)}
                </h1>

                <p class="mx-auto mb-8 max-w-lg font-estedad
                          text-sm leading-8 text-gray-500">
                    ${escapeHTML(description)}
                </p>

                <div class="mb-8 rounded-2xl border border-[#D2DFF5]
                            bg-[#F4F7FF] p-6 text-right">

                    <span class="mb-3 block font-pelak text-xs text-gray-500">
                        ${isCourse ? "دوره ثبت‌شده" : "رویداد رزروشده"}
                    </span>

                    <h2 class="font-pelak text-base font-semibold
                               leading-8 text-[#172B67]">
                        ${escapeHTML(program.title)}
                    </h2>

                </div>

                <div class="flex flex-col justify-center gap-3 sm:flex-row">

                    <a href="${MY_COURSES_URL}"
                       class="inline-flex items-center justify-center
                              rounded-xl bg-blue1 px-7 py-3.5
                              font-pelak text-sm font-medium text-white
                              shadow-[0_6px_16px_rgba(43,86,221,0.18)]
                              transition hover:bg-[#2148C5]">
                        مشاهده دوره‌های من
                    </a>

                    <a href="./program-details.html?id=${encodeURIComponent(program.id)}"
                       class="inline-flex items-center justify-center
                              rounded-xl border border-[#C8D7F2]
                              px-7 py-3.5 font-pelak text-sm
                              text-[#172B67] transition hover:bg-blue2">
                        مشاهده جزئیات برنامه
                    </a>

                </div>

            </div>

            <a href="./courses.html"
               class="mt-7 inline-flex font-pelak text-sm
                      text-gray-500 transition hover:text-blue1">
                بازگشت به دوره‌ها و رویدادها
            </a>

        </section>
    `;

    document.title = `وضعیت ثبت‌نام ${program.title} | دورچی`;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function getUserRegistration(id) {
    const token = localStorage.getItem("token");

    if (!token) return null;

    const response = await fetchWithTimeout(
        `${API_URL}my-registrations/`,
        {
            headers: {
                Authorization: `Token ${token}`
            }
        }
    );

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error("بررسی وضعیت ثبت‌نام با مشکل مواجه شد.");
    }

    const data = await response.json();

    const registrations = Array.isArray(data)
        ? data
        : data.results || [];

    return registrations.find(item =>
        String(item.program?.id) === String(id) &&
        item.status === "registered"
    ) || null;
}

async function loadProgram() {
    if (!container) {
        console.error("Reservation container not found.");
        return;
    }

    if (!programId) {
        showError("برنامه موردنظر پیدا نشد");
        return;
    }

    try {
        const response = await fetchWithTimeout(API_URL);

        if (!response.ok) {
            throw new Error("دریافت اطلاعات برنامه با مشکل مواجه شد.");
        }

        const data = await response.json();

        const programs = Array.isArray(data)
            ? data
            : data.results || [];

        const program = programs.find(
            item => String(item.id) === String(programId)
        );

        if (!program) {
            showError("برنامه موردنظر پیدا نشد");
            return;
        }

        if (program.status !== "approved") {
            showError("این برنامه در حال حاضر قابل ثبت‌نام نیست.");
            return;
        }

        // بررسی ثبت‌نام قبلی
        let existingRegistration = null;

        try {
            existingRegistration = await getUserRegistration(programId);
        } catch (error) {
            console.warn(
                "Could not check previous registration:",
                error
            );
        }

        if (existingRegistration) {
            showRegistrationResult(program, true);
            return;
        }

        // نمایش فرم
        container.innerHTML = reservationForm(program);

        initReservationForm({
            onSuccess: () => {
                showRegistrationResult(program, false);
            }
        });

        document.title = `ثبت‌نام و رزرو ${program.title} | دورچی`;

    } catch (error) {
        console.error("Reservation error:", error);

        const description = error.name === "AbortError"
            ? "زمان پاسخ‌گویی سرور به پایان رسید. اتصال بک‌اند را بررسی کنید."
            : error.message;

        showError(
            "دریافت اطلاعات برنامه با مشکل مواجه شد",
            description
        );
    }
}

loadProgram();

// پشتیبانی
document.body.insertAdjacentHTML("beforeend", supportWidget());
initSupportWidget();
