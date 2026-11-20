
const API_URL = "http://127.0.0.1:8000/api/accounts/admin/users/";

export function usersSection() {
    return `
        <section id="admin-users-section" class="flex flex-col gap-6" dir="rtl">

            <!-- Header -->
            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="h-6 w-1.5 rounded-full bg-blue1"></span>
                    <h2 class="font-pelak text-xl font-bold text-slate-900">
                        مدیریت کاربران
                    </h2>
                </div>

                <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                    مشاهده و مدیریت کاربران ثبت‌نام‌شده، وضعیت حساب‌ها و سطح دسترسی آن‌ها
                </p>
            </div>

            <!-- Statistics -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                کل کاربران
                            </span>
                            <strong id="users-stat-total" class="font-pelak text-3xl font-bold text-slate-900">
                                ۰
                            </strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                تمام حساب‌های ثبت‌شده
                            </span>
                        </div>

                        <div class="flex size-12 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                حساب‌های فعال
                            </span>
                            <strong id="users-stat-active" class="font-pelak text-3xl font-bold text-slate-900">
                                ۰
                            </strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                کاربران دارای دسترسی
                            </span>
                        </div>

                        <div class="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="9"/>
                                <path d="m8 12 3 3 5-6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                حساب‌های غیرفعال
                            </span>
                            <strong id="users-stat-inactive" class="font-pelak text-3xl font-bold text-slate-900">
                                ۰
                            </strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                کاربران با دسترسی مسدود
                            </span>
                        </div>

                        <div class="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="9"/>
                                <path d="m9 9 6 6m0-6-6 6"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div class="flex items-start justify-between gap-3">
                        <div class="flex flex-col gap-3">
                            <span class="font-pelak text-xs font-semibold text-slate-500">
                                برگزارکنندگان
                            </span>
                            <strong id="users-stat-organizers" class="font-pelak text-3xl font-bold text-slate-900">
                                ۰
                            </strong>
                            <span class="font-pelak text-[11px] text-slate-400">
                                حساب‌های برگزارکننده
                            </span>
                        </div>

                        <div class="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="5" width="18" height="15" rx="2"/>
                                <path d="M3 10h18M8 2v6M16 2v6"/>
                            </svg>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Main Content -->
            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <!-- Filters -->
                <div class="flex flex-col gap-5 border-b border-slate-200 bg-slate-50/80 p-5 md:p-6">

                    <div class="flex items-center gap-3">
                        <div class="flex size-11 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            <svg class="size-5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>

                        <div class="flex flex-col gap-1">
                            <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                فهرست کاربران
                            </h3>
                            <p class="font-pelak text-xs text-slate-500">
                                جست‌وجو، بررسی و مدیریت حساب‌های کاربری
                            </p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_190px_190px]">

                        <div class="relative">
                            <span class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg class="size-4" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="11" cy="11" r="7"/>
                                    <path d="m16 16 5 5"/>
                                </svg>
                            </span>

                            <input
                                id="admin-users-search"
                                type="text"
                                placeholder="جست‌وجوی نام کاربری..."
                                class="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-4 pr-11 font-pelak text-xs outline-none transition focus:border-blue1 focus:ring-2 focus:ring-blue1/10"
                            >
                        </div>

                        <select
                            id="admin-users-type-filter"
                            class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none transition focus:border-blue1"
                        >
                            <option value="">همه انواع حساب</option>
                            <option value="normal">کاربر عادی</option>
                            <option value="organizer">برگزارکننده</option>
                        </select>

                        <select
                            id="admin-users-status-filter"
                            class="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 font-pelak text-xs text-slate-700 outline-none transition focus:border-blue1"
                        >
                            <option value="">همه وضعیت‌ها</option>
                            <option value="active">فعال</option>
                            <option value="inactive">غیرفعال</option>
                        </select>

                    </div>
                </div>

                <!-- Table Header -->
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 md:px-6">

                    <span class="font-pelak text-xs font-semibold text-slate-700">
                        کاربران ثبت‌نام‌شده
                    </span>

                    <span id="admin-users-count"
                        class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-pelak text-[11px] text-slate-500">
                        ۰ کاربر
                    </span>

                </div>

                <!-- Table -->
                <div class="w-full overflow-x-auto">

                    <table class="w-full min-w-[850px] text-right">

                        <thead class="border-b border-slate-200 bg-slate-50">
                            <tr class="font-pelak text-[11px] font-semibold text-slate-500">
                                <th class="px-6 py-4">کاربر</th>
                                <th class="px-6 py-4">نوع حساب</th>
                                <th class="px-6 py-4">تاریخ عضویت</th>
                                <th class="px-6 py-4">وضعیت حساب</th>
                                <th class="px-6 py-4">عملیات</th>
                            </tr>
                        </thead>

                        <tbody id="admin-users-body"
                            class="divide-y divide-slate-100">

                            <tr>
                                <td colspan="5" class="px-6 py-14 text-center font-pelak text-xs text-slate-500">
                                    در حال دریافت کاربران...
                                </td>
                            </tr>

                        </tbody>

                    </table>
                </div>
            </div>

            <!-- Feedback -->
            <div id="admin-users-feedback"
                class="hidden rounded-xl border p-4 font-pelak text-xs">
            </div>

        </section>
    `;
}

