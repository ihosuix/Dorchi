
export function header() {
    const isLoggedIn = Boolean(localStorage.getItem("token"));

    return `
    <header>
        <div class="site-container">
            <div class="flex flex-row justify-between items-center pt-8">

                <div>
                    <a href="/index.html">
                        <img class="h-14" src="/pic/logo.png" alt="Dorchi">
                    </a>
                </div>

                <nav class="flex gap-x-16 items-center">
                    <a href="/index.html" class="font-estedad font-semibold text-sm">صفحه اصلی</a>
                    <a href="/src/pages/courses.html" class="font-estedad font-semibold text-sm">دوره ها</a>
                    <a href="/src/pages/services.html" class="font-estedad font-semibold text-sm">خدمات</a>
                    <a href="/src/pages/blog.html" class="font-estedad font-semibold text-sm">بلاگ</a>
                    <a href="/src/pages/about.html" class="font-estedad font-semibold text-sm">درباره‌ما</a>
                </nav>

                <div class="flex flex-row justify-between items-center gap-x-8">

                    <button
                        id="search-open"
                        type="button"
                        aria-label="جست‌وجو"
                        class="flex items-center justify-center cursor-pointer hover:opacity-70 transition">
                        <img class="h-6" src="/pic/search-icon.svg" alt="">
                    </button>

                    <a
                        id="login-button"
                        href="${isLoggedIn ? "/src/pages/dashboard.html" : "/src/pages/auth.html"}"
                        class="flex h-14 w-[130px] items-center justify-center font-pelak font-semibold text-xs !text-black bg-yellow rounded-2xl hover:brightness-95 transition-all duration-300 ${isLoggedIn ? "hidden" : ""}">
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

    <div
        id="search-overlay"
        class="hidden fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm items-start justify-center px-4 pt-[15vh]">

        <div
            id="search-modal"
            class="w-full max-w-2xl max-h-[75vh] overflow-y-auto bg-white rounded-3xl p-8 shadow-2xl relative">

            <button
                id="search-close"
                type="button"
                aria-label="بستن جست‌وجو"
                class="absolute left-6 top-6 text-gray-400 hover:text-black text-2xl transition">
                ×
            </button>

            <div class="text-center mb-8">
                <h2 class="font-pelak text-xl font-semibold mb-3">
                    دنبال چه چیزی می‌گردی؟
                </h2>

                <p class="font-estedad text-sm text-gray-500">
                    نام دوره، رویداد یا موضوع موردنظرت رو جست‌وجو کن.
                </p>
            </div>

            <form id="search-form" class="flex items-center gap-3">

                <input
                    id="search-input"
                    type="search"
                    placeholder="مثلاً طراحی رابط کاربری..."
                    autocomplete="off"
                    class="flex-1 min-w-0 h-14 px-5 rounded-xl border border-gray-200 outline-none focus:border-blue-500 font-estedad text-sm transition">

                <button
                    type="submit"
                    class="h-14 px-7 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-estedad text-sm transition">
                    جست‌وجو
                </button>

            </form>

            <div id="search-results" class="mt-6 hidden"></div>

        </div>
    </div>
    `;
}


