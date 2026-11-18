
export function header() {
    const isLoggedIn = Boolean(localStorage.getItem("token"));

    return `
    <header>
        <div class="site-container">
            <div class="flex flex-row justify-between items-center pt-8">

                <div>
                    <a href="/index.html">
                        <img class="h-14" src="/pic/logo.png" alt="">
                    </a>
                </div>

                <nav class="flex gap-x-16 items-center">
                    <a href="/index.html" class="font-estedad font-semibold text-sm">صفحه اصلی</a>
                    <a href="/src/pages/courses.html" class="font-estedad font-semibold text-sm">دوره ها</a>
                    <a href="#" class="font-estedad font-semibold text-sm">خدمات</a>
                    <a href="#" class="font-estedad font-semibold text-sm">بلاگ</a>
                    <a href="#" class="font-estedad font-semibold text-sm">درباره‌ما</a>
                </nav>

                <div class="flex flex-row justify-between items-center gap-x-8">

                    <img class="h-6" src="/pic/search-icon.svg" alt="search icon">

                    <a
                        id="login-button"
                        href="${isLoggedIn ? "/src/pages/dashboard.html" : "/src/pages/auth.html"}"
                        class="flex h-14 w-[130px] items-center justify-center font-pelak font-semibold text-xs border border-gray-400 rounded-2xl ${isLoggedIn ? "hidden" : ""}">
                        ورود کاربران
                    </a>

                    <div id="account-menu" class="relative group font-pelak text-xs ${isLoggedIn ? "" : "hidden"}">

                        <span class="cursor-pointer">حساب من</span>

                        <div class="hidden flex-col absolute top-full right-0 w-40 bg-white shadow-lg rounded-xl p-2 gap-1 z-50 border border-gray-100">

                            <a href="/src/pages/dashboard.html"
                               class="font-estedad text-xs text-gray-700 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                                حساب کاربری
                            </a>

                            <div class="h-px bg-gray-100 mx-2"></div>

                            <button id="logout-button" type="button"
                               class="font-estedad text-xs text-red-600 text-right px-3 py-3 rounded-lg hover:bg-red-50 transition-colors">
                                خروج از حساب
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    </header>
    `;
}






export function initHeader() {
    const accountTrigger = document.querySelector("#account-menu > span");
    const dropdownMenu = document.querySelector("#account-menu .absolute.top-full");
    const logoutButton = document.querySelector("#logout-button");

    if (!accountTrigger || !dropdownMenu) return;

    accountTrigger.onclick = function (event) {
        event.stopPropagation();

        const menu = document.querySelector("#account-menu .absolute.top-full");

        menu.classList.toggle("hidden");
        menu.classList.toggle("flex");
    };

    document.addEventListener("click", function (event) {
        if (
            !accountTrigger.contains(event.target) &&
            !dropdownMenu.contains(event.target)
        ) 
        dropdownMenu.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", () => {
        dropdownMenu.classList.add("hidden");
        dropdownMenu.classList.remove("flex");
    });
});
        {
            dropdownMenu.classList.add("hidden");
            dropdownMenu.classList.remove("flex");
        }
    });

    if (logoutButton) {
        logoutButton.onclick = function () {
            localStorage.removeItem("token");
            window.location.href = "/index.html";
        };
    }
}