export async function initUsers() {
    const section = document.querySelector("#admin-users-section");
    const tbody = section?.querySelector("#admin-users-body");

    if (!tbody) return;

    const token = localStorage.getItem("adminToken");

    const searchInput = section.querySelector("#admin-users-search");
    const typeFilter = section.querySelector("#admin-users-type-filter");
    const statusFilter = section.querySelector("#admin-users-status-filter");
    const countElement = section.querySelector("#admin-users-count");
    const feedback = section.querySelector("#admin-users-feedback");

    let allUsers = [];

    const escapeHTML = value => {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    };

    const userTypeNames = {
        normal: "کاربر عادی",
        organizer: "برگزارکننده"
    };

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("fa-IR", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    function formatNumber(value) {
        return Number(value ?? 0).toLocaleString("fa-IR");
    }

    function showFeedback(message, success = true) {
        feedback.textContent = message;

        feedback.className =
            "rounded-xl border p-4 font-pelak text-xs font-medium " +
            (success
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-600");
    }

    function updateStatistics() {
        const total = allUsers.length;

        const active = allUsers.filter(
            user => user.is_active
        ).length;

        const inactive = allUsers.filter(
            user => !user.is_active
        ).length;

        const organizers = allUsers.filter(
            user => user.user_type === "organizer"
        ).length;

        const values = {
            "users-stat-total": total,
            "users-stat-active": active,
            "users-stat-inactive": inactive,
            "users-stat-organizers": organizers
        };

        Object.entries(values).forEach(([id, value]) => {
            const element = section.querySelector(`#${id}`);

            if (element) {
                element.textContent = formatNumber(value);
            }
        });
    }

    function getFilteredUsers() {
        const search = searchInput.value.trim().toLowerCase();
        const type = typeFilter.value;
        const status = statusFilter.value;

        return allUsers.filter(user => {
            const username = String(user.username || "").toLowerCase();

            const matchesSearch =
                !search || username.includes(search);

            const matchesType =
                !type || user.user_type === type;

            const matchesStatus =
                !status ||
                (status === "active" && user.is_active) ||
                (status === "inactive" && !user.is_active);

            return matchesSearch && matchesType && matchesStatus;
        });
    }

    function renderEmptyState(message) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-16 text-center">

                    <div class="flex flex-col items-center gap-3">

                        <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                            <svg class="size-6" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>

                        <h3 class="font-pelak text-sm font-bold text-slate-700">
                            ${escapeHTML(message)}
                        </h3>

                        <p class="font-pelak text-xs text-slate-400">
                            موردی برای نمایش وجود ندارد.
                        </p>

                    </div>

                </td>
            </tr>
        `;
    }

    function renderUsers() {
        const users = getFilteredUsers();

        countElement.textContent =
            `${formatNumber(users.length)} کاربر`;

        if (!users.length) {
            renderEmptyState("کاربری پیدا نشد");
            return;
        }

        tbody.innerHTML = users.map(user => {
            const active = Boolean(user.is_active);

            const typeStyle = user.user_type === "organizer"
                ? "border-orange-200 bg-orange-50 text-orange-700"
                : "border-blue1/15 bg-blue1/5 text-blue1";

            const username = String(user.username || "کاربر");
            const initial = username.charAt(0).toUpperCase();

            return `
                <tr class="transition hover:bg-slate-50/80">

                    <!-- User -->
                    <td class="px-6 py-5">
                        <div class="flex items-center gap-3">

                            <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue1/10 font-pelak text-sm font-bold text-blue1">
                                ${escapeHTML(initial)}
                            </div>

                            <div class="flex min-w-0 flex-col gap-1">
                                <span dir="ltr"
                                    class="self-start font-pelak text-xs font-semibold text-slate-900">
                                    ${escapeHTML(username)}
                                </span>

                                <span class="font-pelak text-[10px] text-slate-400">
                                    شناسه: ${formatNumber(user.id)}
                                </span>
                            </div>

                        </div>
                    </td>

                    <!-- Account Type -->
                    <td class="px-6 py-5">
                        <span class="inline-flex whitespace-nowrap rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${typeStyle}">
                            ${userTypeNames[user.user_type] || "—"}
                        </span>
                    </td>

                    <!-- Joined Date -->
                    <td class="whitespace-nowrap px-6 py-5">
                        <span class="font-pelak text-xs text-slate-600">
                            ${formatDate(user.date_joined)}
                        </span>
                    </td>

                    <!-- Status -->
                    <td class="px-6 py-5">
                        <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${
                            active
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-red-200 bg-red-50 text-red-600"
                        }">
                            <span class="size-1.5 rounded-full ${
                                active ? "bg-emerald-500" : "bg-red-500"
                            }"></span>
                            ${active ? "فعال" : "غیرفعال"}
                        </span>
                    </td>

                    <!-- Actions -->
                    <td class="px-6 py-5">
                        <div class="flex items-center gap-2">

                            <button
                                type="button"
                                data-action="toggle"
                                data-user-id="${escapeHTML(user.id)}"
                                data-active="${active}"
                                class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2.5 font-pelak text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                    active
                                        ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                        : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                }"
                            >
                                ${active ? "غیرفعال کردن" : "فعال کردن"}
                            </button>

                            <button
                                type="button"
                                data-action="delete"
                                data-user-id="${escapeHTML(user.id)}"
                                class="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 font-pelak text-[11px] font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                حذف
                            </button>

                        </div>
                    </td>

                </tr>
            `;
        }).join("");
    }

    async function performAction(url, method, body = null) {
        try {
            const options = {
                method,
                headers: {
                    Authorization: `Token ${token}`
                }
            };

            if (body) {
                options.headers["Content-Type"] = "application/json";
                options.body = JSON.stringify(body);
            }

            const response = await fetch(url, options);

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));

                throw new Error(
                    data.detail || "عملیات انجام نشد."
                );
            }

            await loadUsers();

            showFeedback(
                method === "DELETE"
                    ? "کاربر با موفقیت حذف شد."
                    : "وضعیت حساب کاربر با موفقیت تغییر کرد."
            );

        } catch (error) {
            console.error("User action error:", error);
            showFeedback(error.message, false);
        }
    }

    // User Actions
    tbody.onclick = async event => {
        const button = event.target.closest("[data-action]");

        if (!button || button.disabled) return;

        const userId = button.dataset.userId;
        const action = button.dataset.action;

        const user = allUsers.find(
            item => String(item.id) === String(userId)
        );

        if (!user) return;

        if (action === "toggle") {
            const isActive = button.dataset.active === "true";

            if (!confirm(
                `آیا از ${isActive ? "غیرفعال کردن" : "فعال کردن"} حساب کاربری «${user.username}» مطمئن هستید؟`
            )) return;

            button.disabled = true;

            await performAction(
                `${API_URL}${userId}/status/`,
                "PATCH",
                { is_active: !isActive }
            );

            button.disabled = false;
        }

        if (action === "delete") {
            if (!confirm(
                `آیا از حذف کاربر «${user.username}» مطمئن هستید؟ این عملیات ممکن است قابل بازگشت نباشد.`
            )) return;

            button.disabled = true;

            await performAction(
                `${API_URL}${userId}/`,
                "DELETE"
            );

            button.disabled = false;
        }
    };

    // Filters
    searchInput.addEventListener("input", renderUsers);
    typeFilter.addEventListener("change", renderUsers);
    statusFilter.addEventListener("change", renderUsers);

    // Load Users
    async function loadUsers() {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="px-6 py-14 text-center">
                    <div class="flex flex-col items-center gap-4">
                        <div class="size-8 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                        <span class="font-pelak text-xs text-slate-500">
                            در حال دریافت کاربران...
                        </span>
                    </div>
                </td>
            </tr>
        `;

        try {
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Token ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("دریافت کاربران با خطا مواجه شد.");
            }

            const result = await response.json();

            allUsers = Array.isArray(result)
                ? result
                : Array.isArray(result.results)
                    ? result.results
                    : [];

            updateStatistics();
            renderUsers();

        } catch (error) {
            console.error("Users loading error:", error);

            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="px-6 py-12 text-center">
                        <div class="rounded-xl border border-red-200 bg-red-50 p-5">
                            <p class="font-pelak text-xs text-red-600">
                                دریافت اطلاعات کاربران ناموفق بود.
                            </p>
                        </div>
                    </td>
                </tr>
            `;
        }
    }

    if (!token) {
        renderEmptyState("دسترسی مدیر معتبر نیست.");
        return;
    }

    await loadUsers();
}
