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

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

const container = document.querySelector("#reservation-container");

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

function showError(title, description = "") {
    container.innerHTML = `
        <div class="py-32 text-center">
            <div class="mb-5 text-5xl text-gray-300">!</div>

            <h2 class="mb-4 font-pelak text-xl font-bold text-gray-800">
                ${escapeHTML(title)}
            </h2>

            ${
                description
                    ? `
                        <p class="mb-6 font-estedad text-sm leading-7 text-gray-500">
                            ${escapeHTML(description)}
                        </p>
                    `
                    : ""
            }

            <a href="./courses.html"
               class="inline-flex rounded-xl bg-blue1 px-6 py-3 font-pelak text-sm text-white transition hover:opacity-90">
                بازگشت به دوره‌ها و رویدادها
            </a>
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
        <section class="mx-auto max-w-2xl py-20 text-center">

            <div class="rounded-3xl border border-gray-100 bg-white px-6 py-12 shadow-sm md:px-12">

                <div class="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
                        ✓
                    </div>
                </div>

                <h1 class="mb-4 font-pelak text-xl font-bold text-gray-900 md:text-2xl">
                    ${title}
                </h1>

                <p class="mx-auto mb-8 max-w-lg font-estedad text-sm leading-8 text-gray-500">
                    ${escapeHTML(description)}
                </p>

                <div class="mb-8 rounded-2xl border border-gray-100 bg-gray-50 p-6 text-right">

                    <span class="mb-3 block font-pelak text-xs text-gray-400">
                        ${isCourse ? "دوره ثبت‌شده" : "رویداد رزروشده"}
                    </span>

                    <h2 class="font-pelak text-base font-semibold leading-8 text-gray-800">
                        ${escapeHTML(program.title)}
                    </h2>

                </div>

                <div class="flex flex-col justify-center gap-3 sm:flex-row">

                    <a
                        href="${MY_COURSES_URL}"
                        class="inline-flex items-center justify-center rounded-xl bg-blue1 px-7 py-3.5 font-pelak text-sm font-medium text-white transition hover:opacity-90"
                    >
                        مشاهده دوره‌های من
                    </a>

                    <a
                        href="./program-details.html?id=${encodeURIComponent(program.id)}"
                        class="inline-flex items-center justify-center rounded-xl border border-gray-200 px-7 py-3.5 font-pelak text-sm text-gray-600 transition hover:bg-gray-50"
                    >
                        مشاهده جزئیات برنامه
                    </a>

                </div>

            </div>

            <a
                href="./courses.html"
                class="mt-7 inline-flex font-pelak text-sm text-gray-500 transition hover:text-blue1"
            >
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

async function getUserRegistration(programId) {
    const token = localStorage.getItem("token");

    if (!token) {
        return null;
    }

    const response = await fetch(`${API_URL}my-registrations/`, {
        headers: {
            "Authorization": `Token ${token}`
        }
    });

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
        String(item.program?.id) === String(programId) &&
        item.status === "registered"
    );
}

async function loadProgram() {
    if (!programId) {
        showError("برنامه موردنظر پیدا نشد");
        return;
    }

    try {
        const response = await fetch(API_URL);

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

        const existingRegistration = await getUserRegistration(programId);

        if (existingRegistration) {
            showRegistrationResult(program, true);
            return;
        }

        container.innerHTML = reservationForm(program);

        initReservationForm({
            onSuccess: () => {
                showRegistrationResult(program, false);
            }
        });

        document.title = `ثبت‌نام و رزرو ${program.title} | دورچی`;

    } catch (error) {
        showError(
            "دریافت اطلاعات برنامه با مشکل مواجه شد",
            error.message
        );

        console.error("Reservation error:", error);
    }
}

loadProgram();

document.body.insertAdjacentHTML("beforeend", supportWidget());
initSupportWidget();