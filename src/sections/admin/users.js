
const API_URL = "http://127.0.0.1:8000/api/accounts/admin/users/";

export function usersSection() {
    return `
        <section class="flex flex-col gap-6">

            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-base font-semibold">مدیریت کاربران</h2>
                <p class="font-pelak font-medium text-sm text-gray-500">
                    فهرست کاربران ثبت‌نام‌شده  
                </p>
            </div>

            <div class="w-full overflow-x-auto rounded-xl border border-gray-300">
                <table class="w-full text-sm text-right">
                    <thead class="bg-blue2">
                        <tr class="font-pelak font-semibold text-xs text-blue1">
                            <th class="p-4">نام کاربری</th>
                            <th class="p-4">نوع حساب</th>
                            <th class="p-4">تاریخ عضویت</th>
                            <th class="p-4">وضعیت حساب</th>
                            <th class="p-4">عملیات</th>
                        </tr>
                    </thead>

                    <tbody id="admin-users-body"
                        class="[&>tr:nth-child(odd)]:bg-white [&>tr:nth-child(even)]:bg-blue2 font-pelak font-semibold text-xs">

                        <tr>
                            <td colspan="5" class="p-8 text-center text-gray-500">
                                در حال دریافت کاربران...
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>

        </section>
    `;
}

export async function initUsers() {
    const tbody = document.querySelector("#admin-users-body");

    if (!tbody) return;

    const token = localStorage.getItem("adminToken");

    if (!token) return;

    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, (char) => ({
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

        return new Date(value).toLocaleDateString("fa-IR");
    }

    function renderUsers(users) {
        if (!users.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="p-8 text-center text-gray-500">
                        کاربری برای نمایش وجود ندارد.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = users.map(user => {
            const active = user.is_active;

            return `
                <tr>
                    <td class="p-4">${escapeHTML(user.username)}</td>

                    <td class="p-4">
                        ${userTypeNames[user.user_type] || "—"}
                    </td>

                    <td class="p-4">
                        ${formatDate(user.date_joined)}
                    </td>

                    <td class="p-4">
                        <span class="inline-flex px-3 py-1.5 rounded-lg ${
                            active
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                        }">
                            ${active ? "فعال" : "غیرفعال"}
                        </span>
                    </td>

                    <td class="p-4">
                        <div class="flex items-center gap-2">

                            <button
                                type="button"
                                data-action="toggle"
                                data-user-id="${user.id}"
                                data-active="${active}"
                                class="px-3 py-2 rounded-lg ${
                                    active
                                        ? "bg-yellow-50 text-yellow-700"
                                        : "bg-green-50 text-green-700"
                                }">
                                ${active ? "غیرفعال کردن" : "فعال کردن"}
                            </button>

                            <button
                                type="button"
                                data-action="delete"
                                data-user-id="${user.id}"
                                class="px-3 py-2 rounded-lg bg-red-50 text-red-600">
                                حذف
                            </button>

                        </div>
                    </td>
                </tr>
            `;
        }).join("");
    }

    tbody.onclick = async (event) => {
        const button = event.target.closest("[data-action]");

        if (!button || button.disabled) return;

        const userId = button.dataset.userId;
        const action = button.dataset.action;

        if (action === "toggle") {
            const isActive = button.dataset.active === "true";

            if (!confirm(
                `آیا از ${isActive ? "غیرفعال کردن" : "فعال کردن"} این حساب مطمئن هستید؟`
            )) return;

            await performAction(
                `${API_URL}${userId}/status/`,
                "PATCH",
                { is_active: !isActive }
            );
        }

        if (action === "delete") {
            if (!confirm("آیا از حذف این کاربر مطمئن هستید؟")) return;

            await performAction(
                `${API_URL}${userId}/`,
                "DELETE"
            );
        }
    };

    async function performAction(url, method, body = null) {
        try {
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

            if (!response.ok) {
                throw new Error("عملیات انجام نشد.");
            }

            await loadUsers();

        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    }

    async function loadUsers() {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("دریافت کاربران با خطا مواجه شد.");
            }

            const result = await response.json();
            const users = Array.isArray(result) ? result : result.results;

            renderUsers(users || []);

        } catch (error) {
            console.error(error);

            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="p-8 text-center text-red-500">
                        دریافت اطلاعات کاربران ناموفق بود.
                    </td>
                </tr>
            `;
        }
    }

    await loadUsers();
}
