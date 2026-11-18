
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

function showAlreadyRegistered(program) {
    container.innerHTML = `
        <div class="mx-auto max-w-2xl py-28 text-center">

            <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-2xl text-green-600">
                ✓
            </div>

            <h2 class="mb-4 font-pelak text-xl font-bold text-gray-800">
                قبلاً در این برنامه ثبت‌نام کرده‌اید
            </h2>

            <p class="mb-8 font-estedad text-sm leading-8 text-gray-500">
                ثبت‌نام شما برای
                <span class="font-bold text-gray-700">
                    ${escapeHTML(program.title)}
                </span>
                با موفقیت ثبت شده است. برای مشاهده اطلاعات ثبت‌نام خود می‌توانید به بخش دوره‌های من مراجعه کنید.
            </p>

            <div class="flex flex-wrap justify-center gap-3">
                <a href="../pages/dashboard.html"
                   class="rounded-xl bg-blue1 px-6 py-3 font-pelak text-sm text-white transition hover:opacity-90">
                    مشاهده دوره‌های من
                </a>

                <a href="./courses.html"
                   class="rounded-xl border border-gray-200 px-6 py-3 font-pelak text-sm text-gray-600 transition hover:bg-gray-50">
                    بازگشت به برنامه‌ها
                </a>
            </div>

        </div>
    `;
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
            showAlreadyRegistered(program);
            document.title = `وضعیت ثبت‌نام ${program.title} | دورچی`;
            return;
        }

        container.innerHTML = reservationForm(program);

        initReservationForm();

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
