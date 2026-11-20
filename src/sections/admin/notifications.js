
const ADMIN_NOTIFICATION_BASE = "http://127.0.0.1:8000/api/notifications/";

let adminInbox = [];
let adminPublished = [];
let adminNotificationTab = "inbox";
let adminNotificationFilter = "all";
let adminNotificationSearch = "";
let adminNotificationBusy = false;

const adminNotificationTypes = {
    general: { label: "عمومی", classes: "bg-amber-50 text-amber-700 border-amber-200" },
    account: { label: "حساب کاربری", classes: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    program: { label: "دوره و رویداد", classes: "bg-blue1/5 text-blue1 border-blue1/15" },
    system: { label: "سیستمی", classes: "bg-violet-50 text-violet-700 border-violet-200" }
};

function escapeAdminNotificationHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
}

function adminNotificationDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
    }).format(date);
}

function adminNotificationIsToday(value) {
    const date = new Date(value);
    const today = new Date();
    return !Number.isNaN(date.getTime()) &&
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate();
}

function adminNotificationToken() {
    return localStorage.getItem("adminToken");
}

async function adminNotificationRequest(path, options = {}) {
    const token = adminNotificationToken();
    if (!token) throw new Error("توکن مدیر پیدا نشد. دوباره وارد شوید.");

    const response = await fetch(`${ADMIN_NOTIFICATION_BASE}${path}`, {
        ...options,
        headers: {
            Authorization: `Token ${token}`,
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...(options.headers || {})
        }
    });

    if (response.status === 401 || response.status === 403) {
        throw new Error("دسترسی مدیر معتبر نیست. دوباره وارد شوید.");
    }

    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
        const detail = data?.detail || data?.title?.[0] || data?.message?.[0];
        throw new Error(typeof detail === "string" ? detail : "عملیات انجام نشد. دوباره تلاش کنید.");
    }
    return data;
}

function adminNotificationArray(data) {
    return Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
}

