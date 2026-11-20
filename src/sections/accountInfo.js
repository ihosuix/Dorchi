
const ACCOUNT_API = "http://127.0.0.1:8000/api/accounts/me/";
const PASSWORD_API = "http://127.0.0.1:8000/api/accounts/change-password/";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];

let accountState = {
    user: null,
    editing: false,
    saving: false,
    avatarFile: null,
    avatarPreview: null,
    avatarRemoved: false
};

const icons = {
    user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>`,
    edit: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"/></svg>`,
    camera: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h-4L8 7H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-3Z"/><circle cx="12" cy="13" r="3"/></svg>`,
    shield: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>`,
    phone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-3.3 2A19.8 19.8 0 0 1 2.1 5.3 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.2 10a16 16 0 0 0 6.8 6.8l1.5-1.8a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z"/></svg>`,
    building: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 7h1m6 0h1M8 12h1m6 0h1"/></svg>`,
    lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
    arrow: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    upload: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5"/><path d="M4 16v4h16v-4"/></svg>`,
    trash: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18m-2 0-1 14H6L5 6m3 0V4h8v2M10 10v7m4-7v7"/></svg>`
};


function profileField(
    id,
    label,
    icon,
    placeholder,
    type = "text",
    readonly = false
) {
    return `
        <div class="flex flex-col gap-3 min-w-0">
            <label for="${id}" class="font-pelak font-medium text-xs text-gray-600">
                ${label}
            </label>

            <div class="relative">
                <span class="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    ${icon}
                </span>

                <input
                    id="${id}"
                    type="${type}"
                    placeholder="${placeholder}"
                    ${readonly ? "readonly" : "disabled"}
                    class="account-field w-full h-[60px] rounded-2xl
                           border border-gray-200 bg-gray-50
                           pr-14 pl-5 font-pelak text-sm text-gray-800
                           placeholder:text-gray-400 outline-none
                           transition-colors duration-200
                           focus:border-blue1 focus:bg-white
                           disabled:cursor-default read-only:cursor-default"
                >
            </div>

            <p
                id="${id}-error"
                class="hidden font-pelak text-[11px] text-red-600 leading-6"
            ></p>
        </div>
    `;
}


function passwordField(id, label, placeholder, autocomplete) {
    return `
        <div class="flex flex-col gap-3 min-w-0">
            <label for="${id}" class="font-pelak text-xs font-medium text-gray-700">
                ${label}
            </label>

            <div class="relative">
                <input
                    id="${id}"
                    type="password"
                    autocomplete="${autocomplete}"
                    placeholder="${placeholder}"
                    class="w-full h-14 rounded-2xl border border-gray-200
                           bg-gray-50 px-5 pl-20 font-pelak text-sm
                           outline-none focus:bg-white focus:border-blue1
                           transition-colors"
                >

                <button
                    type="button"
                    data-show-password="${id}"
                    class="absolute left-4 top-1/2 -translate-y-1/2
                           font-pelak text-xs text-blue1"
                >
                    نمایش
                </button>
            </div>
        </div>
    `;
}


