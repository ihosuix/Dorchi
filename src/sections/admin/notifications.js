
const NOTIFICATION_API = "http://127.0.0.1:8000/api/notifications/admin/";

let adminNotifications = [];
let activeAdminNotificationType = "all";


// صفحه اعلان‌های مدیریت
export function adminNotificationsSection() {
    return `
        <section class="flex flex-col gap-y-8">

            <!-- Header -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-5">

                <div class="flex flex-col gap-y-2">
                    <h1 class="font-pelak font-bold text-2xl text-gray-800">
                        اعلان‌ها
                    </h1>

                    <p class="font-estedad text-sm text-gray-400">
                        مدیریت اطلاع‌رسانی‌ها و اعلان‌های سامانه
                    </p>
                </div>

                <button
                    id="open-admin-notification-form"
                    class="flex items-center justify-center gap-x-2 px-5 py-3 rounded-xl bg-blue1 text-white font-estedad text-sm hover:opacity-90 transition">

                    <span class="text-xl">+</span>
                    ایجاد اعلان جدید

                </button>

            </div>


            <!-- Statistics -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">

                    <div class="w-12 h-12 rounded-xl bg-blue1/10 flex items-center justify-center text-blue1 text-xl">
                        ◉
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            کل اعلان‌های ثبت‌شده
                        </span>

                        <strong id="admin-total-notifications"
                            class="font-pelak text-2xl text-gray-800">۰</strong>
                    </div>

                </div>

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">

                    <div class="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 text-xl">
                        ✓
                    </div>

                    <div class="flex flex-col gap-y-1">
                        <span class="font-estedad text-sm text-gray-400">
                            اعلان‌های امروز
                        </span>

                        <strong id="admin-today-notifications"
                            class="font-pelak text-2xl text-gray-800">۰</strong>
                    </div>

                </div>

            </div>


            <!-- Notification List -->
            <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                <div class="p-6 border-b border-gray-100 flex flex-col gap-y-6">

                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-5">

                        <div>
                            <h2 class="font-pelak font-bold text-lg text-gray-800">
                                اعلان‌های ثبت‌شده
                            </h2>

                            <p class="font-estedad text-xs text-gray-400 mt-2">
                                فهرست اطلاعیه‌های ارسال‌شده توسط مدیریت
                            </p>
                        </div>

                        <div class="relative w-full md:w-72">
                            <input
                                id="admin-notification-search"
                                type="text"
                                placeholder="جست‌وجو در اعلان‌ها..."
                                class="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:border-blue1 font-estedad text-sm">
                        </div>

                    </div>


                    <!-- Type Filters -->
                    <div class="flex items-center gap-x-2 flex-wrap">

                        <span class="font-estedad text-xs text-gray-400">
                            دسته‌بندی:
                        </span>

                        <button data-admin-notification-type="all"
                            class="admin-notification-type px-3 py-2 rounded-lg bg-gray-100 text-gray-700 font-estedad text-xs">
                            همه موارد
                        </button>

                        <button data-admin-notification-type="general"
                            class="admin-notification-type px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            عمومی
                        </button>

                        <button data-admin-notification-type="account"
                            class="admin-notification-type px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            حساب کاربری
                        </button>

                        <button data-admin-notification-type="program"
                            class="admin-notification-type px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            دوره و رویداد
                        </button>

                        <button data-admin-notification-type="system"
                            class="admin-notification-type px-3 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-estedad text-xs">
                            سیستمی
                        </button>

                    </div>

                </div>


                <div class="px-6 py-4 bg-gray-50/70 flex items-center justify-between">

                    <span class="font-estedad text-sm text-gray-600">
                        فهرست اعلان‌ها
                    </span>

                    <span id="admin-notification-result-count"
                        class="font-estedad text-xs text-gray-400">۰ مورد</span>

                </div>

                <div id="admin-notifications-list" class="flex flex-col">

                    <div class="p-10 text-center font-estedad text-sm text-gray-400">
                        در حال دریافت اعلان‌ها...
                    </div>

                </div>

            </div>


            <!-- Create Notification Modal -->
            <div id="admin-create-notification-modal"
                class="hidden fixed inset-0 z-50 bg-black/40 items-center justify-center p-4">

                <div class="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

                    <!-- Modal Header -->
                    <div class="flex items-center justify-between p-6 border-b border-gray-100">

                        <div>
                            <h2 class="font-pelak font-bold text-xl text-gray-800">
                                ایجاد اعلان جدید
                            </h2>

                            <p class="font-estedad text-xs text-gray-400 mt-2">
                                ارسال اطلاعیه برای کاربران سامانه
                            </p>
                        </div>

                        <button
                            type="button"
                            id="close-admin-notification-modal"
                            class="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 text-2xl hover:bg-gray-100">
                            ×
                        </button>

                    </div>


                    <!-- Form -->
                    <form id="admin-create-notification-form"
                        class="p-6 flex flex-col gap-y-6">


                        <!-- Audience -->
                        <div class="flex flex-col gap-y-2">

                            <label class="font-estedad text-sm text-gray-700">
                                مخاطبان اعلان
                            </label>

                            <select
                                id="admin-notification-audience"
                                required
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 font-estedad text-sm outline-none focus:border-blue1">

                                <option value="all">همه کاربران</option>
                                <option value="normal">کاربران عادی</option>
                                <option value="organizer">برگزارکنندگان</option>

                            </select>

                            <p class="font-estedad text-xs text-gray-400">
                                مشخص کنید چه گروهی از کاربران اعلان را دریافت کنند.
                            </p>

                        </div>


                        <!-- Category -->
                        <div class="flex flex-col gap-y-2">

                            <label class="font-estedad text-sm text-gray-700">
                                دسته‌بندی اعلان
                            </label>

                            <select
                                id="admin-notification-category"
                                required
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 font-estedad text-sm outline-none focus:border-blue1">

                                <option value="general">اطلاعیه عمومی</option>
                                <option value="account">حساب کاربری</option>
                                <option value="program">دوره و رویداد</option>
                                <option value="system">اطلاعیه سیستمی</option>

                            </select>

                        </div>


                        <!-- Title -->
                        <div class="flex flex-col gap-y-2">

                            <label class="font-estedad text-sm text-gray-700">
                                عنوان اعلان
                            </label>

                            <input
                                id="admin-notification-title"
                                type="text"
                                maxlength="100"
                                required
                                placeholder="مثلاً اطلاعیه ثبت‌نام دوره جدید"
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 font-estedad text-sm outline-none focus:border-blue1">

                        </div>


                        <!-- Description -->
                        <div class="flex flex-col gap-y-2">

                            <label class="font-estedad text-sm text-gray-700">
                                متن اعلان
                            </label>

                            <textarea
                                id="admin-notification-description"
                                rows="5"
                                maxlength="1000"
                                required
                                placeholder="متن اطلاعیه را وارد کنید..."
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 font-estedad text-sm outline-none focus:border-blue1 resize-y"></textarea>

                            <div class="flex justify-between">
                                <span class="font-estedad text-xs text-gray-400">
                                    حداکثر ۱۰۰۰ کاراکتر
                                </span>

                                <span id="admin-notification-char-count"
                                    class="font-estedad text-xs text-gray-400">
                                    ۰ / ۱۰۰۰
                                </span>
                            </div>

                        </div>


                        <!-- Preview -->
                        <div class="bg-gray-50 border border-gray-100 rounded-xl p-5">

                            <div class="flex items-center justify-between mb-4">

                                <span class="font-estedad text-sm font-semibold text-gray-700">
                                    پیش‌نمایش اعلان
                                </span>

                                <span class="font-estedad text-xs text-gray-400">
                                    نمونه نمایش برای کاربر
                                </span>

                            </div>

                            <div class="bg-white border border-gray-100 rounded-xl p-4 flex gap-x-3">

                                <div class="w-10 h-10 shrink-0 rounded-xl bg-blue1/10 text-blue1 flex items-center justify-center">
                                    ◈
                                </div>

                                <div class="flex-1 min-w-0">

                                    <h3 id="admin-notification-preview-title"
                                        class="font-pelak font-bold text-sm text-gray-800">
                                        عنوان اعلان
                                    </h3>

                                    <p id="admin-notification-preview-description"
                                        class="font-estedad text-xs text-gray-500 leading-6 mt-2">
                                        متن اعلان در این قسمت نمایش داده می‌شود.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <!-- Error -->
                        <p id="admin-notification-form-error"
                            class="hidden text-red-500 font-estedad text-sm"></p>


                        <!-- Actions -->
                        <div class="flex flex-col sm:flex-row gap-3">

                            <button
                                type="submit"
                                id="admin-submit-notification"
                                class="flex-1 bg-blue1 text-white rounded-xl py-3 font-estedad text-sm hover:opacity-90 transition">

                                ثبت و ارسال اعلان

                            </button>

                            <button
                                type="button"
                                id="cancel-admin-notification"
                                class="flex-1 bg-gray-100 text-gray-600 rounded-xl py-3 font-estedad text-sm hover:bg-gray-200 transition">

                                انصراف

                            </button>

                        </div>

                    </form>

                </div>

            </div>


            <!-- Feedback -->
            <div id="admin-notification-feedback"
                class="hidden rounded-xl p-4 font-estedad text-sm"></div>

        </section>
    `;
}