export function adminNotificationsSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                        <h2 class="text-xl font-bold text-slate-900">اعلان‌ها</h2>
                    </div>
                    <p class="mt-2 text-[13px] leading-7 text-slate-500">پیگیری فعالیت‌های سامانه و مدیریت اطلاعیه‌های کاربران</p>
                </div>
                <button id="open-admin-notification-form" type="button"
                    class="rounded-xl bg-blue1 px-5 py-3 text-xs font-semibold text-white hover:opacity-90">
                    + ایجاد اعلان جدید
                </button>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="text-xs text-slate-500">اعلان‌های دریافتی</p>
                    <strong id="admin-total-notifications" class="mt-3 block text-3xl font-bold text-slate-900">—</strong>
                </div>
                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="text-xs text-slate-500">خوانده‌نشده</p>
                    <strong id="admin-unread-notifications" class="mt-3 block text-3xl font-bold text-blue1">—</strong>
                </div>
                <div class="rounded-2xl border border-slate-200 bg-white p-5">
                    <p class="text-xs text-slate-500">اعلان‌های امروز</p>
                    <strong id="admin-today-notifications" class="mt-3 block text-3xl font-bold text-emerald-600">—</strong>
                </div>
            </div>

            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
                    <div id="admin-notification-tabs" class="flex flex-wrap gap-2">
                        <button type="button" data-admin-notification-tab="inbox" class="rounded-xl border px-4 py-2.5 text-xs font-semibold">صندوق اعلان‌های مدیر</button>
                        <button type="button" data-admin-notification-tab="published" class="rounded-xl border px-4 py-2.5 text-xs font-semibold">اطلاعیه‌های منتشرشده</button>
                    </div>
                    <button id="admin-notification-read-all" type="button"
                        class="hidden rounded-xl border border-blue1/20 bg-blue1/5 px-4 py-2.5 text-xs font-semibold text-blue1 disabled:opacity-50">
                        خواندن همه
                    </button>
                </div>

                <div class="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-5">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 id="admin-notification-list-title" class="text-sm font-bold text-slate-900">صندوق اعلان‌های مدیر</h3>
                            <p id="admin-notification-list-description" class="mt-1 text-xs text-slate-500">اعلان‌های اختصاصی و اطلاعیه‌های قابل مشاهده برای مدیر</p>
                        </div>
                        <input id="admin-notification-search" type="search" placeholder="جست‌وجو در اعلان‌ها..."
                            class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs outline-none focus:border-blue1 sm:w-64">
                    </div>
                    <div id="admin-notification-filters" class="flex flex-wrap gap-2">
                        <button type="button" data-admin-notification-type="all" class="rounded-xl border px-3 py-2 text-xs font-semibold">همه</button>
                        <button type="button" data-admin-notification-type="unread" class="rounded-xl border px-3 py-2 text-xs font-semibold">خوانده‌نشده</button>
                        <button type="button" data-admin-notification-type="general" class="rounded-xl border px-3 py-2 text-xs font-semibold">عمومی</button>
                        <button type="button" data-admin-notification-type="account" class="rounded-xl border px-3 py-2 text-xs font-semibold">حساب کاربری</button>
                        <button type="button" data-admin-notification-type="program" class="rounded-xl border px-3 py-2 text-xs font-semibold">دوره و رویداد</button>
                        <button type="button" data-admin-notification-type="system" class="rounded-xl border px-3 py-2 text-xs font-semibold">سیستمی</button>
                    </div>
                </div>
                <div class="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                    <span class="text-xs font-semibold text-slate-600">فهرست اعلان‌ها</span>
                    <span id="admin-notification-result-count" class="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">۰ مورد</span>
                </div>
                <div id="admin-notifications-list" class="flex flex-col gap-3 p-5">
                    <p class="py-12 text-center text-sm text-slate-500">در حال دریافت اعلان‌ها...</p>
                </div>
            </div>

            <div id="admin-create-notification-modal" role="dialog" aria-modal="true"
                class="fixed inset-0 z-[100] hidden items-center justify-center bg-slate-950/50 p-4">
                <div class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
                    <div class="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5">
                        <div>
                            <h3 class="text-base font-bold text-slate-900">ایجاد اعلان جدید</h3>
                            <p class="mt-1 text-xs text-slate-500">ارسال اطلاعیه عمومی برای کاربران سامانه</p>
                        </div>
                        <button id="close-admin-notification-modal" type="button" aria-label="بستن" class="rounded-xl border border-slate-200 px-3 py-2 text-slate-500">✕</button>
                    </div>
                    <form id="admin-create-notification-form" class="flex flex-col gap-5 overflow-y-auto p-6">
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <label class="flex flex-col gap-2 text-xs font-semibold text-slate-700">مخاطبان اعلان
                                <select id="admin-notification-audience" required class="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs">
                                    <option value="all">همه کاربران</option>
                                    <option value="normal">کاربران عادی</option>
                                    <option value="organizer">برگزارکنندگان</option>
                                </select>
                            </label>
                            <label class="flex flex-col gap-2 text-xs font-semibold text-slate-700">دسته‌بندی
                                <select id="admin-notification-category" required class="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs">
                                    <option value="general">عمومی</option>
                                    <option value="account">حساب کاربری</option>
                                    <option value="program">دوره و رویداد</option>
                                    <option value="system">سیستمی</option>
                                </select>
                            </label>
                        </div>
                        <label class="flex flex-col gap-2 text-xs font-semibold text-slate-700">عنوان اعلان
                            <input id="admin-notification-title" maxlength="100" required placeholder="عنوان اعلان را وارد کنید"
                                class="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue1">
                        </label>
                        <label class="flex flex-col gap-2 text-xs font-semibold text-slate-700">متن اعلان
                            <textarea id="admin-notification-description" maxlength="1000" rows="5" required placeholder="متن اطلاعیه را وارد کنید..."
                                class="resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm leading-7 outline-none focus:border-blue1"></textarea>
                        </label>
                        <div class="flex justify-end text-[11px] text-slate-500" id="admin-notification-char-count">۰ / ۱۰۰۰</div>
                        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                            <h4 class="mb-3 text-xs font-bold text-slate-700">پیش‌نمایش اعلان</h4>
                            <div class="rounded-xl border border-slate-200 bg-white p-4">
                                <h5 id="admin-notification-preview-title" class="break-words text-sm font-bold text-slate-900">عنوان اعلان</h5>
                                <p id="admin-notification-preview-description" class="mt-2 whitespace-pre-line break-words text-xs leading-7 text-slate-600">متن اعلان در این قسمت نمایش داده می‌شود.</p>
                            </div>
                        </div>
                        <p id="admin-notification-form-error" role="alert" class="hidden rounded-xl bg-red-50 p-3 text-xs text-red-700"></p>
                        <div class="flex gap-3 border-t border-slate-100 pt-4">
                            <button id="cancel-admin-notification" type="button" class="flex-1 rounded-xl bg-slate-100 px-4 py-3 text-xs font-semibold text-slate-600">انصراف</button>
                            <button id="admin-submit-notification" type="submit" class="flex-1 rounded-xl bg-blue1 px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">ثبت و ارسال اعلان</button>
                        </div>
                    </form>
                </div>
            </div>
            <div id="admin-notification-feedback" role="status" class="hidden rounded-xl border p-4 text-xs"></div>
        </section>
    `;
}

export function initAdminNotifications() {
    const root = document.querySelector("#admin-notifications-list");
    if (!root) return;

    const get = id => document.getElementById(id);
    const tabs = get("admin-notification-tabs");
    const filters = get("admin-notification-filters");
    const search = get("admin-notification-search");
    const readAll = get("admin-notification-read-all");
    const modal = get("admin-create-notification-modal");
    const form = get("admin-create-notification-form");
    const title = get("admin-notification-title");
    const description = get("admin-notification-description");
    const formError = get("admin-notification-form-error");
    const submit = get("admin-submit-notification");
    const feedback = get("admin-notification-feedback");

    adminInbox = [];
    adminPublished = [];
    adminNotificationTab = "inbox";
    adminNotificationFilter = "all";
    adminNotificationSearch = "";
    adminNotificationBusy = false;

    function notice(message, success = true) {
        feedback.textContent = message;
        feedback.className = `rounded-xl border p-4 text-xs ${success
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : "border-red-200 bg-red-50 text-red-700"}`;
    }

    function showError(message) {
        formError.textContent = message;
        formError.classList.remove("hidden");
    }

    function updatePreview() {
        get("admin-notification-preview-title").textContent = title.value.trim() || "عنوان اعلان";
        get("admin-notification-preview-description").textContent = description.value.trim() || "متن اعلان در این قسمت نمایش داده می‌شود.";
        get("admin-notification-char-count").textContent = `${description.value.length.toLocaleString("fa-IR")} / ۱۰۰۰`;
    }

    function openModal() {
        form.reset();
        formError.classList.add("hidden");
        updatePreview();
        modal.classList.replace("hidden", "flex");
        title.focus();
    }

    function closeModal() {
        modal.classList.replace("flex", "hidden");
        formError.classList.add("hidden");
    }

    function currentList() {
        return adminNotificationTab === "inbox" ? adminInbox : adminPublished;
    }

    function render() {
        const unread = adminInbox.filter(item => !item.is_read).length;
        get("admin-total-notifications").textContent = adminInbox.length.toLocaleString("fa-IR");
        get("admin-unread-notifications").textContent = unread.toLocaleString("fa-IR");
        get("admin-today-notifications").textContent = adminInbox.filter(item => adminNotificationIsToday(item.created_at)).length.toLocaleString("fa-IR");

        get("admin-notification-list-title").textContent = adminNotificationTab === "inbox"
            ? "صندوق اعلان‌های مدیر" : "اطلاعیه‌های منتشرشده";
        get("admin-notification-list-description").textContent = adminNotificationTab === "inbox"
            ? "اعلان‌های اختصاصی و اطلاعیه‌های قابل مشاهده برای مدیر"
            : "اطلاعیه‌های عمومی ایجادشده توسط مدیریت";

        readAll.classList.toggle("hidden", adminNotificationTab !== "inbox" || unread === 0);
        filters.querySelector('[data-admin-notification-type="unread"]').classList.toggle("hidden", adminNotificationTab !== "inbox");

        tabs.querySelectorAll("[data-admin-notification-tab]").forEach(button => {
            const active = button.dataset.adminNotificationTab === adminNotificationTab;
            button.className = `rounded-xl border px-4 py-2.5 text-xs font-semibold ${active
                ? "border-blue1 bg-blue1 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;
        });
        filters.querySelectorAll("[data-admin-notification-type]").forEach(button => {
            const active = button.dataset.adminNotificationType === adminNotificationFilter;
            button.className = `rounded-xl border px-3 py-2 text-xs font-semibold ${active
                ? "border-blue1 bg-blue1 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"}`;
            if (button.dataset.adminNotificationType === "unread" && adminNotificationTab !== "inbox") {
                button.classList.add("hidden");
            }
        });

        let result = currentList();
        if (adminNotificationFilter === "unread") result = result.filter(item => !item.is_read);
        else if (adminNotificationFilter !== "all") result = result.filter(item => item.category === adminNotificationFilter);
        if (adminNotificationSearch) {
            result = result.filter(item => `${item.title || ""} ${item.message || ""}`.toLowerCase().includes(adminNotificationSearch));
        }
        get("admin-notification-result-count").textContent = `${result.length.toLocaleString("fa-IR")} مورد`;

        if (!result.length) {
            root.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center text-sm text-slate-500">اعلانی مطابق فیلتر انتخاب‌شده وجود ندارد.</div>`;
            return;
        }

        root.innerHTML = result.map(item => {
            const type = adminNotificationTypes[item.category] || adminNotificationTypes.general;
            const published = adminNotificationTab === "published";
            const unreadItem = !published && !item.is_read;
            const audience = { all: "همه کاربران", normal: "کاربران عادی", organizer: "برگزارکنندگان" }[item.audience] || "عمومی";
            return `
                <article class="rounded-2xl border p-4 transition md:p-5 ${unreadItem
                    ? "border-blue1/20 bg-blue1/[0.035]"
                    : "border-slate-200 bg-white"}">
                    <div class="flex items-start justify-between gap-4">
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${type.classes}">${type.label}</span>
                                ${unreadItem ? '<span class="rounded-lg bg-blue1 px-2 py-1 text-[10px] text-white">جدید</span>' : ""}
                                ${published ? `<span class="rounded-lg bg-slate-100 px-2 py-1 text-[11px] text-slate-600">${audience}</span>` : ""}
                            </div>
                            <h4 class="mt-3 break-words text-sm font-bold leading-7 text-slate-900">${escapeAdminNotificationHTML(item.title)}</h4>
                            <p class="mt-2 whitespace-pre-line break-words text-[13px] leading-7 text-slate-600">${escapeAdminNotificationHTML(item.message)}</p>
                            <p class="mt-3 text-[11px] text-slate-400">${adminNotificationDate(item.created_at)}</p>
                        </div>
                        <div class="flex shrink-0 flex-col gap-2">
                            ${unreadItem ? `<button type="button" data-admin-read="${item.id}" class="rounded-lg border border-blue1/20 bg-white px-3 py-2 text-[11px] font-semibold text-blue1 disabled:opacity-50">خواندم</button>` : ""}
                            ${published ? `<button type="button" data-admin-delete-notification="${item.id}" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-600 disabled:opacity-50">حذف</button>` : ""}
                        </div>
                    </div>
                </article>`;
        }).join("");
    }

    async function load() {
        root.innerHTML = '<p class="py-12 text-center text-sm text-slate-500">در حال دریافت اعلان‌ها...</p>';
        try {
            const [inboxData, publishedData] = await Promise.all([
                adminNotificationRequest("my/"),
                adminNotificationRequest("admin/")
            ]);
            adminInbox = adminNotificationArray(inboxData);
            adminPublished = adminNotificationArray(publishedData);
            render();
        } catch (error) {
            root.innerHTML = `<div class="rounded-2xl bg-red-50 p-8 text-center text-sm text-red-700">
                ${escapeAdminNotificationHTML(error.message)}
                <button type="button" data-admin-retry-notifications class="mt-4 block w-full text-xs font-semibold text-blue1">تلاش مجدد</button>
            </div>`;
        }
    }

    tabs.onclick = event => {
        const button = event.target.closest("[data-admin-notification-tab]");
        if (!button) return;
        adminNotificationTab = button.dataset.adminNotificationTab;
        adminNotificationFilter = "all";
        render();
    };

    filters.onclick = event => {
        const button = event.target.closest("[data-admin-notification-type]");
        if (!button) return;
        adminNotificationFilter = button.dataset.adminNotificationType;
        render();
    };

    search.oninput = () => {
        adminNotificationSearch = search.value.trim().toLowerCase();
        render();
    };

    root.onclick = async event => {
        if (event.target.closest("[data-admin-retry-notifications]")) {
            await load();
            return;
        }
        if (adminNotificationBusy) return;

        const readButton = event.target.closest("[data-admin-read]");
        if (readButton) {
            adminNotificationBusy = true;
            readButton.disabled = true;
            try {
                const id = Number(readButton.dataset.adminRead);
                const data = await adminNotificationRequest(`my/${id}/read/`, { method: "PATCH" });
                const item = adminInbox.find(value => value.id === id);
                if (item) {
                    item.is_read = true;
                    item.read_at = data.read_at;
                }
                render();
            } catch (error) {
                notice(error.message, false);
                readButton.disabled = false;
            } finally {
                adminNotificationBusy = false;
            }
            return;
        }

        const deleteButton = event.target.closest("[data-admin-delete-notification]");
        if (!deleteButton || !confirm("آیا از حذف این اطلاعیه عمومی مطمئن هستید؟")) return;
        adminNotificationBusy = true;
        deleteButton.disabled = true;
        try {
            const id = Number(deleteButton.dataset.adminDeleteNotification);
            await adminNotificationRequest(`admin/${id}/`, { method: "DELETE" });
            adminPublished = adminPublished.filter(item => item.id !== id);
            adminInbox = adminInbox.filter(item => item.id !== id);
            render();
            notice("اطلاعیه با موفقیت حذف شد.");
        } catch (error) {
            notice(error.message, false);
            deleteButton.disabled = false;
        } finally {
            adminNotificationBusy = false;
        }
    };

    readAll.onclick = async () => {
        if (adminNotificationBusy) return;
        adminNotificationBusy = true;
        readAll.disabled = true;
        try {
            await adminNotificationRequest("my/read-all/", { method: "PATCH" });
            adminInbox.forEach(item => { item.is_read = true; });
            render();
            notice("همه اعلان‌های دریافتی خوانده شدند.");
        } catch (error) {
            notice(error.message, false);
        } finally {
            adminNotificationBusy = false;
            readAll.disabled = false;
        }
    };

    get("open-admin-notification-form").onclick = openModal;
    get("close-admin-notification-modal").onclick = closeModal;
    get("cancel-admin-notification").onclick = closeModal;
    modal.onclick = event => { if (event.target === modal) closeModal(); };
    title.oninput = updatePreview;
    description.oninput = updatePreview;

    form.onsubmit = async event => {
        event.preventDefault();
        formError.classList.add("hidden");
        const payload = {
            title: title.value.trim(),
            message: description.value.trim(),
            audience: get("admin-notification-audience").value,
            category: get("admin-notification-category").value
        };
        if (!payload.title || !payload.message) {
            showError("عنوان و متن اعلان را وارد کنید.");
            return;
        }
        if (payload.title.length > 100 || payload.message.length > 1000) {
            showError("طول عنوان یا متن اعلان بیشتر از حد مجاز است.");
            return;
        }
        submit.disabled = true;
        submit.textContent = "در حال ثبت...";
        try {
            await adminNotificationRequest("admin/", {
                method: "POST",
                body: JSON.stringify(payload)
            });
            closeModal();
            form.reset();
            updatePreview();
            adminNotificationTab = "published";
            adminNotificationFilter = "all";
            adminNotificationSearch = "";
            search.value = "";
            await load();
            notice("اطلاعیه با موفقیت ثبت و منتشر شد.");
        } catch (error) {
            showError(error.message);
        } finally {
            submit.disabled = false;
            submit.textContent = "ثبت و ارسال اعلان";
        }
    };

    if (!adminNotificationToken()) {
        root.innerHTML = '<p class="rounded-xl bg-red-50 p-8 text-center text-sm text-red-700">دسترسی مدیر معتبر نیست. دوباره وارد شوید.</p>';
        return;
    }
    load();
}