export function accountInfoSection() {
    return `
        <section id="account-profile" dir="rtl" class="flex flex-col gap-7 pb-10">

            <!-- Page Heading -->
            <div class="flex flex-wrap justify-between items-center gap-4">
                <div class="flex flex-col gap-2">
                    <h2 class="font-pelak font-semibold text-lg text-gray-900">
                        حساب کاربری من
                    </h2>
                    <p class="font-pelak text-sm text-gray-500">
                        مدیریت اطلاعات شخصی، تصویر پروفایل و امنیت حساب
                    </p>
                </div>

                <div class="flex items-center gap-2 rounded-xl bg-blue2 px-4 py-3">
                    <span class="text-blue1">${icons.shield}</span>
                    <span class="font-pelak text-xs font-medium text-blue1">
                        تنظیمات حساب
                    </span>
                </div>
            </div>

            <!-- Profile Header -->
            <section class="rounded-[28px] border border-gray-200 bg-white p-6 md:px-8 md:py-8">

                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

                    <div class="flex flex-col sm:flex-row items-center gap-5">

                        <div class="relative shrink-0">
                            <div
                                id="profile-avatar"
                                class="w-24 h-24 rounded-full bg-blue2 border-4
                                       border-white ring-1 ring-gray-200
                                       overflow-hidden flex items-center justify-center"
                            >
                                <span class="text-blue1">${icons.user}</span>
                            </div>

                            <button
                                id="profile-avatar-trigger"
                                type="button"
                                disabled
                                aria-label="تغییر تصویر پروفایل"
                                class="hidden absolute bottom-0 left-0 w-9 h-9
                                       rounded-full bg-blue1 text-white
                                       border-[3px] border-white items-center
                                       justify-center shadow-sm"
                            >
                                ${icons.camera}
                            </button>
                        </div>

                        <div class="flex flex-col items-center sm:items-start gap-2">
                            <h3
                                id="profile-display-name"
                                class="font-pelak font-semibold text-base text-gray-900"
                            >
                                در حال دریافت اطلاعات...
                            </h3>

                            <p
                                id="profile-display-username"
                                dir="ltr"
                                class="font-estedad text-sm text-gray-500"
                            ></p>

                            <span
                                id="profile-role-badge"
                                class="inline-flex items-center rounded-lg bg-blue2
                                       px-3 py-1.5 font-pelak text-[11px] text-blue1"
                            >
                                کاربر عادی
                            </span>
                        </div>
                    </div>

                    <button
                        id="profile-edit-button"
                        type="button"
                        disabled
                        class="flex shrink-0 items-center justify-center gap-2.5
                               h-12 px-6 rounded-xl bg-blue1 text-white
                               font-pelak font-semibold text-xs
                               hover:bg-blue1/90 transition-colors
                               disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        ${icons.edit}
                        <span>ویرایش پروفایل</span>
                    </button>
                </div>

                <!-- Avatar Actions -->
                <div
                    id="profile-avatar-controls"
                    class="hidden flex-col sm:flex-row sm:items-center gap-3
                           mt-7 pt-6 border-t border-gray-100"
                >
                    <div class="flex flex-col sm:flex-row items-stretch gap-3">
                        <button
                            id="profile-upload-button"
                            type="button"
                            class="flex shrink-0 items-center justify-center gap-2.5
                                   h-11 px-5 rounded-xl border border-gray-200
                                   font-pelak text-xs text-gray-700
                                   hover:bg-gray-50 transition-colors"
                        >
                            ${icons.upload}
                            تغییر تصویر
                        </button>

                        <button
                            id="profile-remove-button"
                            type="button"
                            class="flex shrink-0 items-center justify-center gap-2
                                   h-11 px-5 rounded-xl font-pelak text-xs
                                   text-red-600 hover:bg-red-50 transition-colors
                                   disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            ${icons.trash}
                            حذف تصویر
                        </button>
                    </div>

                    <p class="font-pelak text-[11px] text-gray-400 leading-6 sm:mr-auto">
                        فرمت JPG، PNG یا WebP — حداکثر ۲ مگابایت
                    </p>
                </div>

                <input
                    id="profile-avatar-file"
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    class="hidden"
                >
            </section>

            <!-- Personal Information -->
            <section class="rounded-[28px] border border-gray-200 bg-white p-6 md:p-8">

                <div class="flex items-center justify-between gap-4 mb-8">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-blue2 text-blue1 flex items-center justify-center">
                            ${icons.user}
                        </div>

                        <div class="flex flex-col gap-2">
                            <h3 class="font-pelak font-semibold text-base">
                                اطلاعات شخصی
                            </h3>
                            <p class="font-pelak text-xs text-gray-500">
                                اطلاعات اصلی حساب شما
                            </p>
                        </div>
                    </div>

                    <span
                        id="profile-view-status"
                        class="font-pelak text-xs text-gray-400 shrink-0"
                    >
                        فقط نمایش
                    </span>
                </div>

                <div
                    id="profile-loading"
                    class="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                    ${Array.from({ length: 6 }, () => `
                        <div class="flex flex-col gap-3 animate-pulse">
                            <div class="h-3 w-24 rounded bg-gray-100"></div>
                            <div class="h-[60px] rounded-2xl bg-gray-100"></div>
                        </div>
                    `).join("")}
                </div>

                <form id="profile-form" class="hidden flex-col gap-7" novalidate>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-6">

                        ${profileField(
                            "profile-full-name",
                            "نام و نام خانوادگی",
                            icons.user,
                            "نام و نام خانوادگی خود را وارد کنید"
                        )}

                        ${profileField(
                            "profile-username",
                            "نام کاربری",
                            icons.user,
                            "نام کاربری",
                            "text",
                            true
                        )}

                        ${profileField(
                            "profile-phone",
                            "شماره موبایل",
                            icons.phone,
                            "09123456789",
                            "tel"
                        )}

                        ${profileField(
                            "profile-email",
                            "آدرس ایمیل",
                            icons.mail,
                            "example@email.com",
                            "email"
                        )}

                        ${profileField(
                            "profile-role",
                            "نوع حساب",
                            icons.shield,
                            "نوع حساب",
                            "text",
                            true
                        )}

                        <div id="profile-organization-wrapper" class="hidden">
                            ${profileField(
                                "profile-organization",
                                "نام مجموعه",
                                icons.building,
                                "ثبت نشده",
                                "text",
                                true
                            )}
                        </div>
                    </div>

                    <div
                        id="profile-form-message"
                        role="status"
                        aria-live="polite"
                        class="hidden rounded-2xl px-5 py-4 font-pelak text-xs leading-7"
                    ></div>

                    <!-- Edit Actions -->
                    <div
                        id="profile-edit-actions"
                        class="hidden flex-col lg:flex-row lg:items-center
                               lg:justify-between gap-5 border-t border-gray-100 pt-7"
                    >
                        <p class="font-pelak text-xs text-gray-500 leading-7">
                            نام کاربری و نوع حساب از این بخش قابل تغییر نیستند.
                        </p>

                        <div class="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                            <button
                                id="profile-cancel-button"
                                type="button"
                                class="shrink-0 w-full sm:w-auto h-12 px-7 rounded-xl
                                       border border-gray-200 font-pelak text-xs
                                       font-medium hover:bg-gray-50 transition-colors"
                            >
                                انصراف
                            </button>

                            <button
                                id="profile-save-button"
                                type="submit"
                                class="shrink-0 w-full sm:w-auto h-12 px-7 rounded-xl
                                       bg-blue1 text-white font-pelak font-semibold
                                       text-xs hover:bg-blue1/90 transition-colors
                                       disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                ذخیره تغییرات
                            </button>
                        </div>
                    </div>
                </form>

                <div
                    id="profile-load-error"
                    class="hidden rounded-2xl bg-red-50 text-red-700 p-5 font-pelak text-xs"
                ></div>
            </section>

            <!-- Account Security -->
            <section class="rounded-[28px] border border-gray-200 bg-white p-6 md:p-8">

                <div class="flex items-center gap-4 mb-7">
                    <div class="w-12 h-12 rounded-2xl bg-blue2 text-blue1 flex items-center justify-center">
                        ${icons.shield}
                    </div>

                    <div class="flex flex-col gap-2">
                        <h3 class="font-pelak font-semibold text-base">
                            امنیت حساب
                        </h3>
                        <p class="font-pelak text-xs text-gray-500">
                            مدیریت رمز عبور و محافظت از حساب کاربری
                        </p>
                    </div>
                </div>

                <div class="rounded-2xl border border-gray-200 overflow-hidden">

                    <button
                        id="profile-password-toggle"
                        type="button"
                        aria-expanded="false"
                        class="w-full flex items-center justify-between gap-4
                               p-5 md:p-6 hover:bg-gray-50 transition-colors"
                    >
                        <div class="flex items-center gap-4">
                            <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center">
                                ${icons.lock}
                            </div>

                            <div class="flex flex-col items-start gap-2">
                                <span class="font-pelak font-semibold text-sm">
                                    تغییر رمز عبور
                                </span>
                                <span class="font-pelak text-xs text-gray-500">
                                    رمز عبور حساب خود را به‌روزرسانی کنید
                                </span>
                            </div>
                        </div>

                        <span
                            id="profile-password-arrow"
                            class="text-gray-500 transition-transform duration-200"
                        >
                            ${icons.arrow}
                        </span>
                    </button>

                    <div
                        id="profile-password-panel"
                        class="hidden border-t border-gray-100 p-5 md:p-6"
                    >
                        <form id="profile-password-form" class="flex flex-col gap-6" novalidate>

                            ${passwordField(
                                "profile-current-password",
                                "رمز عبور فعلی",
                                "رمز عبور فعلی را وارد کنید",
                                "current-password"
                            )}

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                                ${passwordField(
                                    "profile-new-password",
                                    "رمز عبور جدید",
                                    "حداقل ۸ کاراکتر",
                                    "new-password"
                                )}

                                ${passwordField(
                                    "profile-confirm-password",
                                    "تکرار رمز عبور جدید",
                                    "رمز جدید را تکرار کنید",
                                    "new-password"
                                )}
                            </div>

                            <div class="rounded-2xl bg-gray-50 p-5 flex flex-col gap-3">

                                <div class="flex items-center justify-between gap-4">
                                    <span class="font-pelak text-xs text-gray-600">
                                        قدرت رمز عبور
                                    </span>
                                    <span
                                        id="profile-password-strength-label"
                                        class="font-pelak text-xs text-gray-400"
                                    >
                                        هنوز وارد نشده
                                    </span>
                                </div>

                                <div class="grid grid-cols-4 gap-2" dir="ltr">
                                    <span data-strength-bar class="h-1.5 rounded-full bg-gray-200"></span>
                                    <span data-strength-bar class="h-1.5 rounded-full bg-gray-200"></span>
                                    <span data-strength-bar class="h-1.5 rounded-full bg-gray-200"></span>
                                    <span data-strength-bar class="h-1.5 rounded-full bg-gray-200"></span>
                                </div>

                                <p class="font-pelak text-xs text-gray-500 leading-7">
                                    بهتر است از حروف، اعداد و نمادها در رمز عبور استفاده کنید.
                                </p>
                            </div>

                            <div
                                id="profile-password-message"
                                role="status"
                                aria-live="polite"
                                class="hidden rounded-xl px-5 py-4 font-pelak text-xs leading-7"
                            ></div>

                            <div class="flex justify-end">
                                <button
                                    id="profile-password-save-button"
                                    type="submit"
                                    class="w-full sm:w-auto h-12 px-7 rounded-xl bg-blue1
                                           text-white font-pelak font-semibold text-xs
                                           hover:bg-blue1/90 transition-colors
                                           disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    ذخیره رمز عبور جدید
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </section>
    `;
}


