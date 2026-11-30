import "../style.css";

import { header, initHeader } from "../components/header.js";
import { footer } from "../components/footer.js";

import {
    supportWidget,
    initSupportWidget
} from "../components/support/supportWidget.js";

const contactPage = document.querySelector("#contact-page");

document.querySelector("#header").innerHTML = header();
initHeader();

document.querySelector("#footer").innerHTML = footer();

contactPage.innerHTML = `
    <section class="site-container py-16 md:py-24">

        <div class="max-w-2xl mb-16">
            <h1 class="font-pelak font-semibold text-3xl md:text-5xl leading-relaxed text-[#172B67]">
                تماس با ما
            </h1>

            <p class="font-estedad text-gray-500 text-base md:text-lg leading-9 mt-4">
                سوالی داری یا نیاز به راهنمایی داری؟
                از طریق فرم زیر یا پشتیبانی با ما در ارتباط باش.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            <!-- Contact information -->
            <div>
                <h2 class="font-pelak text-xl text-gray-900 mb-8">
                    راه‌های ارتباطی
                </h2>

                <div class="space-y-7">

                    <div class="border-b border-gray-100 pb-6">
                        <p class="font-estedad text-sm text-gray-400 mb-2">
                            ایمیل
                        </p>
                        <p class="font-estedad text-gray-700">

                        info@dorchi.ir

                        </p>
                    </div>

                    <div class="border-b border-gray-100 pb-6">
                        <p class="font-estedad text-sm text-gray-400 mb-2">
                            شماره تماس
                        </p>
                        <p class="font-estedad text-gray-700">

                        09123456789

                        </p>
                    </div>

                    <div class="pb-6">
                        <p class="font-estedad text-sm text-gray-400 mb-2">
                            نشانی
                        </p>
                        <p class="font-estedad text-gray-700">

                        دانشگاه ملی مهارت دختران اصفهان

                        </p>
                    </div>

                </div>

                <div class="mt-8">
                    <p class="font-estedad text-gray-500 text-sm mb-4">
                        برای دریافت پاسخ سریع‌تر می‌توانی با پشتیبانی گفتگو کنی.
                    </p>

                    <button
                        id="contact-support-button"
                        type="button"
                        class="font-estedad text-blue1 hover:text-blue2 transition-colors"
                    >
                        گفتگو با پشتیبانی
                    </button>
                </div>
            </div>

            <!-- Contact form -->
            <div>
                <h2 class="font-pelak text-xl text-gray-900 mb-8">
                    ارسال پیام
                </h2>

                <form id="contact-form" novalidate>

                    <div class="mb-6">
                        <label
                            for="contact-name"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            نام و نام خانوادگی
                        </label>

                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            placeholder="نام خود را وارد کنید"
                            class="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-blue1 font-estedad text-sm transition-colors"
                        >

                        <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                    </div>

                    <div class="mb-6">
                        <label
                            for="contact-email"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            ایمیل
                        </label>

                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            placeholder="example@email.com"
                            class="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-blue1 font-estedad text-sm transition-colors"
                        >

                        <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                    </div>

                    <div class="mb-6">
                        <label
                            for="contact-subject"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            موضوع پیام
                        </label>

                        <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            placeholder="موضوع پیام"
                            class="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-blue1 font-estedad text-sm transition-colors"
                        >

                        <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                    </div>

                    <div class="mb-6">
                        <label
                            for="contact-message"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            متن پیام
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            rows="5"
                            placeholder="پیام خود را بنویسید..."
                            class="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-blue1 font-estedad text-sm resize-y transition-colors"
                        ></textarea>

                        <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                    </div>

                    <button
                        type="submit"
                        class="w-full h-12 rounded-lg bg-blue1 hover:bg-blue2 text-white font-estedad transition-colors"
                    >
                        ارسال پیام
                    </button>

                    <p
                        id="contact-form-status"
                        class="font-estedad text-sm mt-4 hidden"
                    ></p>

                </form>
            </div>

        </div>
    </section>
`;


// Support widget
document.body.insertAdjacentHTML("beforeend", supportWidget());
initSupportWidget();


// Open support chat
function openSupport() {
    const supportWindow = document.querySelector("#support-window");

    if (!supportWindow) return;

    if (!supportWindow.classList.contains("hidden")) return;

    const toggleButton = document.querySelector(
        "#support-toggle, #support-button, #support-widget-button"
    );

    toggleButton?.click();
}

document
    .querySelector("#contact-support-button")
    .addEventListener("click", openSupport);


// Form validation
const form = document.querySelector("#contact-form");
const status = document.querySelector("#contact-form-status");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [
        {
            input: form.elements.name,
            validate: value => value.trim().length >= 2,
            message: "نام خود را به‌درستی وارد کنید."
        },
        {
            input: form.elements.email,
            validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: "ایمیل معتبر وارد کنید."
        },
        {
            input: form.elements.subject,
            validate: value => value.trim().length > 0,
            message: "موضوع پیام را وارد کنید."
        },
        {
            input: form.elements.message,
            validate: value => value.trim().length >= 10,
            message: "متن پیام باید حداقل ۱۰ کاراکتر باشد."
        }
    ];

    let isValid = true;

    fields.forEach(({ input, validate, message }) => {
        const error = input.parentElement.querySelector(".contact-error");

        error.classList.add("hidden");
        input.classList.remove("border-red-400");

        if (!validate(input.value)) {
            isValid = false;
            error.textContent = message;
            error.classList.remove("hidden");
            input.classList.add("border-red-400");
        }
    });

    status.classList.add("hidden");

    if (!isValid) return;

    status.textContent = "فرم از نظر اطلاعات کامل است؛ اما هنوز به API ارسال پیام متصل نشده است.";
    status.className = "font-estedad text-sm mt-4 text-amber-600";
    status.classList.remove("hidden");
});