export function initHeader() {

    // Account menu
    const accountTrigger = document.querySelector("#account-menu > span");
    const dropdownMenu = document.querySelector("#account-menu .absolute.top-full");
    const logoutButton = document.querySelector("#logout-button");

    if (accountTrigger && dropdownMenu) {

        accountTrigger.onclick = function (event) {
            event.stopPropagation();

            dropdownMenu.classList.toggle("hidden");
            dropdownMenu.classList.toggle("flex");
        };

        dropdownMenu.querySelectorAll("a, button").forEach((item) => {
            item.addEventListener("click", () => {
                dropdownMenu.classList.add("hidden");
                dropdownMenu.classList.remove("flex");
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !accountTrigger.contains(event.target) &&
                !dropdownMenu.contains(event.target)
            ) {
                dropdownMenu.classList.add("hidden");
                dropdownMenu.classList.remove("flex");
            }
        });
    }

    // Logout
    if (logoutButton) {
        logoutButton.onclick = function () {
            localStorage.removeItem("token");
            window.location.href = "/index.html";
        };
    }

    // Search elements
    const searchOpen = document.querySelector("#search-open");
    const searchClose = document.querySelector("#search-close");
    const searchOverlay = document.querySelector("#search-overlay");
    const searchModal = document.querySelector("#search-modal");
    const searchInput = document.querySelector("#search-input");
    const searchForm = document.querySelector("#search-form");
    const searchResults = document.querySelector("#search-results");

    if (
        !searchOpen ||
        !searchClose ||
        !searchOverlay ||
        !searchModal ||
        !searchInput ||
        !searchForm ||
        !searchResults
    ) return;

    let searchController = null;

    // Open search
    function openSearch() {
        searchOverlay.classList.remove("hidden");
        searchOverlay.classList.add("flex");

        document.body.classList.add("overflow-hidden");

        setTimeout(() => searchInput.focus(), 100);
    }

    // Close search
    function closeSearch() {
        searchOverlay.classList.add("hidden");
        searchOverlay.classList.remove("flex");

        document.body.classList.remove("overflow-hidden");

        if (searchController) {
            searchController.abort();
            searchController = null;
        }
    }

    searchOpen.addEventListener("click", openSearch);
    searchClose.addEventListener("click", closeSearch);

    // Close by clicking outside
    searchOverlay.addEventListener("click", function (event) {
        if (!searchModal.contains(event.target)) {
            closeSearch();
        }
    });

    // Close with Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSearch();
        }
    });

    // Search submit
    searchForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const query = searchInput.value.trim();

        if (!query) {
            searchInput.focus();
            return;
        }

        if (searchController) {
            searchController.abort();
        }

        searchController = new AbortController();

        searchResults.classList.remove("hidden");

        searchResults.innerHTML = `
            <div class="border-t border-gray-100 pt-6 text-center">
                <p class="font-estedad text-sm text-gray-500">
                    در حال جست‌وجو...
                </p>
            </div>
        `;

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/programs/?search=${encodeURIComponent(query)}`,
                {
                    method: "GET",
                    signal: searchController.signal
                }
            );

            if (!response.ok) {
                throw new Error("خطا در دریافت اطلاعات");
            }

            const programs = await response.json();

            if (!Array.isArray(programs) || programs.length === 0) {
                searchResults.innerHTML = `
                    <div class="border-t border-gray-100 pt-6 text-center">
                        <p class="font-estedad text-sm text-gray-500">
                            نتیجه‌ای برای «${escapeSearchText(query)}» پیدا نشد.
                        </p>
                    </div>
                `;
                return;
            }

            searchResults.innerHTML = `
                <div class="border-t border-gray-100 pt-6">
                    <p class="font-estedad text-sm text-gray-500 mb-4">
                        ${programs.length} نتیجه پیدا شد
                    </p>

                    <div class="flex flex-col gap-3">
                        ${programs.map(program => `
                            <a
                                href="/src/pages/program-details.html?id=${encodeURIComponent(program.id)}"
                                class="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:border-blue-400 hover:bg-gray-50 transition">

                                ${
                                    program.image
                                        ? `<img
                                            src="${escapeSearchText(program.image)}"
                                            alt=""
                                            class="w-20 h-20 object-cover rounded-xl shrink-0">`
                                        : `<div class="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                                            <span class="font-estedad text-xs text-gray-400">بدون تصویر</span>
                                           </div>`
                                }

                                <div class="flex-1 min-w-0">
                                    <h3 class="font-pelak text-sm font-semibold text-gray-800 mb-2">
                                        ${escapeSearchText(program.title || "")}
                                    </h3>

                                    <p class="font-estedad text-xs text-gray-500 mb-2">
                                        ${escapeSearchText(program.category_name || "")}
                                    </p>

                                    <div class="flex flex-wrap gap-3 font-estedad text-xs text-gray-500">
                                        <span>
                                            ${program.type === "event" ? "رویداد" : "دوره"}
                                        </span>

                                        <span>
                                            ${formatSearchDate(program.start_date)}
                                        </span>

                                        <span>
                                            ${formatSearchPrice(program.price)}
                                        </span>
                                    </div>
                                </div>

                                <span class="text-gray-400 text-lg">←</span>
                            </a>
                        `).join("")}
                    </div>
                </div>
            `;

        } catch (error) {

            if (error.name === "AbortError") return;

            console.error("Search error:", error);

            searchResults.innerHTML = `
                <div class="border-t border-gray-100 pt-6 text-center">
                    <p class="font-estedad text-sm text-red-500">
                        دریافت نتایج با خطا مواجه شد. دوباره تلاش کن.
                    </p>
                </div>
            `;

        }
    });

}


// Escape HTML
function escapeSearchText(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// Format date
function formatSearchDate(date) {
    if (!date) return "تاریخ نامشخص";

    return new Date(date + "T00:00:00").toLocaleDateString("fa-IR");
}


// Format price
function formatSearchPrice(price) {
    if (price === null || price === undefined) {
        return "قیمت نامشخص";
    }

    return Number(price).toLocaleString("fa-IR") + " تومان";
}
