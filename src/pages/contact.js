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

    <!-- Contact Hero -->
    <section>
        <div class="site-container px-5 xl:px-0 pt-14 pb-12 md:pt-20 md:pb-16">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

                <div class="lg:col-span-7">

                    <div class="flex items-center gap-3 mb-6">
                        <span class="w-8 h-[2px] bg-blue1"></span>
                        <p class="font-estedad text-sm text-blue1">
                            ارتباط با تیم دورچی
                        </p>
                    </div>

                    <h1 class="font-pelak font-semibold text-3xl md:text-5xl leading-[1.8]">
                        همیشه راهی برای
                        <span class="text-blue1">ارتباط</span>
                        هست.
                    </h1>

                    <p class="font-estedad text-gray-600 text-base md:text-lg leading-9 mt-5 max-w-2xl">
                        سوال، پیشنهاد یا انتقادی داری؟
                        ما آماده‌ایم صدات رو بشنویم.
                        از طریق راه‌های ارتباطی یا فرم زیر با تیم دورچی در ارتباط باش.
                    </p>

                   
                    
                </div>

            </div>

        </div>
    </section>


    
<!-- Contact Main -->
<section class="site-container px-5 xl:px-0 py-16 md:py-24">

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

        <!-- Contact Information Box -->
        <aside class="lg:col-span-4">

            <div class="h-full rounded-2xl bg-[#F4F7FD] border border-[#E5ECFA] p-7 md:p-8">

                <div class="mb-7">
                    <span class="inline-block w-9 h-1 bg-blue1 rounded-full mb-4"></span>

                    <h2 class="font-pelak text-xl text-[#172B67] mb-3">
                        اطلاعات تماس
                    </h2>

                    <p class="font-estedad text-sm text-gray-600 leading-8">
                        برای ارتباط مستقیم با تیم دورچی از اطلاعات زیر استفاده کن.
                    </p>
                </div>

                <div class="flex flex-col">

                    <!-- Email -->
                    <a
                        href="mailto:info@dorchi.ir"
                        class="group flex items-center justify-between gap-4 py-6 border-b border-[#DCE5F5]"
                    >
                        <div>
                            <p class="font-estedad text-sm text-gray-500 mb-2">
                                ایمیل
                            </p>

                            <p
                                class="font-estedad text-base text-gray-800 group-hover:text-blue1 transition-colors"
                                dir="ltr"
                            >
                                info@dorchi.ir
                            </p>
                        </div>

                        <span class="text-blue1 text-lg">←</span>
                    </a>

                    <!-- Phone -->
                    <a
                        href="tel:09902041753"
                        class="group flex items-center justify-between gap-4 py-6 border-b border-[#DCE5F5]"
                    >
                        <div>
                            <p class="font-estedad text-sm text-gray-500 mb-2">
                                شماره تماس
                            </p>

                            <p
                                class="font-estedad text-base text-gray-800 group-hover:text-blue1 transition-colors"
                                dir="ltr"
                            >
                                09902041753
                            </p>
                        </div>

                        <span class="text-blue1 text-lg">←</span>
                    </a>

                    <!-- Address -->
                    <div class="py-6">
                        <p class="font-estedad text-sm text-gray-500 mb-2">
                            نشانی
                        </p>

                        <p class="font-estedad text-base text-gray-800 leading-8">
                            دانشگاه ملی مهارت دختران اصفهان
                        </p>
                    </div>

                </div>

                <!-- Support -->
                <div class="mt-5 rounded-xl bg-white border border-[#E5ECFA] p-5">

                    <p class="font-pelak text-base text-[#172B67]">
                        نیاز به راهنمایی داری؟
                    </p>

                    <p class="font-estedad text-sm text-gray-600 leading-8 mt-3">
                        اگر برای ثبت‌نام یا استفاده از امکانات دورچی مشکلی داری،
                        از طریق پشتیبانی با ما گفتگو کن.
                    </p>

                    <button
                        id="contact-support-button"
                        type="button"
                        class="mt-5 h-11 px-5 rounded-lg bg-blue1 hover:bg-blue2 text-white font-estedad text-sm transition-colors"
                    >
                        گفتگو با پشتیبانی
                    </button>

                </div>

            </div>

        </aside>


        <!-- Contact Form Box -->
        <div class="lg:col-span-8">

            <div class="rounded-2xl bg-[#F8FAFE] border border-[#E8EDF7] p-7 md:p-10">

                <div class="mb-8">

                    <span class="inline-block w-9 h-1 bg-blue1 rounded-full mb-4"></span>

                    <p class="font-estedad text-sm text-blue1 mb-3">
                        ارسال درخواست
                    </p>

                    <h2 class="font-pelak text-xl md:text-2xl text-[#172B67]">
                        پیام خودت رو برای ما بنویس
                    </h2>

                    <p class="font-estedad text-sm text-gray-500 leading-8 mt-3">
                        اطلاعات زیر رو تکمیل کن تا بتونیم درخواستت رو بهتر بررسی کنیم.
                    </p>

                </div>


                <form id="contact-form" novalidate>

                    <!-- Name & Email -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        <div>
                            <label
                                for="contact-name"
                                class="block font-estedad text-sm text-gray-700 mb-2"
                            >
                                نام و نام خانوادگی
                                <span class="text-red-500">*</span>
                            </label>

                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autocomplete="name"
                                placeholder="نام خود را وارد کنید"
                                class="w-full h-12 px-4 rounded-lg border border-gray-200 bg-white outline-none focus:border-blue1 focus:ring-2 focus:ring-blue1/10 font-estedad text-sm transition-all"
                            >

                            <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                        </div>


                        <div>
                            <label
                                for="contact-email"
                                class="block font-estedad text-sm text-gray-700 mb-2"
                            >
                                آدرس ایمیل
                                <span class="text-red-500">*</span>
                            </label>

                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autocomplete="email"
                                placeholder="example@email.com"
                                class="w-full h-12 px-4 rounded-lg border border-gray-200 bg-white outline-none focus:border-blue1 focus:ring-2 focus:ring-blue1/10 font-estedad text-sm transition-all"
                            >

                            <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>
                        </div>

                    </div>


                    <!-- Subject -->
                    <div class="mt-6">

                        <label
                            for="contact-subject"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            موضوع پیام
                            <span class="text-red-500">*</span>
                        </label>

                        <select
                            id="contact-subject"
                            name="subject"
                            class="w-full h-12 px-4 rounded-lg border border-gray-200 bg-white outline-none focus:border-blue1 focus:ring-2 focus:ring-blue1/10 font-estedad text-sm text-gray-700 transition-all"
                        >
                            <option value="">موضوع درخواست را انتخاب کن</option>
                            <option value="راهنمایی و پشتیبانی">راهنمایی و پشتیبانی</option>
                            <option value="مشکل ثبت‌نام">مشکل در ثبت‌نام</option>
                            <option value="دوره‌ها و رویدادها">دوره‌ها و رویدادها</option>
                            <option value="همکاری با دورچی">همکاری با دورچی</option>
                            <option value="پیشنهاد و انتقاد">پیشنهاد و انتقاد</option>
                            <option value="سایر موارد">سایر موارد</option>
                        </select>

                        <p class="contact-error text-red-500 text-xs mt-2 hidden"></p>

                    </div>


                    <!-- Message -->
                    <div class="mt-6">

                        <label
                            for="contact-message"
                            class="block font-estedad text-sm text-gray-700 mb-2"
                        >
                            متن پیام
                            <span class="text-red-500">*</span>
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            rows="7"
                            placeholder="جزئیات درخواست یا سوال خود را بنویس..."
                            class="w-full p-4 rounded-lg border border-gray-200 bg-white outline-none focus:border-blue1 focus:ring-2 focus:ring-blue1/10 font-estedad text-sm resize-y transition-all"
                        ></textarea>

                        <div class="flex items-center justify-between mt-2">

                            <p class="contact-error text-red-500 text-xs hidden"></p>

                            <p class="font-estedad text-xs text-gray-400">
                                حداقل ۱۰ کاراکتر
                            </p>

                        </div>

                    </div>


                    <!-- Submit -->
                    <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">

                        <button
                            type="submit"
                            class="h-12 px-9 rounded-lg bg-blue1 hover:bg-blue2 text-white font-estedad text-sm transition-colors"
                        >
                            ارسال پیام
                        </button>

                        <p class="font-estedad text-xs text-gray-400 leading-7">
                            فیلدهای دارای علامت ستاره الزامی هستند.
                        </p>

                    </div>


                    <p
                        id="contact-form-status"
                        role="status"
                        class="font-estedad text-sm mt-5 hidden leading-8"
                    ></p>

                </form>

            </div>

        </div>

    </div>


    <!-- Working Hours & Social Media -->
    <div class="mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">

        <div class="max-w-md">

            <p class="font-pelak text-sm text-gray-900 mb-3">
                ساعات پاسخ‌گویی
            </p>

            <p class="font-estedad text-sm text-gray-500 leading-8">
                زمان پاسخ‌گویی تیم دورچی از طریق راه‌های ارتباطی اعلام‌شده قابل پیگیری است.
            </p>

        </div>


        <div>

            <p class="font-pelak text-sm text-gray-900 mb-4">
                دورچی در شبکه‌های اجتماعی
            </p>

            <div class="flex flex-wrap gap-2">

                <a
                    href="https://instagram.com/YOUR_INSTAGRAM"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-estedad text-sm hover:border-blue1 hover:text-blue1 transition-colors"
                >
                    اینستاگرام
                </a>

                <a
                    href="https://t.me/YOUR_TELEGRAM"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-estedad text-sm hover:border-blue1 hover:text-blue1 transition-colors"
                >
                    تلگرام
                </a>

            </div>

        </div>

    </div>