// راه‌اندازی اعلان‌های مدیریت
export function initAdminNotifications() {

    const list = document.querySelector("#admin-notifications-list");

    if (!list) return;

    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {

        list.innerHTML = `
            <div class="p-8 text-center text-red-500 font-estedad text-sm">
                دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.
            </div>
        `;

        return;
    }


    // عناصر صفحه
    const totalElement = document.querySelector("#admin-total-notifications");
    const todayElement = document.querySelector("#admin-today-notifications");
    const resultCount = document.querySelector("#admin-notification-result-count");

    const searchInput = document.querySelector("#admin-notification-search");

    const modal = document.querySelector("#admin-create-notification-modal");
    const form = document.querySelector("#admin-create-notification-form");

    const titleInput = document.querySelector("#admin-notification-title");
    const descriptionInput = document.querySelector("#admin-notification-description");
    const categoryInput = document.querySelector("#admin-notification-category");
    const audienceInput = document.querySelector("#admin-notification-audience");

    const formError = document.querySelector("#admin-notification-form-error");
    const feedback = document.querySelector("#admin-notification-feedback");

    const submitButton = document.querySelector("#admin-submit-notification");


    // اطلاعات دسته‌بندی اعلان
    function getNotificationType(type) {

        const types = {
            account: {
                icon: "♙",
                title: "حساب کاربری",
                style: "bg-orange-50 text-orange-600"
            },

            program: {
                icon: "▣",
                title: "دوره و رویداد",
                style: "bg-blue1/10 text-blue1"
            },

            system: {
                icon: "◈",
                title: "سیستمی",
                style: "bg-purple-50 text-purple-600"
            },

            general: {
                icon: "◉",
                title: "اطلاعیه عمومی",
                style: "bg-blue1/10 text-blue1"
            }
        };

        return types[type] || types.general;
    }


    // تبدیل تاریخ
    function formatNotificationDate(dateValue) {

        if (!dateValue) return {
            date: "—",
            time: "—"
        };

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) return {
            date: "—",
            time: "—"
        };

        return {
            date: date.toLocaleDateString("fa-IR"),
            time: date.toLocaleTimeString("fa-IR", {
                hour: "2-digit",
                minute: "2-digit"
            })
        };
    }


    // بررسی اعلان‌های امروز
    function isToday(dateValue) {

        if (!dateValue) return false;

        const date = new Date(dateValue);
        const today = new Date();

        return (
            date.getFullYear() === today.getFullYear() &&
            date.getMonth() === today.getMonth() &&
            date.getDate() === today.getDate()
        );
    }


    // نمایش پیام نتیجه
    function showFeedback(message, success = true) {

        feedback.textContent = message;

        feedback.classList.remove(
            "hidden",
            "bg-green-50",
            "text-green-700",
            "bg-red-50",
            "text-red-600"
        );

        feedback.classList.add(
            success ? "bg-green-50" : "bg-red-50",
            success ? "text-green-700" : "text-red-600"
        );

    }


    // نمایش خطای فرم
    function showFormError(message) {

        formError.textContent = message;
        formError.classList.remove("hidden");

    }


    // دریافت اعلان‌ها از بک‌اند
    async function loadNotifications() {

        list.innerHTML = `
            <div class="p-10 text-center font-estedad text-sm text-gray-400">
                در حال دریافت اعلان‌ها...
            </div>
        `;

        try {

            const response = await fetch(NOTIFICATION_API, {
                method: "GET",
                headers: {
                    "Authorization": `Token ${adminToken}`,
                    "Content-Type": "application/json"
                }
            });

            if (response.status === 401 || response.status === 403) {

                list.innerHTML = `
                    <div class="p-8 text-center text-red-500 font-estedad text-sm">
                        دسترسی مدیر معتبر نیست. لطفاً دوباره وارد شوید.
                    </div>
                `;

                return;
            }

            if (!response.ok) {
                throw new Error("دریافت اعلان‌ها با خطا مواجه شد.");
            }

            const data = await response.json();

            adminNotifications = Array.isArray(data)
                ? data
                : Array.isArray(data.results)
                    ? data.results
                    : [];

            renderNotifications();

        } catch (error) {

            list.innerHTML = `
                <div class="p-8 text-center text-red-500 font-estedad text-sm">
                    دریافت اعلان‌ها امکان‌پذیر نیست. اتصال بک‌اند را بررسی کنید.
                </div>
            `;

            console.error("Notifications GET Error:", error);

        }

    }


    // فیلتر اعلان‌ها
    function getFilteredNotifications() {

        let result = [...adminNotifications];

        if (activeAdminNotificationType !== "all") {

            result = result.filter(item =>
                item.category === activeAdminNotificationType
            );

        }

        const search = searchInput.value.trim().toLowerCase();

        if (search) {

            result = result.filter(item =>

                (item.title || "").toLowerCase().includes(search) ||
                (item.message || "").toLowerCase().includes(search)

            );

        }

        return result;

    }


    // نمایش اعلان‌ها
    function renderNotifications() {

        const todayCount = adminNotifications.filter(item =>
            isToday(item.created_at)
        ).length;

        totalElement.textContent = adminNotifications.length;
        todayElement.textContent = todayCount;

        const filtered = getFilteredNotifications();

        resultCount.textContent = `${filtered.length} مورد`;

        if (!filtered.length) {

            list.innerHTML = `
                <div class="flex flex-col items-center justify-center py-20 px-5">

                    <div class="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-3xl mb-5">
                        ◉
                    </div>

                    <h3 class="font-pelak font-bold text-gray-700 mb-2">
                        اعلانی پیدا نشد
                    </h3>

                    <p class="font-estedad text-sm text-gray-400 text-center">
                        هنوز اعلانی ثبت نشده یا نتیجه‌ای مطابق جست‌وجوی شما وجود ندارد.
                    </p>

                </div>
            `;

            return;
        }


        list.innerHTML = filtered.map(item => {

            const type = getNotificationType(item.category);
            const dateTime = formatNotificationDate(item.created_at);

            const audienceLabels = {
                all: "همه کاربران",
                normal: "کاربران عادی",
                organizer: "برگزارکنندگان"
            };

            const audienceLabel = audienceLabels[item.audience] || "نامشخص";

            return `
                <article class="flex flex-col lg:flex-row lg:items-start gap-4 p-6 border-b border-gray-100 last:border-b-0">

                    <div class="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-xl ${type.style}">
                        ${type.icon}
                    </div>

                    <div class="flex-1 min-w-0 flex flex-col gap-y-3">

                        <div class="flex flex-wrap items-center gap-x-3 gap-y-2">

                            <h3 class="font-pelak font-bold text-sm text-gray-800">
                                ${escapeAdminNotificationHTML(item.title)}
                            </h3>

                        </div>

                        <p class="font-estedad text-sm leading-7 text-gray-500 whitespace-pre-line">
                            ${escapeAdminNotificationHTML(item.message)}
                        </p>

                        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-estedad text-gray-400">

                            <span>${dateTime.date}</span>

                            <span>•</span>

                            <span>${dateTime.time}</span>

                            <span class="px-2 py-1 rounded-md bg-gray-100 text-gray-500">
                                ${type.title}
                            </span>

                            <span class="px-2 py-1 rounded-md bg-blue1/5 text-blue1">
                                ${audienceLabel}
                            </span>

                        </div>

                    </div>

                    <div class="flex items-center gap-x-2 lg:shrink-0">

                        <button
                            data-admin-delete-notification="${item.id}"
                            class="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
                            title="حذف اعلان">

                            ×

                        </button>

                    </div>

                </article>
            `;

        }).join("");

    }


    // باز کردن فرم
    function openCreateModal() {

        form.reset();

        formError.classList.add("hidden");

        document.querySelector("#admin-notification-preview-title").textContent =
            "عنوان اعلان";

        document.querySelector("#admin-notification-preview-description").textContent =
            "متن اعلان در این قسمت نمایش داده می‌شود.";

        document.querySelector("#admin-notification-char-count").textContent =
            "۰ / ۱۰۰۰";

        modal.classList.remove("hidden");
        modal.classList.add("flex");

    }


    // بستن فرم
    function closeCreateModal() {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

        formError.classList.add("hidden");

    }


    // پیش‌نمایش زنده
    function updatePreview() {

        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();

        document.querySelector("#admin-notification-preview-title").textContent =
            title || "عنوان اعلان";

        document.querySelector("#admin-notification-preview-description").textContent =
            description || "متن اعلان در این قسمت نمایش داده می‌شود.";

        document.querySelector("#admin-notification-char-count").textContent =
            `${description.length} / ۱۰۰۰`;

    }


    titleInput.addEventListener("input", updatePreview);
    descriptionInput.addEventListener("input", updatePreview);


    // ایجاد اعلان در بک‌اند
    form.addEventListener("submit", async event => {

        event.preventDefault();

        formError.classList.add("hidden");

        const title = titleInput.value.trim();
        const message = descriptionInput.value.trim();

        const category = categoryInput.value;
        const audience = audienceInput.value;

        if (!title || !message) {

            showFormError("عنوان و متن اعلان را وارد کنید.");
            return;

        }

        if (title.length > 100 || message.length > 1000) {

            showFormError("طول عنوان یا متن اعلان بیشتر از حد مجاز است.");
            return;

        }


        const payload = {
            title,
            message,
            category,
            audience
        };


        submitButton.disabled = true;
        submitButton.textContent = "در حال ثبت اعلان...";
        submitButton.classList.add("opacity-60", "cursor-not-allowed");


        try {

            const response = await fetch(NOTIFICATION_API, {
                method: "POST",

                headers: {
                    "Authorization": `Token ${adminToken}`,
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(payload)

            });


            const data = await response.json().catch(() => ({}));


            if (response.status === 401 || response.status === 403) {

                throw new Error("دسترسی مدیر معتبر نیست.");

            }

            if (!response.ok) {

                const errorMessage =
                    data.detail ||
                    data.title?.[0] ||
                    data.message?.[0] ||
                    "ثبت اعلان با خطا مواجه شد.";

                throw new Error(errorMessage);

            }


            closeCreateModal();

            form.reset();
            updatePreview();

            showFeedback("اعلان با موفقیت در سامانه ثبت شد.");

            await loadNotifications();


        } catch (error) {

            showFormError(error.message);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "ثبت و ارسال اعلان";
            submitButton.classList.remove("opacity-60", "cursor-not-allowed");

        }

    });


    // باز کردن و بستن فرم
    document.querySelector("#open-admin-notification-form")
        .addEventListener("click", openCreateModal);

    document.querySelector("#close-admin-notification-modal")
        .addEventListener("click", closeCreateModal);

    document.querySelector("#cancel-admin-notification")
        .addEventListener("click", closeCreateModal);


    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeCreateModal();
        }

    });


    // فیلتر دسته‌بندی
    document.querySelectorAll("[data-admin-notification-type]")
        .forEach(button => {

            button.addEventListener("click", () => {

                activeAdminNotificationType =
                    button.dataset.adminNotificationType;

                document.querySelectorAll("[data-admin-notification-type]")
                    .forEach(item => {

                        item.classList.remove("bg-gray-100", "text-gray-700");
                        item.classList.add("text-gray-500");

                    });

                button.classList.add("bg-gray-100", "text-gray-700");
                button.classList.remove("text-gray-500");

                renderNotifications();

            });

        });


    // جست‌وجو
    searchInput.addEventListener("input", renderNotifications);


    // حذف اعلان از بک‌اند
    list.addEventListener("click", async event => {

        const deleteButton = event.target.closest(
            "[data-admin-delete-notification]"
        );

        if (!deleteButton) return;

        const id = deleteButton.dataset.adminDeleteNotification;

        if (!confirm("آیا از حذف این اعلان مطمئن هستید؟")) {
            return;
        }

        deleteButton.disabled = true;

        try {

            const response = await fetch(`${NOTIFICATION_API}${id}/`, {

                method: "DELETE",

                headers: {
                    "Authorization": `Token ${adminToken}`
                }

            });


            if (response.status === 401 || response.status === 403) {

                throw new Error("دسترسی مدیر معتبر نیست.");

            }

            if (!response.ok) {

                throw new Error("حذف اعلان با خطا مواجه شد.");

            }


            adminNotifications = adminNotifications.filter(item =>
                String(item.id) !== String(id)
            );

            renderNotifications();

            showFeedback("اعلان با موفقیت حذف شد.");


        } catch (error) {

            showFeedback(error.message, false);

            deleteButton.disabled = false;

        }

    });


    // دریافت اولیه
    loadNotifications();

}


// جلوگیری از تزریق HTML
function escapeAdminNotificationHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[char]);

}