// Helpers
function el(id) {
    return document.getElementById(id);
}

function setValue(id, value) {
    const input = el(id);
    if (input) input.value = value ?? "";
}

function getValue(id) {
    return el(id)?.value.trim() || "";
}

function showMessage(id, message, type = "error") {
    const box = el(id);
    if (!box) return;

    box.textContent = message;
    box.className = "rounded-2xl px-5 py-4 font-pelak text-xs leading-7";

    if (type === "success") {
        box.classList.add("bg-green-50", "text-green-700");
    } else if (type === "info") {
        box.classList.add("bg-blue2", "text-blue1");
    } else {
        box.classList.add("bg-red-50", "text-red-700");
    }
}

function hideMessage(id) {
    el(id)?.classList.add("hidden");
}

function normalizeUser(data = {}) {
    const profile = data.profile || {};

    return {
        username: data.username || "",
        fullName: data.full_name ?? profile.full_name ?? "",
        phone: data.phone ?? profile.phone ?? "",
        email: data.email ?? "",
        userType: data.user_type || profile.user_type || "normal",
        organizationName: data.organization_name ?? profile.organization_name ?? "",
        avatar: data.avatar ?? profile.avatar ?? ""
    };
}

function getAvatarPlaceholder() {
    return `
        <span class="text-blue1">
            <svg width="50" height="50" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="1.3"
                 stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="4"/>
                <path d="M4 21a8 8 0 0 1 16 0"/>
            </svg>
        </span>
    `;
}