</section>



    <!-- FAQ -->
    <section class="bg-[#F7F9FD] border-y border-gray-200">

        <div class="site-container px-5 xl:px-0 py-16 md:py-20">

            <div class="max-w-2xl mb-10">

                <p class="font-estedad text-sm text-blue1 mb-3">
                    راهنمای کاربران
                </p>

                <h2 class="font-pelak text-2xl md:text-3xl text-[#172B67]">
                    سوالات پرتکرار
                </h2>

                <p class="font-estedad text-sm text-gray-500 leading-8 mt-4">
                    شاید پاسخ سوالت رو همین‌جا پیدا کنی.
                </p>

            </div>


            <div class="grid grid-cols-1 lg:grid-cols-2 gap-x-14">

                <div>

                    <details class="group border-b border-gray-300 py-5">

                        <summary class="flex items-center justify-between gap-5 cursor-pointer list-none">

                            <span class="font-estedad text-sm md:text-base text-gray-800">
                                چطور در دوره‌ها و رویدادها ثبت‌نام کنم؟
                            </span>

                            <span class="text-blue1 text-xl transition-transform group-open:rotate-45">
                                +
                            </span>

                        </summary>

                        <p class="font-estedad text-sm text-gray-500 leading-8 mt-4">
                            وارد صفحه دوره‌ها و رویدادها شو، برنامه موردنظرت رو انتخاب کن
                            و پس از مشاهده جزئیات، مراحل ثبت‌نام رو انجام بده.
                        </p>

                    </details>


                    <details class="group border-b border-gray-300 py-5">

                        <summary class="flex items-center justify-between gap-5 cursor-pointer list-none">

                            <span class="font-estedad text-sm md:text-base text-gray-800">
                                چطور وضعیت ثبت‌نامم رو ببینم؟
                            </span>

                            <span class="text-blue1 text-xl transition-transform group-open:rotate-45">
                                +
                            </span>

                        </summary>

                        <p class="font-estedad text-sm text-gray-500 leading-8 mt-4">
                            بعد از ورود به حساب کاربری، از داشبورد می‌تونی ثبت‌نام‌ها
                            و وضعیت آن‌ها رو بررسی کنی.
                        </p>

                    </details>

                </div>


                <div>

                    <details class="group border-b border-gray-300 py-5">

                        <summary class="flex items-center justify-between gap-5 cursor-pointer list-none">

                            <span class="font-estedad text-sm md:text-base text-gray-800">
                                چطور می‌تونم برگزارکننده بشم؟
                            </span>

                            <span class="text-blue1 text-xl transition-transform group-open:rotate-45">
                                +
                            </span>

                        </summary>

                        <p class="font-estedad text-sm text-gray-500 leading-8 mt-4">
                            پس از ایجاد حساب کاربری، از بخش درخواست تغییر حساب در داشبورد
                            درخواستت رو ثبت کن. امکانات برگزارکننده بعد از تأیید فعال می‌شن.
                        </p>

                    </details>


                    <details class="group border-b border-gray-300 py-5">

                        <summary class="flex items-center justify-between gap-5 cursor-pointer list-none">

                            <span class="font-estedad text-sm md:text-base text-gray-800">
                                اگر هنگام استفاده از سایت مشکلی داشتم چه کار کنم؟
                            </span>

                            <span class="text-blue1 text-xl transition-transform group-open:rotate-45">
                                +
                            </span>

                        </summary>

                        <p class="font-estedad text-sm text-gray-500 leading-8 mt-4">
                            می‌تونی از طریق دکمه گفت‌وگو با پشتیبانی یا فرم تماس،
                            مشکل خودت رو برای تیم دورچی ارسال کنی.
                        </p>

                    </details>

                </div>

            </div>

        </div>

    </section>


    <!-- Bottom CTA -->
    <section class="site-container px-5 xl:px-0 py-16 md:py-20">

        <div class="rounded-2xl bg-[#172B67] px-7 py-10 md:px-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">

            <div class="max-w-xl">

                <h2 class="font-pelak text-xl md:text-2xl text-white leading-relaxed">
                    هنوز سوالی داری؟
                </h2>

                <p class="font-estedad text-sm md:text-base text-blue-100 leading-8 mt-3">
                    تیم دورچی آماده پاسخ‌گویی به سوالات و راهنمایی توئه.
                </p>

            </div>

            <button
                id="contact-final-support"
                type="button"
                class="shrink-0 h-12 px-7 rounded-lg bg-white text-[#172B67] hover:bg-gray-100 font-estedad text-sm transition-colors"
            >
                ارتباط با پشتیبانی
            </button>

        </div>

    </section>

