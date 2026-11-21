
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

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return "مشخص نشده";
    }

    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(parsed);
}

function formatPrice(price) {
    if (!price || Number(price) === 0) return "رایگان";

    return `${Number(price).toLocaleString("fa-IR")} تومان`;
}

export function reservationForm(program) {
    const isCourse = program.type === "course";

    const image = program.image
        ? new URL(
            program.image,
            "http://127.0.0.1:8000/api/programs/"
        ).href
        : null;

    const programType = isCourse ? "دوره آموزشی" : "رویداد";
    const actionText = isCourse ? "ثبت‌نام در دوره" : "رزرو جایگاه";

    return `
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div class="font-pelak text-sm text-gray-400">
                <a href="./courses.html"
                   class="transition hover:text-blue1">
                    دوره‌ها و رویدادها
                </a>

                <span class="mx-2">/</span>

                <a href="./program-details.html?id=${encodeURIComponent(program.id)}"
                   class="transition hover:text-blue1">
                    جزئیات برنامه
                </a>

                <span class="mx-2">/</span>

                <span class="font-medium text-[#172B67]">
                    ثبت‌نام و رزرو
                </span>
            </div>

            <a href="./program-details.html?id=${encodeURIComponent(program.id)}"
               class="rounded-xl border border-[#C8D7F2] bg-white
                      px-5 py-3 font-pelak text-sm text-[#172B67]
                      shadow-[0_4px_14px_rgba(23,43,103,0.04)]
                      transition-all hover:border-blue1 hover:bg-blue2">
                بازگشت به جزئیات
            </a>

        </div>

        <div class="mb-10">

            <span class="mb-3 inline-flex rounded-lg
                         border border-[#CAD8F5] bg-blue2
                         px-4 py-2 font-pelak text-xs text-blue1">
                ${programType}
            </span>

            <h1 class="mb-3 font-pelak text-2xl font-bold
                       text-[#172B67] md:text-3xl">
                ${actionText}
            </h1>

            <p class="max-w-2xl font-estedad text-sm leading-8 text-gray-500">
                اطلاعات خود را وارد کنید تا درخواست شرکت در برنامه ثبت شود.
                پیش از تأیید، مشخصات برنامه را بررسی کنید.
            </p>

        </div>

        <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            <section class="lg:col-span-2">

                <form
                    id="reservation-form"
                    class="overflow-hidden rounded-[22px]
                           border-2 border-[#D7E2F5] bg-white
                           shadow-[0_10px_30px_rgba(23,43,103,0.06)]"
                >

                    <div class="border-b border-[#E2EAF6] p-6 md:p-8">

                        <div class="mb-7 flex items-center gap-3">

                            <div class="flex h-11 w-11 items-center
                                        justify-center rounded-xl
                                        border border-[#CAD8F5]
                                        bg-blue2 font-pelak
                                        text-lg font-semibold text-blue1">
                                ۱
                            </div>

                            <div>
                                <h2 class="font-pelak text-lg font-bold text-[#172B67]">
                                    اطلاعات ثبت‌نام‌کننده
                                </h2>

                                <p class="mt-1 font-estedad text-xs text-gray-500">
                                    مشخصات خود را با دقت وارد کنید.
                                </p>
                            </div>

                        </div>

                        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label
                                    for="full-name"
                                    class="mb-2 block font-pelak text-sm text-[#172B67]"
                                >
                                    نام و نام خانوادگی
                                    <span class="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    id="full-name"
                                    name="full_name"
                                    required
                                    minlength="3"
                                    autocomplete="name"
                                    placeholder="نام و نام خانوادگی خود را وارد کنید"
                                    class="w-full rounded-xl
                                           border border-[#C8D7F2]
                                           bg-[#F8FAFF] px-4 py-3.5
                                           font-estedad text-sm outline-none
                                           transition-all duration-200
                                           placeholder:text-gray-400
                                           hover:border-[#AFC4EB]
                                           focus:border-blue1 focus:bg-white
                                           focus:ring-2 focus:ring-blue1/10"
                                >
                            </div>

                            <div>
                                <label
                                    for="phone"
                                    class="mb-2 block font-pelak text-sm text-[#172B67]"
                                >
                                    شماره تماس
                                    <span class="text-red-500">*</span>
                                </label>

                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    inputmode="tel"
                                    autocomplete="tel"
                                    pattern="09[0-9]{9}"
                                    maxlength="11"
                                    placeholder="09123456789"
                                    class="w-full rounded-xl
                                           border border-[#C8D7F2]
                                           bg-[#F8FAFF] px-4 py-3.5
                                           font-estedad text-sm outline-none
                                           transition-all duration-200
                                           placeholder:text-gray-400
                                           hover:border-[#AFC4EB]
                                           focus:border-blue1 focus:bg-white
                                           focus:ring-2 focus:ring-blue1/10"
                                >
                            </div>

                        </div>

                        <div class="mt-5">

                            <label
                                for="email"
                                class="mb-2 block font-pelak text-sm text-[#172B67]"
                            >
                                ایمیل
                                <span class="text-gray-400">(اختیاری)</span>
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                autocomplete="email"
                                placeholder="example@email.com"
                                class="w-full rounded-xl
                                       border border-[#C8D7F2]
                                       bg-[#F8FAFF] px-4 py-3.5
                                       font-estedad text-sm outline-none
                                       transition-all duration-200
                                       placeholder:text-gray-400
                                       hover:border-[#AFC4EB]
                                       focus:border-blue1 focus:bg-white
                                       focus:ring-2 focus:ring-blue1/10"
                            >

                        </div>

                    </div>

                    <div class="border-b border-[#E2EAF6] p-6 md:p-8">

                        <div class="mb-6 flex items-center gap-3">

                            <div class="flex h-11 w-11 items-center
                                        justify-center rounded-xl
                                        border border-[#CAD8F5]
                                        bg-blue2 font-pelak
                                        text-lg font-semibold text-blue1">
                                ۲
                            </div>

                            <div>
                                <h2 class="font-pelak text-lg font-bold text-[#172B67]">
                                    توضیحات تکمیلی
                                </h2>

                                <p class="mt-1 font-estedad text-xs text-gray-500">
                                    در صورت نیاز، توضیحات خود را بنویسید.
                                </p>
                            </div>

                        </div>

                        <label
                            for="description"
                            class="mb-2 block font-pelak text-sm text-[#172B67]"
                        >
                            پیام یا توضیحات
                            <span class="text-gray-400">(اختیاری)</span>
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            rows="4"
                            maxlength="500"
                            placeholder="اگر نکته‌ای درباره ثبت‌نام یا حضور در برنامه دارید، اینجا بنویسید..."
                            class="w-full resize-y rounded-xl
                                   border border-[#C8D7F2]
                                   bg-[#F8FAFF] px-4 py-3.5
                                   font-estedad text-sm leading-7
                                   outline-none transition-all duration-200
                                   placeholder:text-gray-400
                                   hover:border-[#AFC4EB]
                                   focus:border-blue1 focus:bg-white
                                   focus:ring-2 focus:ring-blue1/10"
                        ></textarea>

                    </div>

                    <div class="p-6 md:p-8">

                        <label
                            class="flex cursor-pointer items-start gap-3
                                   rounded-xl border border-[#D7E2F5]
                                   bg-[#F8FAFF] p-4"
                        >
                            <input
                                type="checkbox"
                                id="terms"
                                required
                                class="mt-1 h-4 w-4 shrink-0 accent-blue1"
                            >

                            <span class="font-estedad text-sm leading-7 text-gray-600">
                                اطلاعات واردشده را بررسی کرده‌ام و صحت آن‌ها را تأیید می‌کنم.
                            </span>
                        </label>

                        <button
                            type="submit"
                            id="reservation-submit"
                            class="mt-7 flex min-h-[58px] w-full
                                   items-center justify-center gap-3
                                   rounded-xl border border-[#2148C5]
                                   bg-blue1 px-6 py-4
                                   font-pelak text-sm font-semibold text-white
                                   shadow-[0_7px_20px_rgba(43,86,221,0.22)]
                                   transition-all duration-200
                                   hover:-translate-y-0.5
                                   hover:bg-[#2148C5]
                                   hover:shadow-[0_10px_26px_rgba(43,86,221,0.28)]
                                   active:scale-[0.99]
                                   disabled:cursor-not-allowed
                                   disabled:opacity-60"
                        >
                            <span>${actionText}</span>
                            <span>←</span>
                        </button>

                        <p class="mt-4 text-center font-estedad
                                  text-xs leading-6 text-gray-400">
                            پس از ثبت موفق، اطلاعات ثبت‌نام شما در حساب کاربری ذخیره خواهد شد.
                        </p>

                    </div>

                    <div
                        id="reservation-message"
                        role="status"
                        aria-live="polite"
                        class="hidden border-t border-[#E2EAF6]
                               px-6 py-5 font-estedad text-sm leading-7"
                    ></div>

                </form>

            </section>

            <aside class="lg:sticky lg:top-8">

                <div class="overflow-hidden rounded-[22px]
                            border-2 border-[#C6D5F0] bg-white
                            shadow-[0_12px_35px_rgba(23,43,103,0.09)]">

                    <div class="border-b border-[#DCE6F7]
                                bg-[#F4F7FF] p-6">

                        <h2 class="font-pelak text-lg font-bold text-[#172B67]">
                            خلاصه برنامه
                        </h2>

                        <p class="mt-1 font-estedad text-xs text-gray-500">
                            مشخصات برنامه انتخاب‌شده
                        </p>

                    </div>

                    ${
                        image
                            ? `
                                <img
                                    src="${escapeHTML(image)}"
                                    alt="${escapeHTML(program.title)}"
                                    class="h-48 w-full object-cover"
                                >
                            `
                            : `
                                <div class="flex h-40 items-center
                                            justify-center bg-gradient-to-br
                                            from-blue1 to-[#172B67]
                                            text-white">

                                    <svg
                                        width="48"
                                        height="48"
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

                                </div>
                            `
                    }

                    <div class="space-y-5 p-6">

                        <div>

                            <span class="mb-3 inline-flex rounded-lg
                                         border border-[#CAD8F5]
                                         bg-blue2 px-3 py-1.5
                                         font-pelak text-xs text-blue1">
                                ${programType}
                            </span>

                            <h3 class="font-pelak text-base font-bold
                                       leading-8 text-[#172B67]">
                                ${escapeHTML(program.title)}
                            </h3>

                        </div>

                        <div class="space-y-4">

                            <div class="flex items-start justify-between gap-3">
                                <span class="font-pelak text-xs text-gray-500">
                                    تاریخ شروع
                                </span>

                                <span class="font-pelak text-xs font-semibold
                                             text-[#172B67]">
                                    ${formatDate(program.start_date)}
                                </span>
                            </div>

                            <div class="h-px bg-[#E2EAF6]"></div>

                            <div class="flex items-start justify-between gap-3">
                                <span class="font-pelak text-xs text-gray-500">
                                    ساعت شروع
                                </span>

                                <span class="font-pelak text-xs font-semibold
                                             text-[#172B67]">
                                    ${escapeHTML(program.start_time || "مشخص نشده")}
                                </span>
                            </div>

                            <div class="h-px bg-[#E2EAF6]"></div>

                            <div class="flex items-start justify-between gap-3">
                                <span class="font-pelak text-xs text-gray-500">
                                    شیوه برگزاری
                                </span>

                                <span class="font-pelak text-xs font-semibold
                                             text-[#172B67]">
                                    ${program.method === "online" ? "آنلاین" : "حضوری"}
                                </span>
                            </div>

                            <div class="h-px bg-[#E2EAF6]"></div>

                            <div class="flex items-start justify-between gap-3">
                                <span class="font-pelak text-xs text-gray-500">
                                    محل برگزاری
                                </span>

                                <span class="max-w-[60%] break-words text-left
                                             font-pelak text-xs font-semibold
                                             leading-6 text-[#172B67]">
                                    ${escapeHTML(program.location || "مشخص نشده")}
                                </span>
                            </div>

                        </div>

                        <div class="rounded-xl border border-[#C8D7F2]
                                    bg-blue2 p-5">

                            <span class="mb-2 block font-pelak text-xs text-gray-500">
                                هزینه شرکت در برنامه
                            </span>

                            <span class="font-pelak text-xl font-bold text-blue1">
                                ${escapeHTML(formatPrice(program.price))}
                            </span>

                        </div>

                        <div class="flex items-start gap-3 rounded-xl
                                    border border-[#D7E2F5]
                                    bg-[#FAFBFF] p-4">

                            <span class="text-lg text-blue1">ⓘ</span>

                            <p class="font-estedad text-xs leading-7 text-gray-500">
                                اطلاعات این بخش از مشخصات برنامه دریافت شده است.
                                پیش از تأیید نهایی، آن‌ها را بررسی کنید.
                            </p>

                        </div>

                    </div>

                </div>

            </aside>

        </div>
    `;
}

export function initReservationForm({ onSuccess } = {}) {
    const form = document.querySelector("#reservation-form");
    const message = document.querySelector("#reservation-message");
    const submitButton = document.querySelector("#reservation-submit");

    if (!form || !message || !submitButton) return;

    const params = new URLSearchParams(window.location.search);
    const programId = params.get("id");

    const API_URL = "http://127.0.0.1:8000/api/programs/";

    const originalButtonHTML = submitButton.innerHTML;

    function showMessage(text, type = "error") {
        const styles = {
            success: "border-t border-green-100 bg-green-50 text-green-800",
            error: "border-t border-red-100 bg-red-50 text-red-700",
            info: "border-t border-blue-100 bg-blue2 text-blue1"
        };

        message.className =
            `px-6 py-5 font-estedad text-sm leading-7 ${styles[type]}`;

        message.textContent = text;

        message.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }

    function getErrorMessage(data) {
        if (!data) return "ارتباط با سرور برقرار نشد.";

        if (typeof data.detail === "string") {
            return data.detail;
        }

        if (typeof data === "object") {
            const errors = Object.values(data)
                .flat(Infinity)
                .filter(value => typeof value === "string");

            if (errors.length) {
                return errors.join(" ");
            }
        }

        return "در ثبت درخواست مشکلی رخ داد. دوباره تلاش کنید.";
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const token = localStorage.getItem("token");

        if (!token) {
            showMessage(
                "برای ثبت‌نام در این برنامه ابتدا باید وارد حساب کاربری خود شوید.",
                "info"
            );
            return;
        }

        if (!programId) {
            showMessage("شناسه برنامه معتبر نیست.");
            return;
        }

        const formData = new FormData(form);

        const payload = {
            full_name: String(formData.get("full_name") || "").trim(),
            phone: String(formData.get("phone") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            description: String(formData.get("description") || "").trim()
        };

        submitButton.disabled = true;

        submitButton.innerHTML = `
            <span>در حال ثبت درخواست...</span>
        `;

        message.className = "hidden";

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        try {
            const response = await fetch(
                `${API_URL}${encodeURIComponent(programId)}/register/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(getErrorMessage(data));
            }

            submitButton.innerHTML = `
                <span>ثبت‌نام با موفقیت انجام شد</span>
                <span>✓</span>
            `;

            if (typeof onSuccess === "function") {
                onSuccess(data);
            } else {
                showMessage(
                    data.detail || "ثبت‌نام شما با موفقیت انجام شد.",
                    "success"
                );

                form.querySelectorAll("input, textarea").forEach(input => {
                    input.disabled = true;
                });
            }

        } catch (error) {
            const errorMessage = error.name === "AbortError"
                ? "زمان پاسخ‌گویی سرور به پایان رسید. وضعیت ثبت‌نام خود را بررسی کنید و سپس دوباره تلاش کنید."
                : error.message ||
                  "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.";

            showMessage(errorMessage);

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonHTML;

            console.error("Registration error:", error);

        } finally {
            clearTimeout(timeoutId);
        }
    });
}