function renderAvatar() {
    const container = el("profile-avatar");
    if (!container) return;

    const url = accountState.avatarRemoved
        ? ""
        : accountState.avatarPreview || accountState.user?.avatar || "";

    if (!url) {
        container.innerHTML = getAvatarPlaceholder();
        return;
    }

    const img = document.createElement("img");
    img.src = url;
    img.alt = "تصویر پروفایل";
    img.className = "w-full h-full object-cover";

    img.onerror = () => {
        if (container.contains(img)) {
            container.innerHTML = getAvatarPlaceholder();
        }
    };

    container.replaceChildren(img);
}

function clearAvatarSelection() {
    if (accountState.avatarPreview) {
        URL.revokeObjectURL(accountState.avatarPreview);
    }

    accountState.avatarFile = null;
    accountState.avatarPreview = null;

    const fileInput = el("profile-avatar-file");
    if (fileInput) fileInput.value = "";
}

function resetAvatarChanges() {
    clearAvatarSelection();
    accountState.avatarRemoved = false;
}

function updateRemoveButton() {
    const button = el("profile-remove-button");
    if (!button) return;

    const hasAvatar = Boolean(
        accountState.avatarFile ||
        (!accountState.avatarRemoved && accountState.user?.avatar)
    );

    button.disabled =
        !accountState.editing ||
        accountState.saving ||
        !hasAvatar;
}

