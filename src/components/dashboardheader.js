
const PROFILE_API = "http://127.0.0.1:8000/api/accounts/me/";

const DEFAULT_AVATAR = "/pic/profile2.png";

export function dashboardheader() {
    return `
        <header>
            <div class="flex flex-row justify-between items-center px-6 w-full h-[88px] rounded-2xl bg-blue2">

                <div class="flex flex-row justify-start items-center gap-x-4">

                    <div class="flex flex-row items-center gap-x-3">

                        <img
                            id="dashboard-avatar"
                            src="${DEFAULT_AVATAR}"
                            alt="تصویر پروفایل"
                            class="w-14 h-14 rounded-full object-cover shrink-0"
                        >

                        <div class="flex flex-col gap-y-2">
                            <h2
                                id="dashboard-username"
                                class="font-pelak font-semibold text-sm"
                            >
                                در حال بارگذاری...
                            </h2>

                            <p
                                id="dashboard-user-type"
                                class="font-pelak font-medium text-xs text-gray-500"
                            ></p>
                        </div>
                    </div>

                    <div class="flex mt-1.5">
                        <img
                            src="/pic/arrow-down.svg"
                            alt=""
                            class="h-5"
                        >
                    </div>

                </div>

                <div class="flex flex-row gap-x-4">
                    <img src="/pic/setting-2.svg" alt="" class="h-6">
                    <img src="/pic/notification.svg" alt="" class="h-6">
                </div>

            </div>
        </header>
    `;
}

export async function initDashboardHeader() {
    const token = localStorage.getItem("token");

    const avatarElement = document.getElementById("dashboard-avatar");
    const nameElement = document.getElementById("dashboard-username");
    const roleElement = document.getElementById("dashboard-user-type");

    if (!avatarElement || !nameElement || !roleElement) return;

    if (!token) {
        nameElement.textContent = "مهمان";
        roleElement.textContent = "وارد حساب شوید";
        avatarElement.src = DEFAULT_AVATAR;
        return;
    }

    try {
        const response = await fetch(PROFILE_API, {
            headers: {
                Authorization: `Token ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("خطا در دریافت اطلاعات کاربر");
        }

        const user = await response.json();

        nameElement.textContent =
            user.full_name?.trim() ||
            user.username ||
            "کاربر دورچی";

        roleElement.textContent =
            user.user_type === "organizer"
                ? "برگزارکننده"
                : "کاربر عادی";

        avatarElement.src = user.avatar || DEFAULT_AVATAR;

        avatarElement.onerror = () => {
            avatarElement.onerror = null;
            avatarElement.src = DEFAULT_AVATAR;
        };

    } catch (error) {
        console.error("Dashboard header:", error);

        nameElement.textContent = "کاربر دورچی";
        roleElement.textContent = "خطا در دریافت اطلاعات";
        avatarElement.src = DEFAULT_AVATAR;
    }
}
