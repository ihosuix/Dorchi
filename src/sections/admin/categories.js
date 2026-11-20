
const CATEGORY_API = "http://127.0.0.1:8000/api/programs/admin/categories/";

const programCategories = [];

const activityFields = [
    { id: 1, name: "آموزش و پژوهش" },
    { id: 2, name: "فناوری و نوآوری" },
    { id: 3, name: "هنر و فرهنگ" },
    { id: 4, name: "خدمات و کسب‌وکار" },
];

let activeCategoryTab = "programs";


function escapeCategoryHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


export function categoriesSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Page Heading -->
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>

                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            مدیریت دسته‌بندی‌ها
                        </h2>
                    </div>

                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        دسته‌بندی دوره‌ها، رویدادها و حوزه‌های فعالیت برگزارکنندگان را مدیریت کنید.
                    </p>
                </div>

                <div class="flex items-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="h-2 w-2 rounded-full bg-blue1"></span>
                    <span class="font-pelak text-xs font-semibold text-blue1">
                        مدیریت دسته‌بندی‌ها
                    </span>
                </div>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <!-- Program Categories -->
                <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex flex-col gap-3">
                            <p class="font-pelak text-xs font-semibold text-slate-500">
                                دسته‌بندی برنامه‌ها
                            </p>

                            <strong
                                id="program-category-count"
                                class="font-pelak text-3xl font-bold text-slate-900"
                            >
                                —
                            </strong>

                            <p class="font-pelak text-[11px] font-medium text-slate-400">
                                مشترک بین دوره‌ها و رویدادها
                            </p>
                        </div>

                        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            <svg class="size-6" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                viewBox="0 0 24 24">
                                <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                                <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                                <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                                <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                            </svg>
                        </div>
                    </div>

                    <div class="absolute bottom-0 right-0 h-1 w-full bg-blue1"></div>
                </div>

                <!-- Activity Fields -->
                <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-center justify-between gap-4">
                        <div class="flex flex-col gap-3">
                            <p class="font-pelak text-xs font-semibold text-slate-500">
                                حوزه‌های فعالیت
                            </p>

                            <strong
                                id="activity-category-count"
                                class="font-pelak text-3xl font-bold text-amber-600"
                            >
                                ${activityFields.length.toLocaleString("fa-IR")}
                            </strong>

                            <p class="font-pelak text-[11px] font-medium text-slate-400">
                                قابل انتخاب در فرم ارتقای حساب
                            </p>
                        </div>

                        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                            <svg class="size-6" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>
                            </svg>
                        </div>
                    </div>

                    <div class="absolute bottom-0 right-0 h-1 w-full bg-amber-400"></div>
                </div>
            </div>

            <!-- Main Panel -->
            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <!-- Panel Header -->
                <div class="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/80 px-6 py-6">

                    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                        <div class="flex items-center gap-3">
                            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                <svg class="size-5" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"/>
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M8 4v4M15 10v4M11 16v4"/>
                                </svg>
                            </div>

                            <div class="flex flex-col gap-1">
                                <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                    مدیریت موارد
                                </h3>

                                <p class="font-pelak text-xs font-medium text-slate-500">
                                    دسته‌بندی‌ها را مشاهده، اضافه یا ویرایش کنید.
                                </p>
                            </div>
                        </div>

                        <button
                            id="add-category"
                            type="button"
                            class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                        >
                            <svg class="size-4" fill="none"
                                stroke="currentColor" stroke-width="2"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M12 5v14M5 12h14"/>
                            </svg>
                            افزودن مورد جدید
                        </button>
                    </div>

                    <!-- Tabs -->
                    <div id="category-tabs" class="flex flex-wrap items-center gap-2">
                        <button
                            data-category-tab="programs"
                            type="button"
                            class="category-tab rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition-all duration-200"
                        >
                            دسته‌بندی برنامه‌ها
                        </button>

                        <button
                            data-category-tab="activities"
                            type="button"
                            class="category-tab rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 transition-all duration-200 hover:bg-blue1/5"
                        >
                            حوزه‌های فعالیت
                        </button>
                    </div>

                </div>

                <!-- List Heading -->
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">
                    <div class="flex flex-col gap-1.5">
                        <h4
                            id="category-list-title"
                            class="font-pelak text-sm font-bold text-slate-900"
                        >
                            دسته‌بندی دوره‌ها و رویدادها
                        </h4>

                        <p class="font-pelak text-xs font-medium text-slate-500">
                            فهرست موارد ثبت‌شده
                        </p>
                    </div>

                    <span
                        id="category-list-count"
                        class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-pelak text-xs font-semibold text-slate-600"
                    >
                        —
                    </span>
                </div>

                <!-- List -->
                <div id="category-list" class="flex flex-col gap-3 p-5 md:p-6">
                    <div class="flex flex-col items-center gap-4 py-12">
                        <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                        <p class="font-pelak text-sm font-medium text-slate-500">
                            در حال دریافت اطلاعات...
                        </p>
                    </div>
                </div>

            </div>

            <!-- Modal -->
            <div
                id="category-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="category-modal-title"
                class="fixed inset-0 z-[100] hidden items-center justify-center bg-slate-950/50 p-4"
            >
                <div class="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                    <!-- Modal Heading -->
                    <div class="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5">
                        <div class="flex items-center gap-3">

                            <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                                <svg class="size-5" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M12 5v14M5 12h14"/>
                                </svg>
                            </div>

                            <div class="flex flex-col gap-1">
                                <h3
                                    id="category-modal-title"
                                    class="font-pelak text-base font-bold text-slate-900"
                                >
                                    افزودن دسته‌بندی
                                </h3>

                                <p class="font-pelak text-xs font-medium text-slate-500">
                                    اطلاعات مورد را وارد کنید.
                                </p>
                            </div>
                        </div>

                        <button
                            id="close-category-modal"
                            type="button"
                            aria-label="بستن پنجره"
                            class="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100"
                        >
                            <svg class="size-5" fill="none"
                                stroke="currentColor" stroke-width="2"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M6 6l12 12M18 6L6 18"/>
                            </svg>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <div class="flex flex-col gap-5 p-6">

                        <div class="flex flex-col gap-2.5">
                            <label
                                for="category-name"
                                class="font-pelak text-xs font-semibold text-slate-700"
                            >
                                نام مورد
                            </label>

                            <input
                                id="category-name"
                                type="text"
                                placeholder="نام دسته‌بندی را وارد کنید"
                                class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-sm text-slate-800 outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10"
                            >

                            <p class="font-pelak text-[11px] font-medium leading-6 text-slate-400">
                                یک نام کوتاه و مشخص برای این مورد انتخاب کنید.
                            </p>
                        </div>

                        <p
                            id="category-error"
                            role="alert"
                            class="hidden rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-pelak text-xs font-medium text-red-600"
                        >
                            نام را وارد کنید.
                        </p>

                        <!-- Actions -->
                        <div class="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                            <button
                                id="cancel-category"
                                type="button"
                                class="flex-1 rounded-xl border border-slate-200 bg-slate-100 px-5 py-3.5 font-pelak text-xs font-semibold text-slate-600 transition hover:bg-slate-200"
                            >
                                انصراف
                            </button>

                            <button
                                id="save-category"
                                type="button"
                                class="flex-1 rounded-xl bg-blue1 px-5 py-3.5 font-pelak text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                ذخیره
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    `;
}


export function initCategories() {

    const lists = {
        programs: programCategories,
        activities: activityFields
    };

    let editingId = null;

    const list = document.querySelector("#category-list");
    const modal = document.querySelector("#category-modal");
    const input = document.querySelector("#category-name");
    const error = document.querySelector("#category-error");
    const saveButton = document.querySelector("#save-category");

    const token = localStorage.getItem("adminToken");

    if (!list || !modal || !input || !saveButton) return;


    // درخواست به API
    async function apiRequest(url, method = "GET", body = null) {

        const options = {
            method,
            headers: {
                "Authorization": `Token ${token}`
            }
        };

        if (body) {
            options.headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);

        let data = null;

        if (response.status !== 204) {
            data = await response.json().catch(() => null);
        }

        if (!response.ok) {
            throw new Error(
                data?.detail ||
                data?.name?.[0] ||
                "عملیات با خطا مواجه شد."
            );
        }

        return data;
    }


    // دریافت دسته‌بندی‌ها از بک‌اند
    async function loadProgramCategories() {

        list.innerHTML = `
            <div class="flex flex-col items-center gap-4 py-12">
                <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>

                <p class="font-pelak text-sm font-medium text-slate-500">
                    در حال دریافت دسته‌بندی‌ها...
                </p>
            </div>
        `;

        try {

            const data = await apiRequest(CATEGORY_API);

            const categories = Array.isArray(data)
                ? data
                : data.results || [];

            lists.programs.splice(
                0,
                lists.programs.length,
                ...categories
            );

            renderList();

        } catch (err) {

            list.innerHTML = `
                <div class="flex flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50/50 px-5 py-10 text-center">

                    <div class="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <svg class="size-6" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </div>

                    <p class="font-pelak text-sm font-medium text-red-600">
                        ${escapeCategoryHTML(err.message)}
                    </p>

                    <button
                        type="button"
                        id="retry-category-load"
                        class="rounded-xl border border-red-200 bg-white px-5 py-3 font-pelak text-xs font-semibold text-red-600 transition hover:bg-red-50"
                    >
                        تلاش مجدد
                    </button>

                </div>
            `;

        }
    }


    // نمایش لیست
    function renderList() {

        const items = lists[activeCategoryTab];

        document.querySelector("#category-list-title").textContent =
            activeCategoryTab === "programs"
                ? "دسته‌بندی دوره‌ها و رویدادها"
                : "حوزه‌های فعالیت برگزارکنندگان";

        document.querySelector("#category-list-count").textContent =
            `${items.length.toLocaleString("fa-IR")} مورد`;

        document.querySelector("#program-category-count").textContent =
            programCategories.length.toLocaleString("fa-IR");

        document.querySelector("#activity-category-count").textContent =
            activityFields.length.toLocaleString("fa-IR");


        list.innerHTML = items.length

            ? items.map(item => `

                <div class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-slate-300 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-5">

                    <!-- Category Information -->
                    <div class="flex min-w-0 items-center gap-4">

                        <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            <svg class="size-6" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                viewBox="0 0 24 24">
                                <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                                <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                                <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                                <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                            </svg>
                        </div>

                        <div class="flex min-w-0 flex-col gap-2">

                            <h4 class="break-words font-pelak text-sm font-bold text-slate-900">
                                ${escapeCategoryHTML(item.name)}
                            </h4>

                            <p class="font-pelak text-xs font-medium leading-6 text-slate-500">
                                ${activeCategoryTab === "programs"
                                    ? "قابل استفاده برای دوره و رویداد"
                                    : "قابل انتخاب در فرم ارتقای حساب"}
                            </p>

                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex shrink-0 items-center gap-2">

                        <button
                            type="button"
                            data-edit="${item.id}"
                            class="inline-flex items-center justify-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2.5 font-pelak text-xs font-semibold text-blue1 transition hover:bg-blue1/10"
                        >
                            <svg class="size-4" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L9 17l-4 1 1-4L16.5 3.5z"/>
                            </svg>
                            ویرایش
                        </button>

                        <button
                            type="button"
                            data-delete="${item.id}"
                            class="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-pelak text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                            <svg class="size-4" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/>
                            </svg>
                            حذف
                        </button>

                    </div>

                </div>

            `).join("")

            : `
                <div class="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center">

                    <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                        <svg class="size-7" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M12 5v14M5 12h14"/>
                        </svg>
                    </div>

                    <h3 class="font-pelak text-sm font-bold text-slate-800">
                        هنوز موردی ثبت نشده است
                    </h3>

                    <p class="font-pelak text-xs font-medium text-slate-500">
                        برای شروع، یک مورد جدید اضافه کنید.
                    </p>

                </div>
            `;
    }


    // باز کردن فرم
    function openModal(item = null) {

        editingId = item?.id ?? null;

        input.value = item?.name ?? "";

        error.textContent = "نام را وارد کنید.";
        error.classList.add("hidden");

        document.querySelector("#category-modal-title").textContent =
            editingId ? "ویرایش مورد" : "افزودن مورد جدید";

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        input.focus();
    }


    // بستن فرم
    function closeModal() {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

        editingId = null;
        input.value = "";

        error.classList.add("hidden");
    }


    // ذخیره دسته‌بندی
    async function saveCategory() {

        const name = input.value.trim();

        if (!name) {

            error.textContent = "نام را وارد کنید.";
            error.classList.remove("hidden");

            return;
        }

        const items = lists[activeCategoryTab];

        const duplicate = items.some(item =>
            item.name.toLowerCase() === name.toLowerCase() &&
            item.id !== editingId
        );

        if (duplicate) {

            error.textContent = "این نام قبلاً ثبت شده است.";
            error.classList.remove("hidden");

            return;
        }

        saveButton.disabled = true;
        saveButton.textContent = "در حال ذخیره...";

        try {

            if (activeCategoryTab === "programs") {

                if (editingId) {

                    await apiRequest(
                        `${CATEGORY_API}${editingId}/`,
                        "PATCH",
                        { name }
                    );

                } else {

                    await apiRequest(
                        CATEGORY_API,
                        "POST",
                        { name }
                    );

                }

                await loadProgramCategories();

            } else {

                if (editingId) {

                    const item = items.find(item =>
                        item.id === editingId
                    );

                    if (item) item.name = name;

                } else {

                    items.push({
                        id: Date.now(),
                        name
                    });

                }

                renderList();
            }

            closeModal();

        } catch (err) {

            error.textContent = err.message;
            error.classList.remove("hidden");

        } finally {

            saveButton.disabled = false;
            saveButton.textContent = "ذخیره";

        }
    }


    // حذف دسته‌بندی
    async function deleteCategory(id) {

        const items = lists[activeCategoryTab];

        const item = items.find(item => item.id === id);

        if (!item) return;

        if (!confirm(`آیا از حذف «${item.name}» مطمئن هستید؟`)) {
            return;
        }

        if (activeCategoryTab === "programs") {

            try {

                await apiRequest(
                    `${CATEGORY_API}${id}/`,
                    "DELETE"
                );

                await loadProgramCategories();

            } catch (err) {

                alert(err.message);

            }

        } else {

            const index = items.findIndex(item => item.id === id);

            items.splice(index, 1);

            renderList();

        }
    }


    // تغییر تب‌ها
    document.querySelectorAll("[data-category-tab]").forEach(button => {

        button.addEventListener("click", () => {

            activeCategoryTab = button.dataset.categoryTab;

            document.querySelectorAll("[data-category-tab]").forEach(tab => {

                const active = tab.dataset.categoryTab === activeCategoryTab;

                tab.className = active
                    ? "category-tab rounded-xl border border-blue1 bg-blue1 px-5 py-3 font-pelak text-xs font-semibold text-white transition-all duration-200"
                    : "category-tab rounded-xl border border-slate-300 bg-white px-5 py-3 font-pelak text-xs font-semibold text-slate-600 transition-all duration-200 hover:bg-blue1/5";

            });

            renderList();

        });

    });


    // افزودن مورد جدید
    document.querySelector("#add-category").addEventListener("click", () => {
        openModal();
    });


    // دکمه‌های فرم
    document.querySelector("#close-category-modal")
        .addEventListener("click", closeModal);

    document.querySelector("#cancel-category")
        .addEventListener("click", closeModal);

    saveButton.addEventListener("click", saveCategory);


    // ثبت با Enter
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            saveCategory();
        }
    });


    // بستن مودال با کلیک روی فضای بیرونی
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal();
        }
    });


    // ویرایش، حذف و تلاش مجدد
    list.addEventListener("click", event => {

        const editButton = event.target.closest("[data-edit]");
        const deleteButton = event.target.closest("[data-delete]");
        const retryButton = event.target.closest("#retry-category-load");

        if (retryButton) {
            loadProgramCategories();
            return;
        }

        if (editButton) {

            const item = lists[activeCategoryTab].find(item =>
                item.id === Number(editButton.dataset.edit)
            );

            if (item) openModal(item);

        }

        if (deleteButton) {

            deleteCategory(Number(deleteButton.dataset.delete));

        }

    });


    // شروع
    if (!token) {

        list.innerHTML = `
            <div class="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center">
                <p class="font-pelak text-sm font-medium text-red-600">
                    دسترسی مدیر معتبر نیست. دوباره وارد شوید.
                </p>
            </div>
        `;

        return;
    }

    renderList();
    loadProgramCategories();

}