function populateProfile() {
    const user = accountState.user;
    if (!user) return;

    setValue("profile-full-name", user.fullName);
    setValue("profile-username", user.username);
    setValue("profile-phone", user.phone);
    setValue("profile-email", user.email);

    setValue(
        "profile-role",
        user.userType === "organizer" ? "برگزارکننده" : "کاربر عادی"
    );

    setValue("profile-organization", user.organizationName);

    el("profile-organization-wrapper")?.classList.toggle(
        "hidden",
        user.userType !== "organizer"
    );

    if (el("profile-display-name")) {
        el("profile-display-name").textContent =
            user.fullName || user.username || "کاربر دورچی";
    }

    if (el("profile-display-username")) {
        el("profile-display-username").textContent =
            user.username ? `@${user.username}` : "";
    }

    if (el("profile-role-badge")) {
        el("profile-role-badge").textContent =
            user.userType === "organizer" ? "برگزارکننده" : "کاربر عادی";
    }

    renderAvatar();
    updateRemoveButton();
}

function setEditMode(editing) {
    accountState.editing = editing;

    ["profile-full-name", "profile-phone", "profile-email"].forEach(id => {
        const input = el(id);
        if (!input) return;

        input.disabled = !editing;
        input.classList.toggle("bg-white", editing);
        input.classList.toggle("bg-gray-50", !editing);
    });

    el("profile-edit-button")?.classList.toggle("hidden", editing);

    const editActions = el("profile-edit-actions");

    if (editActions) {
        editActions.classList.toggle("hidden", !editing);
        editActions.classList.toggle("flex", editing);
    }

    const avatarControls = el("profile-avatar-controls");

    if (avatarControls) {
        avatarControls.classList.toggle("hidden", !editing);
        avatarControls.classList.toggle("flex", editing);
    }

    const avatarTrigger = el("profile-avatar-trigger");

    if (avatarTrigger) {
        avatarTrigger.disabled = !editing;
        avatarTrigger.classList.toggle("hidden", !editing);
        avatarTrigger.classList.toggle("flex", editing);
    }

    if (el("profile-view-status")) {
        el("profile-view-status").textContent =
            editing ? "در حال ویرایش" : "فقط نمایش";
    }

    updateRemoveButton();
}