`;


// Support Widget
document.body.insertAdjacentHTML("beforeend", supportWidget());
initSupportWidget();


// Open Support Chat
function openSupport() {

    const supportWindow = document.querySelector("#support-window");

    if (!supportWindow) return;

    if (!supportWindow.classList.contains("hidden")) return;

    const toggleButton = document.querySelector(
        "#support-toggle, #support-button, #support-widget-button"
    );

    toggleButton?.click();

}


// Support Buttons
document
    .querySelector("#contact-hero-support")
    ?.addEventListener("click", openSupport);

document
    .querySelector("#contact-support-button")
    ?.addEventListener("click", openSupport);

document
    .querySelector("#contact-final-support")
    ?.addEventListener("click", openSupport);


// Form Validation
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
            message: "موضوع پیام را انتخاب کنید."
        },
        {
            input: form.elements.message,
            validate: value => value.trim().length >= 10,
            message: "متن پیام باید حداقل ۱۰ کاراکتر باشد."
        }
    ];

    let isValid = true;


    // Validate Fields
    fields.forEach(({ input, validate, message }) => {

        const error = input.parentElement.querySelector(".contact-error");

        error.classList.add("hidden");
        error.textContent = "";

        input.classList.remove("border-red-500");

        if (!validate(input.value)) {

            isValid = false;

            error.textContent = message;
            error.classList.remove("hidden");

            input.classList.add("border-red-500");

        }

    });


    status.classList.add("hidden");


    // Invalid Form
    if (!isValid) {

        const firstInvalid = fields.find(
            ({ input, validate }) => !validate(input.value)
        );

        firstInvalid?.input.focus();

        return;

    }


    // Valid Form
    status.textContent =
        "اطلاعات فرم کامل است؛ اما ارسال پیام هنوز به API متصل نشده است.";

    status.className =
        "font-estedad text-sm mt-5 text-amber-700 leading-8";

    status.classList.remove("hidden");

});