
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
        <section class="flex flex-col gap-y-8">

            <!-- Header -->
            <div class="flex flex-col gap-y-2">

                <h1 class="font-pelak font-bold text-2xl text-gray-800">
                    مدیریت دسته‌بندی‌ها
                </h1>

                <p class="font-estedad text-sm text-gray-400">
                    دسته‌بندی برنامه‌ها و حوزه‌های فعالیت برگزارکنندگان را مدیریت کنید.
                </p>

            </div>


            <!-- Statistics -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">

                    <div class="w-12 h-12 shrink-0 rounded-xl bg-blue1/10 flex items-center justify-center text-blue1 text-xl">
                        ▦
                    </div>

                    <div class="flex flex-col gap-y-1">

                        <span class="font-estedad text-sm text-gray-400">
                            دسته‌بندی برنامه‌ها
                        </span>

                        <strong id="program-category-count" class="font-pelak text-2xl text-gray-800">
                            ۰
                        </strong>

                        <span class="font-estedad text-xs text-gray-400">
                            مشترک بین دوره‌ها و رویدادها
                        </span>

                    </div>

                </div>


                <div class="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-x-4">

                    <div class="w-12 h-12 shrink-0 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 text-xl">
                        ◈
                    </div>

                    <div class="flex flex-col gap-y-1">

                        <span class="font-estedad text-sm text-gray-400">
                            حوزه‌های فعالیت
                        </span>

                        <strong id="activity-category-count" class="font-pelak text-2xl text-gray-800">
                            ${activityFields.length.toLocaleString("fa-IR")}
                        </strong>

                        <span class="font-estedad text-xs text-gray-400">
                            قابل انتخاب در فرم درخواست ارتقای حساب
                        </span>

                    </div>

                </div>

            </div>


            <!-- Main Content -->
            <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">

                <!-- Header -->
                <div class="p-6 border-b border-gray-100 flex flex-col gap-y-5">

                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">

                        <div>
                            <h2 class="font-pelak font-bold text-lg text-gray-800">
                                مدیریت موارد
                            </h2>

                            <p class="font-estedad text-xs text-gray-400 mt-2">
                                دسته‌بندی‌های برنامه‌ها و حوزه‌های فعالیت را مدیریت کنید.
                            </p>
                        </div>

                        <button
                            id="add-category"
                            type="button"
                            class="flex items-center justify-center gap-x-2 bg-blue1 text-white px-5 py-3 rounded-xl font-estedad text-sm hover:opacity-90 transition"
                        >
                            <span class="text-lg">+</span>
                            افزودن مورد جدید
                        </button>

                    </div>


                    <!-- Tabs -->
                    <div class="flex flex-wrap items-center gap-3">

                        <button
                            data-category-tab="programs"
                            type="button"
                            class="category-tab px-5 py-3 rounded-xl font-estedad text-sm bg-blue1 text-white transition"
                        >
                            دسته‌بندی برنامه‌ها
                        </button>

                        <button
                            data-category-tab="activities"
                            type="button"
                            class="category-tab px-5 py-3 rounded-xl font-estedad text-sm border border-gray-200 text-gray-500 hover:border-blue1 transition"
                        >
                            حوزه‌های فعالیت
                        </button>

                    </div>

                </div>


                <!-- List Header -->
                <div class="px-6 py-4 bg-gray-50/70 flex items-center justify-between gap-3">

                    <div class="flex flex-col gap-y-1">

                        <span id="category-list-title" class="font-pelak font-bold text-sm text-gray-800">
                            دسته‌بندی دوره‌ها و رویدادها
                        </span>

                        <span class="font-estedad text-xs text-gray-400">
                            فهرست موارد ثبت‌شده
                        </span>

                    </div>

                    <span
                        id="category-list-count"
                        class="font-estedad text-xs text-gray-500 whitespace-nowrap"
                    ></span>

                </div>


                <!-- List -->
                <div id="category-list" class="p-6 flex flex-col gap-y-3">

                    <p class="text-center py-10 text-gray-400 font-estedad text-sm">
                        در حال دریافت اطلاعات...
                    </p>

                </div>

            </div>


            <!-- Modal -->
            <div
                id="category-modal"
                class="hidden fixed inset-0 z-50 bg-black/40 items-center justify-center p-4"
            >

                <div class="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl">

                    <div class="flex justify-between items-center p-6 border-b border-gray-100">

                        <div>
                            <h3 id="category-modal-title" class="font-pelak font-bold text-xl text-gray-800">
                                افزودن دسته‌بندی
                            </h3>

                            <p class="font-estedad text-xs text-gray-400 mt-2">
                                اطلاعات مورد جدید را وارد کنید.
                            </p>
                        </div>

                        <button
                            id="close-category-modal"
                            type="button"
                            class="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 text-2xl hover:bg-gray-100 transition"
                        >
                            ×
                        </button>

                    </div>


                    <div class="p-6 flex flex-col gap-y-5">

                        <div class="flex flex-col gap-y-3">

                            <label for="category-name" class="font-estedad text-sm text-gray-700">
                                نام مورد
                            </label>

                            <input
                                id="category-name"
                                type="text"
                                placeholder="نام را وارد کنید"
                                class="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue1 font-estedad text-sm transition"
                            >

                        </div>


                        <p
                            id="category-error"
                            class="hidden text-red-600 text-xs font-estedad"
                        >
                            نام را وارد کنید.
                        </p>


                        <div class="flex flex-col sm:flex-row gap-3">

                            <button
                                id="save-category"
                                type="button"
                                class="flex-1 bg-blue1 text-white rounded-xl py-3 font-estedad text-sm hover:opacity-90 transition"
                            >
                                ذخیره
                            </button>

                            <button
                                id="cancel-category"
                                type="button"
                                class="flex-1 bg-gray-100 text-gray-600 rounded-xl py-3 font-estedad text-sm hover:bg-gray-200 transition"
                            >
                                انصراف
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
            <p class="text-center py-10 text-gray-400 font-estedad text-sm">
                در حال دریافت دسته‌بندی‌ها...
            </p>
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
                <div class="flex flex-col items-center gap-y-3 py-12">

                    <span class="text-red-500 text-sm font-estedad">
                        ${escapeCategoryHTML(err.message)}
                    </span>

                    <button
                        type="button"
                        id="retry-category-load"
                        class="px-4 py-2 rounded-lg bg-blue1/10 text-blue1 font-estedad text-xs"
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

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-100 rounded-xl p-5 bg-white hover:bg-gray-50/50 transition">

                    <div class="flex items-center gap-x-4 min-w-0">

                        <span class="w-11 h-11 shrink-0 flex items-center justify-center bg-blue1/10 text-blue1 rounded-xl text-lg">
                            ◈
                        </span>

                        <div class="flex flex-col gap-y-1 min-w-0">

                            <span class="font-pelak font-bold text-sm text-gray-800">
                                ${escapeCategoryHTML(item.name)}
                            </span>

                            <span class="font-estedad text-xs text-gray-400">
                                ${activeCategoryTab === "programs"
                                    ? "قابل استفاده برای دوره و رویداد"
                                    : "قابل انتخاب در فرم ارتقای حساب"}
                            </span>

                        </div>

                    </div>


                    <div class="flex items-center gap-x-2">

                        <button
                            type="button"
                            data-edit="${item.id}"
                            class="px-4 py-2 rounded-lg bg-blue1/10 text-blue1 font-estedad text-xs hover:bg-blue1/15 transition"
                        >
                            ویرایش
                        </button>

                        <button
                            type="button"
                            data-delete="${item.id}"
                            class="px-4 py-2 rounded-lg bg-red-50 text-red-600 font-estedad text-xs hover:bg-red-100 transition"
                        >
                            حذف
                        </button>

                    </div>

                </div>

            `).join("")

            : `
                <div class="flex flex-col items-center gap-y-3 py-14">

                    <div class="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-2xl">
                        ◈
                    </div>

                    <h3 class="font-pelak font-bold text-sm text-gray-700">
                        هنوز موردی ثبت نشده است
                    </h3>

                    <p class="font-estedad text-xs text-gray-400">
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
                    ? "category-tab px-5 py-3 rounded-xl font-estedad text-sm bg-blue1 text-white transition"
                    : "category-tab px-5 py-3 rounded-xl font-estedad text-sm border border-gray-200 text-gray-500 hover:border-blue1 transition";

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
            <p class="text-center py-10 text-red-500 font-estedad text-sm">
                دسترسی مدیر معتبر نیست. دوباره وارد شوید.
            </p>
        `;

        return;
    }

    renderList();
    loadProgramCategories();

}