function hasChanges() {
    const user = accountState.user;
    if (!user) return false;

    return (
        getValue("profile-full-name") !== user.fullName ||
        getValue("profile-phone") !== user.phone ||
        getValue("profile-email") !== user.email ||
        accountState.avatarFile !== null ||
        accountState.avatarRemoved
    );
}

function clearFieldErrors() {
    ["profile-full-name", "profile-phone", "profile-email"].forEach(id => {
        el(`${id}-error`)?.classList.add("hidden");
        el(id)?.classList.remove("border-red-400");
    });
}

function fieldError(id, message) {
    el(id)?.classList.add("border-red-400");

    const error = el(`${id}-error`);

    if (error) {
        error.textContent = message;
        error.classList.remove("hidden");
    }
}

function validateProfile() {
    clearFieldErrors();

    let valid = true;

    const fullName = getValue("profile-full-name");
    const phone = getValue("profile-phone");
    const email = getValue("profile-email");

    if (fullName && fullName.length < 3) {
        fieldError(
            "profile-full-name",
            "نام و نام خانوادگی باید حداقل ۳ کاراکتر داشته باشد."
        );
        valid = false;
    }

    if (phone && !/^09\d{9}$/.test(phone)) {
        fieldError(
            "profile-phone",
            "شماره موبایل باید ۱۱ رقم و با 09 شروع شود."
        );
        valid = false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fieldError(
            "profile-email",
            "آدرس ایمیل معتبر نیست."
        );
        valid = false;
    }

    return valid;
}

function updatePasswordStrength(password) {
    const label = el("profile-password-strength-label");

    const bars = document.querySelectorAll(
        "#account-profile [data-strength-bar]"
    );

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/i.test(password) && /\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (!password) score = 0;

    const labels = [
        "هنوز وارد نشده",
        "ضعیف",
        "متوسط",
        "خوب",
        "قوی"
    ];

    const colors = [
        "bg-gray-200",
        "bg-red-400",
        "bg-orange-400",
        "bg-yellow",
        "bg-green-500"
    ];

    if (label) label.textContent = labels[score];

    bars.forEach((bar, index) => {
        bar.classList.remove(...colors);
        bar.classList.add(
            index < score ? colors[score] : "bg-gray-200"
        );
    });
}

function getApiError(data, fallback) {
    if (!data || typeof data !== "object") return fallback;

    const messages = Object.values(data)
        .flat(Infinity)
        .filter(value => typeof value === "string");

    return messages.join(" ") || fallback;
}

