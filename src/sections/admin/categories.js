
const CATEGORY_API = "http://127.0.0.1:8000/api/programs/admin/categories/";

const programCategories = [];

const activityFields = [
    { id: 1, name: "آموزش و پژوهش" },
    { id: 2, name: "فناوری و نوآوری" },
    { id: 3, name: "هنر و فرهنگ" },
    { id: 4, name: "خدمات و کسب‌وکار" },
];

let activeCategoryTab = "programs";


export function categoriesSection() {
    return `
        <section class="flex flex-col gap-y-8">

            <div class="flex flex-row justify-between items-center">
                <div class="flex flex-col gap-y-2">
                    <h1 class="font-pelak font-bold text-2xl">مدیریت دسته‌بندی‌ها</h1>
                    <p class="font-estedad text-sm text-gray-500">
                        دسته‌بندی برنامه‌ها و حوزه‌های فعالیت برگزارکنندگان را مدیریت کنید.
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-5">

                <div class="bg-blue2 rounded-2xl p-6 flex flex-col gap-y-3">
                    <div class="flex items-center justify-between">
                        <span class="font-estedad text-sm text-gray-500">دسته‌بندی برنامه‌ها</span>
                        <span class="p-3 rounded-xl bg-blue1/10 text-blue1">▦</span>
                    </div>

                    <strong id="program-category-count" class="font-pelak text-3xl">
                        0
                    </strong>

                    <span class="font-estedad text-xs text-gray-400">
                        مشترک بین دوره‌ها و رویدادها
                    </span>
                </div>

                <div class="bg-blue2 rounded-2xl p-6 flex flex-col gap-y-3">
                    <div class="flex items-center justify-between">
                        <span class="font-estedad text-sm text-gray-500">حوزه‌های فعالیت</span>
                        <span class="p-3 rounded-xl bg-blue1/10 text-blue1">◈</span>
                    </div>

                    <strong id="activity-category-count" class="font-pelak text-3xl">
                        ${activityFields.length}
                    </strong>

                    <span class="font-estedad text-xs text-gray-400">
                        قابل انتخاب در فرم درخواست ارتقای حساب
                    </span>
                </div>

            </div>


            <div class="bg-blue2 rounded-2xl p-6 flex flex-col gap-y-6">

                <div class="flex flex-row justify-between items-center">

                    <div class="flex gap-x-3">

                        <button data-category-tab="programs"
                            class="category-tab px-5 py-3 rounded-xl font-estedad text-sm bg-blue1 text-white">
                            دسته‌بندی برنامه‌ها
                        </button>

                        <button data-category-tab="activities"
                            class="category-tab px-5 py-3 rounded-xl font-estedad text-sm text-gray-500">
                            حوزه‌های فعالیت
                        </button>

                    </div>

                    <button id="add-category"
                        class="flex items-center gap-x-2 bg-blue1 text-white px-5 py-3 rounded-xl font-estedad text-sm">
                        <span class="text-lg">+</span>
                        افزودن مورد جدید
                    </button>

                </div>


                <div class="flex flex-row justify-between items-center">

                    <div>
                        <h2 id="category-list-title" class="font-pelak font-bold text-lg">
                            دسته‌بندی دوره‌ها و رویدادها
                        </h2>

                        <p class="font-estedad text-xs text-gray-400 mt-2">
                            دسته‌بندی‌های مشترک برای تمام برنامه‌ها
                        </p>
                    </div>

                    <span id="category-list-count"
                        class="font-estedad text-xs text-gray-500"></span>

                </div>


                <div id="category-list" class="flex flex-col gap-y-3"></div>

            </div>


            <div id="category-modal"
                class="hidden fixed inset-0 z-50 bg-black/40 items-center justify-center p-5">

                <div class="bg-white rounded-2xl w-full max-w-lg p-8 flex flex-col gap-y-6">

                    <div class="flex justify-between items-center">

                        <h3 id="category-modal-title" class="font-pelak font-bold text-xl">
                            افزودن دسته‌بندی
                        </h3>

                        <button id="close-category-modal"
                            class="text-gray-400 text-2xl">×</button>

                    </div>


                    <div class="flex flex-col gap-y-3">

                        <label class="font-estedad text-sm">نام مورد</label>

                        <input id="category-name"
                            type="text"
                            placeholder="نام را وارد کنید"
                            class="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-blue1 font-estedad text-sm">

                    </div>


                    <p id="category-error" class="hidden text-red-600 text-xs font-estedad">
                        نام را وارد کنید.
                    </p>


                    <div class="flex gap-x-3">

                        <button id="save-category"
                            class="flex-1 bg-blue1 text-white rounded-xl py-4 font-estedad text-sm">
                            ذخیره
                        </button>

                        <button id="cancel-category"
                            class="flex-1 bg-gray-100 rounded-xl py-4 font-estedad text-sm">
                            انصراف
                        </button>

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
                <p class="text-center py-10 text-red-500 font-estedad text-sm">
                    ${escapeCategoryHTML(err.message)}
                </p>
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
            `${items.length} مورد ثبت شده`;

        document.querySelector("#program-category-count").textContent =
            programCategories.length;

        document.querySelector("#activity-category-count").textContent =
            activityFields.length;


        list.innerHTML = items.length

            ? items.map(item => `

                <div class="flex items-center justify-between border border-gray-100 rounded-xl p-5 bg-white">

                    <div class="flex items-center gap-x-4">

                        <span class="w-10 h-10 flex items-center justify-center bg-blue1/10 text-blue1 rounded-xl">
                            ◈
                        </span>

                        <div class="flex flex-col gap-y-1">

                            <span class="font-estedad font-semibold text-sm">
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

                        <button data-edit="${item.id}"
                            class="px-4 py-2 rounded-lg bg-blue1/10 text-blue1 font-estedad text-xs">
                            ویرایش
                        </button>

                        <button data-delete="${item.id}"
                            class="px-4 py-2 rounded-lg bg-red-50 text-red-600 font-estedad text-xs">
                            حذف
                        </button>

                    </div>

                </div>

            `).join("")

            : `
                <p class="text-center py-10 text-gray-400 font-estedad text-sm">
                    هنوز موردی ثبت نشده است.
                </p>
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

                tab.classList.remove("bg-blue1", "text-white");
                tab.classList.add("text-gray-500");

            });

            button.classList.add("bg-blue1", "text-white");
            button.classList.remove("text-gray-500");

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


    // ویرایش و حذف
    list.addEventListener("click", event => {

        const editButton = event.target.closest("[data-edit]");
        const deleteButton = event.target.closest("[data-delete]");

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


// جلوگیری از تزریق HTML
function escapeCategoryHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[char]);

}