async function loadProfile() {
    const token = localStorage.getItem("token");

    if (!token) {
        el("profile-loading")?.classList.add("hidden");

        showMessage(
            "profile-load-error",
            "برای مشاهده اطلاعات حساب وارد شوید."
        );

        return;
    }

    try {
        const response = await fetch(ACCOUNT_API, {
            headers: {
                Authorization: `Token ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("دریافت اطلاعات حساب با مشکل مواجه شد.");
        }

        const data = await response.json();

        accountState.user = normalizeUser(data);
        populateProfile();

        const form = el("profile-form");

        form?.classList.remove("hidden");
        form?.classList.add("flex");

        if (el("profile-edit-button")) {
            el("profile-edit-button").disabled = false;
        }

    } catch (error) {
        showMessage(
            "profile-load-error",
            error.message || "خطا در دریافت اطلاعات حساب."
        );
    } finally {
        el("profile-loading")?.classList.add("hidden");
    }
}


export function initAccountInfo() {
    if (!el("account-profile")) return;

    clearAvatarSelection();

    accountState = {
        user: null,
        editing: false,
        saving: false,
        avatarFile: null,
        avatarPreview: null,
        avatarRemoved: false
    };

    loadProfile();

    // ورود به حالت ویرایش
    el("profile-edit-button")?.addEventListener("click", () => {
        if (!accountState.user) return;

        hideMessage("profile-form-message");
        clearFieldErrors();
        setEditMode(true);
    });

    // انصراف از ویرایش
    el("profile-cancel-button")?.addEventListener("click", () => {
        if (accountState.saving) return;

        if (
            hasChanges() &&
            !confirm("تغییرات ذخیره نشده‌اند. انصراف می‌دهید؟")
        ) {
            return;
        }

        resetAvatarChanges();
        clearFieldErrors();
        populateProfile();
        hideMessage("profile-form-message");
        setEditMode(false);
    });

    // انتخاب تصویر
    const openPicker = () => {
        if (accountState.editing && !accountState.saving) {
            el("profile-avatar-file")?.click();
        }
    };

    el("profile-avatar-trigger")?.addEventListener("click", openPicker);
    el("profile-upload-button")?.addEventListener("click", openPicker);

    el("profile-avatar-file")?.addEventListener("change", event => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!AVATAR_TYPES.includes(file.type)) {
            showMessage(
                "profile-form-message",
                "فرمت تصویر باید JPG، PNG یا WebP باشد."
            );
            event.target.value = "";
            return;
        }

        if (file.size > MAX_AVATAR_SIZE) {
            showMessage(
                "profile-form-message",
                "حجم تصویر نباید بیشتر از ۲ مگابایت باشد."
            );
            event.target.value = "";
            return;
        }

        clearAvatarSelection();

        accountState.avatarFile = file;
        accountState.avatarPreview = URL.createObjectURL(file);
        accountState.avatarRemoved = false;

        renderAvatar();
        updateRemoveButton();
        hideMessage("profile-form-message");
    });

    // حذف تصویر پروفایل
    el("profile-remove-button")?.addEventListener("click", () => {
        if (!accountState.editing || accountState.saving) return;

        const hasSavedAvatar = Boolean(accountState.user?.avatar);
        const hasNewAvatar = Boolean(accountState.avatarFile);

        if (!hasSavedAvatar && !hasNewAvatar) {
            showMessage(
                "profile-form-message",
                "تصویری برای حذف وجود ندارد.",
                "info"
            );
            return;
        }

        clearAvatarSelection();

        accountState.avatarRemoved = hasSavedAvatar;

        renderAvatar();
        updateRemoveButton();

        showMessage(
            "profile-form-message",
            hasSavedAvatar
                ? "تصویر انتخاب‌شده برای حذف است. برای ثبت نهایی، ذخیره تغییرات را بزنید."
                : "تصویر انتخاب‌شده لغو شد.",
            "info"
        );
    });

    // ذخیره اطلاعات پروفایل
    el("profile-form")?.addEventListener("submit", async event => {
        event.preventDefault();

        if (
            !accountState.editing ||
            !accountState.user ||
            accountState.saving
        ) {
            return;
        }

        if (!validateProfile()) return;

        if (!hasChanges()) {
            showMessage(
                "profile-form-message",
                "هیچ تغییری در اطلاعات ایجاد نشده است.",
                "info"
            );
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            showMessage(
                "profile-form-message",
                "ابتدا وارد حساب کاربری شوید."
            );
            return;
        }

        const fullName = getValue("profile-full-name");
        const phone = getValue("profile-phone");
        const email = getValue("profile-email");

        let requestBody;
        const requestHeaders = {
            Authorization: `Token ${token}`
        };

        if (accountState.avatarRemoved) {
            // حذف تصویر با JSON و مقدار null
            requestHeaders["Content-Type"] = "application/json";

            requestBody = JSON.stringify({
                full_name: fullName,
                phone: phone,
                email: email,
                avatar: null
            });

        } else {
            // ذخیره اطلاعات یا آپلود تصویر با FormData
            const formData = new FormData();

            formData.append("full_name", fullName);
            formData.append("phone", phone);
            formData.append("email", email);

            if (accountState.avatarFile) {
                formData.append("avatar", accountState.avatarFile);
            }

            requestBody = formData;
        }

        const saveButton = el("profile-save-button");
        const cancelButton = el("profile-cancel-button");
        const uploadButton = el("profile-upload-button");

        accountState.saving = true;

        saveButton.disabled = true;
        cancelButton.disabled = true;
        if (uploadButton) uploadButton.disabled = true;

        saveButton.textContent = "در حال ذخیره...";

        updateRemoveButton();
        hideMessage("profile-form-message");

        try {
            const response = await fetch(ACCOUNT_API, {
                method: "PATCH",
                headers: requestHeaders,
                body: requestBody
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    getApiError(result, "ذخیره اطلاعات انجام نشد.")
                );
            }

            accountState.user = normalizeUser(result.user || result);

            resetAvatarChanges();
            populateProfile();
            clearFieldErrors();
            setEditMode(false);

            // به‌روزرسانی هدر داشبورد
            window.dispatchEvent(
                new Event("dashboard-profile-updated")
            );

            showMessage(
                "profile-form-message",
                "اطلاعات حساب با موفقیت ذخیره شد.",
                "success"
            );

        } catch (error) {
            showMessage(
                "profile-form-message",
                error.message || "خطا در ذخیره اطلاعات."
            );

        } finally {
            accountState.saving = false;

            saveButton.disabled = false;
            cancelButton.disabled = false;
            if (uploadButton) uploadButton.disabled = false;

            saveButton.textContent = "ذخیره تغییرات";

            updateRemoveButton();
        }
    });

    // باز و بسته کردن بخش تغییر رمز
    el("profile-password-toggle")?.addEventListener("click", () => {
        const panel = el("profile-password-panel");
        const opening = panel?.classList.contains("hidden");

        panel?.classList.toggle("hidden", !opening);

        el("profile-password-toggle")?.setAttribute(
            "aria-expanded",
            String(opening)
        );

        el("profile-password-arrow")?.classList.toggle(
            "rotate-90",
            opening
        );
    });

    // نمایش و مخفی کردن رمزها
    document.querySelectorAll(
        "#account-profile [data-show-password]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            const input = el(button.dataset.showPassword);
            if (!input) return;

            const visible = input.type === "password";
            input.type = visible ? "text" : "password";
            button.textContent = visible ? "مخفی" : "نمایش";
        });
    });

    // قدرت رمز عبور
    el("profile-new-password")?.addEventListener("input", event => {
        updatePasswordStrength(event.target.value);
    });

    // تغییر رمز عبور
    el("profile-password-form")?.addEventListener("submit", async event => {
        event.preventDefault();

        const current = el("profile-current-password").value;
        const next = el("profile-new-password").value;
        const confirmPassword = el("profile-confirm-password").value;

        hideMessage("profile-password-message");

        if (!current || !next || !confirmPassword) {
            showMessage(
                "profile-password-message",
                "تمام فیلدهای رمز عبور را تکمیل کنید."
            );
            return;
        }

        if (next.length < 8) {
            showMessage(
                "profile-password-message",
                "رمز جدید باید حداقل ۸ کاراکتر داشته باشد."
            );
            return;
        }

        if (current === next) {
            showMessage(
                "profile-password-message",
                "رمز جدید باید با رمز فعلی متفاوت باشد."
            );
            return;
        }

        if (next !== confirmPassword) {
            showMessage(
                "profile-password-message",
                "تکرار رمز عبور مطابقت ندارد."
            );
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            showMessage(
                "profile-password-message",
                "ابتدا وارد حساب کاربری شوید."
            );
            return;
        }

        const saveButton = el("profile-password-save-button");

        saveButton.disabled = true;
        saveButton.textContent = "در حال ذخیره...";

        try {
            const response = await fetch(PASSWORD_API, {
                method: "POST",
                headers: {
                    Authorization: `Token ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    current_password: current,
                    new_password: next,
                    confirm_password: confirmPassword
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    getApiError(result, "تغییر رمز عبور انجام نشد.")
                );
            }

            el("profile-password-form").reset();
            updatePasswordStrength("");

            showMessage(
                "profile-password-message",
                "رمز عبور با موفقیت تغییر کرد.",
                "success"
            );

        } catch (error) {
            showMessage(
                "profile-password-message",
                error.message || "خطا در تغییر رمز عبور."
            );

        } finally {
            saveButton.disabled = false;
            saveButton.textContent = "ذخیره رمز عبور جدید";
        }
    });
}
