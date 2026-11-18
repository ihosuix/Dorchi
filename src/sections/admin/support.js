
const SUPPORT_API = "http://127.0.0.1:8000/api/support/admin/conversations/";
const SUPPORT_POLL_INTERVAL = 3000;

let supportConversations = [];
let activeSupportConversation = null;
let activeSupportFilter = "all";
let supportSearchValue = "";
let supportIsLoading = false;

let supportPollingTimer = null;
let supportIsPolling = false;
let supportLastMessageId = 0;
let supportPageActive = false;


// تبدیل تاریخ به شمسی
function formatSupportDate(value) {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function formatSupportTime(value) {
    if (!value) return "";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}


// تبدیل آدرس صفحه به عنوان قابل فهم
function getSupportPageName(page) {
    if (!page) return "صفحه نامشخص";

    const value = String(page).toLowerCase();

    const pages = [
        { match: "courses.html", title: "صفحه دوره‌ها" },
        { match: "detail.html", title: "جزئیات دوره" },
        { match: "reservation.html", title: "ثبت‌نام دوره" },
        { match: "dashboard.html", title: "پنل کاربری" },
        { match: "index.html", title: "صفحه اصلی" },
        { match: "blog", title: "بلاگ" },
        { match: "about", title: "درباره ما" },
        { match: "auth.html", title: "ورود و ثبت‌نام" }
    ];

    const found = pages.find(item => value.includes(item.match));
    return found ? found.title : page;
}


// جلوگیری از تزریق HTML
function escapeSupportHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// اطلاعات وضعیت گفتگو
function getSupportStatus(status) {
    const statuses = {
        open: {
            title: "باز",
            style: "bg-green-50 text-green-600"
        },
        pending: {
            title: "نیازمند پاسخ",
            style: "bg-orange-50 text-orange-600"
        },
        closed: {
            title: "بسته‌شده",
            style: "bg-gray-100 text-gray-500"
        }
    };

    return statuses[status] || statuses.open;
}


// صفحه مدیریت پشتیبانی
export function adminSupportSection() {
    return `
    <section class="flex flex-col gap-y-7">

        <div class="flex flex-col gap-y-2">
            <h1 class="font-pelak font-bold text-2xl text-gray-800">
                پشتیبانی کاربران
            </h1>
            <p class="font-estedad text-sm text-gray-400">
                مدیریت گفتگوها و پاسخ‌گویی به درخواست‌های کاربران
            </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            <div class="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-blue1/10 text-blue1 flex items-center justify-center text-xl">◉</div>
                <div>
                    <p class="font-estedad text-xs text-gray-400">کل گفتگوها</p>
                    <strong id="support-stat-total" class="font-pelak text-2xl text-gray-800">۰</strong>
                </div>
            </div>

            <div class="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl">✓</div>
                <div>
                    <p class="font-estedad text-xs text-gray-400">گفتگوهای باز</p>
                    <strong id="support-stat-open" class="font-pelak text-2xl text-gray-800">۰</strong>
                </div>
            </div>

            <div class="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl">!</div>
                <div>
                    <p class="font-estedad text-xs text-gray-400">نیازمند پاسخ</p>
                    <strong id="support-stat-pending" class="font-pelak text-2xl text-gray-800">۰</strong>
                </div>
            </div>

            <div class="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center text-xl">✓</div>
                <div>
                    <p class="font-estedad text-xs text-gray-400">گفتگوهای بسته‌شده</p>
                    <strong id="support-stat-closed" class="font-pelak text-2xl text-gray-800">۰</strong>
                </div>
            </div>

        </div>

        <div class="grid grid-cols-1 xl:grid-cols-[360px_minmax(0,1fr)] gap-5 items-start">

            <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden">

                <div class="p-5 border-b border-gray-100">

                    <div class="flex items-center justify-between mb-5">
                        <h2 class="font-pelak font-bold text-base text-gray-800">گفتگوها</h2>
                        <span id="support-list-count" class="font-estedad text-xs text-gray-400">۰ گفتگو</span>
                    </div>

                    <input
                        id="support-search"
                        type="text"
                        placeholder="جست‌وجوی نام کاربر..."
                        class="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 font-estedad text-xs outline-none focus:border-blue1 transition">

                    <div class="flex flex-wrap gap-2 mt-4">
                        <button data-support-filter="all" class="support-filter bg-blue1 text-white px-3 py-2 rounded-lg font-estedad text-xs">همه</button>
                        <button data-support-filter="pending" class="support-filter bg-gray-50 text-gray-500 px-3 py-2 rounded-lg font-estedad text-xs">نیازمند پاسخ</button>
                        <button data-support-filter="open" class="support-filter bg-gray-50 text-gray-500 px-3 py-2 rounded-lg font-estedad text-xs">باز</button>
                        <button data-support-filter="closed" class="support-filter bg-gray-50 text-gray-500 px-3 py-2 rounded-lg font-estedad text-xs">بسته‌شده</button>
                    </div>

                </div>

                <div id="support-conversation-list" class="flex flex-col min-h-[420px] max-h-[650px] overflow-y-auto">
                    <div class="p-10 text-center font-estedad text-sm text-gray-400">در حال دریافت گفتگوها...</div>
                </div>

            </div>

            <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden min-w-0">

                <div id="support-empty-state" class="min-h-[650px] flex flex-col items-center justify-center p-8">
                    <div class="w-20 h-20 rounded-3xl bg-blue1/5 flex items-center justify-center text-blue1 text-4xl mb-5">◉</div>
                    <h3 class="font-pelak font-bold text-lg text-gray-700">گفتگویی انتخاب نشده</h3>
                    <p class="font-estedad text-sm text-gray-400 mt-3 text-center leading-7">
                        برای مشاهده پیام‌ها، یکی از گفتگوهای کاربران را انتخاب کنید.
                    </p>
                </div>

                <div id="support-chat-content" class="hidden flex-col min-h-[650px]">

                    <div class="p-5 border-b border-gray-100">

                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">

                            <div class="flex items-center gap-3 min-w-0">
                                <div id="support-user-avatar" class="w-12 h-12 shrink-0 rounded-2xl bg-blue1/10 text-blue1 flex items-center justify-center font-pelak font-bold text-lg">ک</div>

                                <div class="min-w-0">
                                    <h3 id="support-user-name" class="font-pelak font-bold text-sm text-gray-800">نام کاربر</h3>
                                    <p id="support-user-username" class="font-estedad text-xs text-gray-400 mt-1">نام کاربری</p>
                                </div>
                            </div>

                            <div class="flex items-center gap-2">
                                <span id="support-chat-status" class="px-3 py-2 rounded-lg font-estedad text-xs">وضعیت گفتگو</span>
                                <button id="support-toggle-status" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 font-estedad text-xs hover:bg-gray-200 transition">بستن گفتگو</button>
                            </div>

                        </div>

                        <div class="mt-5 rounded-xl bg-blue1/5 border border-blue1/10 p-4">
                            <div class="flex items-center justify-between gap-3 flex-wrap">
                                <div>
                                    <p class="font-estedad text-xs text-gray-400 mb-2">آخرین صفحه‌ای که کاربر از آن پیام داده</p>
                                    <div class="flex items-center gap-2">
                                        <span class="text-blue1">⌖</span>
                                        <strong id="support-current-page" class="font-estedad font-semibold text-sm text-gray-700">صفحه نامشخص</strong>
                                    </div>
                                </div>
                                <div class="text-left">
                                    <p class="font-estedad text-xs text-gray-400 mb-2">آخرین فعالیت</p>
                                    <span id="support-last-activity" class="font-estedad text-xs text-gray-600">—</span>
                                </div>
                            </div>
                            <p id="support-page-url" dir="ltr" class="font-estedad text-[10px] text-gray-400 mt-3 break-all text-right"></p>
                        </div>

                    </div>

                    <div id="support-message-list" class="flex-1 min-h-[350px] max-h-[520px] overflow-y-auto p-5 md:p-7 flex flex-col gap-5 bg-[#fafbfc]">
                        <div class="text-center text-gray-400 font-estedad text-sm py-10">در حال دریافت پیام‌ها...</div>
                    </div>

                    <div id="support-reply-area" class="p-5 border-t border-gray-100">

                        <form id="support-reply-form" class="flex flex-col gap-3">
                            <textarea id="support-reply-input" rows="3" maxlength="5000" placeholder="پاسخ خود را برای کاربر بنویسید..." class="w-full resize-y border border-gray-200 rounded-xl p-4 font-estedad text-sm leading-7 outline-none focus:border-blue1 transition"></textarea>

                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <span class="font-estedad text-xs text-gray-400">پاسخ شما برای کاربر ارسال خواهد شد.</span>
                                <button id="support-send-button" type="submit" class="px-7 py-3 rounded-xl bg-blue1 text-white font-estedad text-sm hover:opacity-90 transition">ارسال پاسخ</button>
                            </div>
                        </form>

                        <div id="support-closed-message" class="hidden bg-gray-50 rounded-xl p-4 text-center font-estedad text-sm text-gray-500">
                            این گفتگو بسته شده است. برای ارسال پیام، ابتدا آن را باز کنید.
                        </div>

                    </div>

                </div>

            </div>

        </div>

        <div id="support-feedback" class="hidden rounded-xl p-4 font-estedad text-sm"></div>

    </section>
    `;
}


// راه‌اندازی پنل پشتیبانی
export function initAdminSupport() {
    stopSupportPolling();

    supportPageActive = true;
    supportLastMessageId = 0;
    supportConversations = [];
    activeSupportConversation = null;
    activeSupportFilter = "all";
    supportSearchValue = "";
    supportIsLoading = false;
    supportIsPolling = false;

    const list = document.querySelector("#support-conversation-list");

    if (!list) {
        return;
    }

    const token = localStorage.getItem("adminToken");

    if (!token) {
        list.innerHTML = `
            <div class="p-8 text-center text-red-500 font-estedad text-sm">
                دسترسی مدیر معتبر نیست.
            </div>
        `;
        return;
    }

    const searchInput = document.querySelector("#support-search");
    const messageList = document.querySelector("#support-message-list");
    const chatContent = document.querySelector("#support-chat-content");
    const emptyState = document.querySelector("#support-empty-state");
    const replyForm = document.querySelector("#support-reply-form");
    const replyInput = document.querySelector("#support-reply-input");
    const sendButton = document.querySelector("#support-send-button");
    const toggleStatusButton = document.querySelector("#support-toggle-status");
    const feedback = document.querySelector("#support-feedback");

    function authHeaders(json = false) {
        const headers = {
            "Authorization": `Token ${token}`
        };

        if (json) headers["Content-Type"] = "application/json";

        return headers;
    }

    function showFeedback(message, success = true) {
        feedback.textContent = message;

        feedback.className =
            "rounded-xl p-4 font-estedad text-sm " +
            (success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600");
    }

    function updateStatistics() {
        document.querySelector("#support-stat-total").textContent =
            supportConversations.length;

        document.querySelector("#support-stat-open").textContent =
            supportConversations.filter(item => item.status === "open").length;

        document.querySelector("#support-stat-pending").textContent =
            supportConversations.filter(item => item.status === "pending").length;

        document.querySelector("#support-stat-closed").textContent =
            supportConversations.filter(item => item.status === "closed").length;
    }

    function getFilteredConversations() {
        let result = [...supportConversations];

        if (activeSupportFilter !== "all") {
            result = result.filter(item => item.status === activeSupportFilter);
        }

        if (supportSearchValue) {
            result = result.filter(item => {
                const name = item.user?.full_name || "";
                const username = item.user?.username || "";

                return (
                    name.toLowerCase().includes(supportSearchValue) ||
                    username.toLowerCase().includes(supportSearchValue)
                );
            });
        }

        return result;
    }

    function renderConversationList() {
        const filtered = getFilteredConversations();

        document.querySelector("#support-list-count").textContent =
            `${filtered.length} گفتگو`;

        if (!filtered.length) {
            list.innerHTML = `
                <div class="flex flex-col items-center justify-center flex-1 p-8 text-center">
                    <div class="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 text-2xl mb-4">◉</div>
                    <h3 class="font-pelak font-bold text-sm text-gray-700">گفتگویی پیدا نشد</h3>
                    <p class="font-estedad text-xs text-gray-400 mt-2">موردی مطابق فیلتر یا جست‌وجوی شما وجود ندارد.</p>
                </div>
            `;
            return;
        }

        list.innerHTML = filtered.map(item => {
            const user = item.user || {};
            const status = getSupportStatus(item.status);
            const lastMessage = item.last_message?.message || "هنوز پیامی ثبت نشده";
            const selected = String(activeSupportConversation) === String(item.id);

            const pageName = getSupportPageName(
                item.last_message?.page_title ||
                item.last_page_title ||
                item.last_message?.page_url ||
                item.last_page_url
            );

            return `
                <button type="button"
                    data-support-conversation="${escapeSupportHTML(item.id)}"
                    class="w-full text-right p-4 border-b border-gray-100 hover:bg-gray-50 transition ${selected ? "bg-blue1/5 border-r-4 border-r-blue1" : ""}">

                    <div class="flex items-start gap-3">
                        <div class="w-11 h-11 shrink-0 rounded-xl bg-blue1/10 text-blue1 flex items-center justify-center font-pelak font-bold">
                            ${escapeSupportHTML((user.full_name || user.username || "ک").charAt(0))}
                        </div>

                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <strong class="font-pelak text-xs text-gray-800 truncate">
                                    ${escapeSupportHTML(user.full_name || user.username || "کاربر")}
                                </strong>

                                ${item.unread_count > 0 ? `
                                    <span class="min-w-5 h-5 px-1 rounded-full bg-blue1 text-white text-[10px] flex items-center justify-center">
                                        ${escapeSupportHTML(item.unread_count)}
                                    </span>
                                ` : ""}
                            </div>

                            <p class="font-estedad text-xs text-gray-400 mt-2 truncate">
                                ${escapeSupportHTML(lastMessage)}
                            </p>

                            <div class="flex items-center justify-between gap-2 mt-3">
                                <span class="font-estedad text-[10px] text-gray-400 truncate">
                                    ${escapeSupportHTML(pageName)}
                                </span>
                                <span class="px-2 py-1 rounded-md font-estedad text-[10px] ${status.style}">
                                    ${status.title}
                                </span>
                            </div>
                        </div>
                    </div>
                </button>
            `;
        }).join("");
    }


    function renderMessages(messages, append = false) {
        if (!Array.isArray(messages) || !messages.length) {
            if (!append) {
                messageList.innerHTML = `
                    <div class="text-center text-gray-400 font-estedad text-sm py-16">
                        هنوز پیامی در این گفتگو ثبت نشده است.
                    </div>
                `;
            }
            return;
        }

        const wasNearBottom =
            messageList.scrollHeight - messageList.scrollTop - messageList.clientHeight < 100;

        const html = messages.map(message => {
            const isAdmin = message.sender_type === "admin";
            const pageTitle = message.page_title || message.page_url || "";

            return `
                <div class="flex flex-col ${isAdmin ? "items-start" : "items-end"}" data-support-message-id="${escapeSupportHTML(message.id)}">

                    <div class="max-w-[85%] md:max-w-[75%] rounded-2xl p-4
                        ${isAdmin
                            ? "bg-blue1 text-white rounded-tr-sm"
                            : "bg-white border border-gray-100 text-gray-700 rounded-tl-sm"}">

                        <p class="font-estedad text-sm leading-7 whitespace-pre-wrap break-words">
                            ${escapeSupportHTML(message.message)}
                        </p>

                    </div>

                    <div class="flex flex-wrap items-center gap-2 mt-2 font-estedad text-[10px] text-gray-400">
                        <span>${isAdmin ? "پشتیبانی Dorchi" : "کاربر"}</span>
                        <span>•</span>
                        <span>${formatSupportTime(message.created_at)}</span>

                        ${!isAdmin && pageTitle ? `
                            <span>•</span>
                            <span class="text-blue1">${escapeSupportHTML(getSupportPageName(pageTitle))}</span>
                        ` : ""}
                    </div>
                </div>
            `;
        }).join("");

        if (append) {
            const emptyMessage = messageList.querySelector(".text-center");

            if (emptyMessage) {
                messageList.innerHTML = "";
            }

            messageList.insertAdjacentHTML("beforeend", html);
        } else {
            messageList.innerHTML = html;
        }

        if (!append || wasNearBottom) {
            messageList.scrollTop = messageList.scrollHeight;
        }
    }


    function renderActiveConversation(conversation) {
        if (!conversation) {
            chatContent.classList.add("hidden");
            chatContent.classList.remove("flex");
            emptyState.classList.remove("hidden");
            return;
        }

        emptyState.classList.add("hidden");
        chatContent.classList.remove("hidden");
        chatContent.classList.add("flex");

        const user = conversation.user || {};
        const status = getSupportStatus(conversation.status);

        document.querySelector("#support-user-name").textContent =
            user.full_name || "کاربر";

        document.querySelector("#support-user-username").textContent =
            user.username ? `@${user.username}` : "نام کاربری ثبت نشده";

        document.querySelector("#support-user-avatar").textContent =
            (user.full_name || user.username || "ک").charAt(0);

        const pageUrl = conversation.last_page_url ||
            conversation.last_message?.page_url || "";

        const pageTitle = conversation.last_page_title ||
            conversation.last_message?.page_title || pageUrl;

        document.querySelector("#support-current-page").textContent =
            getSupportPageName(pageTitle);

        document.querySelector("#support-page-url").textContent = pageUrl;

        document.querySelector("#support-last-activity").textContent =
            formatSupportTime(conversation.updated_at);

        const statusElement = document.querySelector("#support-chat-status");

        statusElement.textContent = status.title;
        statusElement.className =
            `px-3 py-2 rounded-lg font-estedad text-xs ${status.style}`;

        const isClosed = conversation.status === "closed";

        toggleStatusButton.textContent =
            isClosed ? "بازکردن گفتگو" : "بستن گفتگو";

        replyForm.classList.toggle("hidden", isClosed);

        document.querySelector("#support-closed-message")
            .classList.toggle("hidden", !isClosed);
    }


    function mergeConversations(data) {
        const incoming = Array.isArray(data)
            ? data
            : Array.isArray(data.results)
                ? data.results
                : [];

        supportConversations = incoming;

        updateStatistics();
        renderConversationList();

        const selected = supportConversations.find(
            item => String(item.id) === String(activeSupportConversation)
        );

        if (selected) {
            renderActiveConversation(selected);
        } else if (activeSupportConversation) {
            activeSupportConversation = null;
            supportLastMessageId = 0;
            renderActiveConversation(null);
        }
    }


    async function loadConversations(showLoading = false) {
        if (supportIsLoading || !supportPageActive) return;

        supportIsLoading = true;

        if (showLoading) {
            list.innerHTML = `
                <div class="p-10 text-center font-estedad text-sm text-gray-400">
                    در حال دریافت گفتگوها...
                </div>
            `;
        }

        try {
            const response = await fetch(SUPPORT_API, {
                headers: authHeaders()
            });

            if (!response.ok) {
                throw new Error("دریافت گفتگوها با خطا مواجه شد.");
            }

            const data = await response.json();

            if (!supportPageActive) return;

            mergeConversations(data);

        } catch (error) {
            console.error("Support conversations error:", error);

            if (showLoading && supportPageActive) {
                list.innerHTML = `
                    <div class="p-8 text-center text-red-500 font-estedad text-sm leading-7">
                        دریافت گفتگوها ممکن نیست. اتصال به سرور را بررسی کنید.
                    </div>
                `;
            }

        } finally {
            supportIsLoading = false;
        }
    }


    async function loadConversation(id, initial = true) {
        activeSupportConversation = id;

        if (initial) {
            supportLastMessageId = 0;
            renderConversationList();

            messageList.innerHTML = `
                <div class="text-center text-gray-400 font-estedad text-sm py-10">
                    در حال دریافت پیام‌ها...
                </div>
            `;

            const selected = supportConversations.find(
                item => String(item.id) === String(id)
            );

            renderActiveConversation(selected);
        }

        try {
            const controller = new AbortController();

            const timeout = setTimeout(() => {
                controller.abort();
            }, 15000);

            let response;

            try {
                response = await fetch(`${SUPPORT_API}${id}/`, {
                    headers: authHeaders(),
                    signal: controller.signal
                });
            } finally {
                clearTimeout(timeout);
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "دریافت تاریخچه گفتگو با خطا مواجه شد."
                );
            }

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(id)
            ) {
                return;
            }

            const conversation = data.conversation || data;

            const messages = Array.isArray(data.messages)
                ? data.messages
                : Array.isArray(conversation.messages)
                    ? conversation.messages
                    : [];

            const index = supportConversations.findIndex(
                item => String(item.id) === String(id)
            );

            if (index !== -1) {
                supportConversations[index] = {
                    ...supportConversations[index],
                    ...conversation
                };
            }

            renderActiveConversation(conversation);
            renderMessages(messages);

            supportLastMessageId = messages.reduce(
                (max, message) => Math.max(max, Number(message.id) || 0),
                0
            );

            renderConversationList();

        } catch (error) {
            console.error("Support conversation detail error:", error);

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(id)
            ) {
                return;
            }

            messageList.innerHTML = `
                <div class="text-center text-red-500 font-estedad text-sm py-10 leading-8">
                    ${error.name === "AbortError"
                        ? "زمان دریافت پیام‌ها به پایان رسید. دوباره گفتگو را انتخاب کنید."
                        : "دریافت پیام‌ها امکان‌پذیر نیست. اتصال به سرور را بررسی کنید."}
                </div>
            `;
        }
    }


    async function pollNewMessages() {
        if (
            !supportPageActive ||
            !activeSupportConversation ||
            supportIsPolling
        ) return;

        supportIsPolling = true;

        const conversationId = activeSupportConversation;

        try {
            const response = await fetch(
                `${SUPPORT_API}${conversationId}/?after_id=${supportLastMessageId}`,
                {
                    headers: authHeaders()
                }
            );

            if (!response.ok) {
                throw new Error("دریافت پیام‌های جدید ناموفق بود.");
            }

            const data = await response.json();

            if (
                !supportPageActive ||
                String(activeSupportConversation) !== String(conversationId)
            ) return;

            const conversation = data.conversation || data;

            const messages = Array.isArray(data.messages)
                ? data.messages
                : Array.isArray(conversation.messages)
                    ? conversation.messages
                    : [];

            if (messages.length) {
                const newMessages = messages.filter(
                    message => Number(message.id) > supportLastMessageId
                );

                if (newMessages.length) {
                    renderMessages(newMessages, true);

                    supportLastMessageId = Math.max(
                        supportLastMessageId,
                        ...newMessages.map(message => Number(message.id) || 0)
                    );

                    await loadConversations();
                }
            }

            const index = supportConversations.findIndex(
                item => String(item.id) === String(conversationId)
            );

            if (index !== -1) {
                supportConversations[index] = {
                    ...supportConversations[index],
                    ...conversation
                };

                renderActiveConversation(supportConversations[index]);
                renderConversationList();
            }

        } catch (error) {
            console.error("Support polling error:", error);

        } finally {
            supportIsPolling = false;
        }
    }


    function startSupportPolling() {
        if (supportPollingTimer) {
            clearInterval(supportPollingTimer);
            supportPollingTimer = null;
        }

        supportPollingTimer = setInterval(async () => {
            if (!supportPageActive) {
                clearInterval(supportPollingTimer);
                supportPollingTimer = null;
                return;
            }

            await loadConversations();
            await pollNewMessages();

        }, SUPPORT_POLL_INTERVAL);
    }


    // انتخاب گفتگو
    list.addEventListener("click", event => {
        const button = event.target.closest("[data-support-conversation]");

        if (!button) return;

        loadConversation(button.dataset.supportConversation);
    });


    // جست‌وجو
    searchInput.addEventListener("input", () => {
        supportSearchValue = searchInput.value.trim().toLowerCase();
        renderConversationList();
    });


    // فیلتر
    document.querySelectorAll("[data-support-filter]").forEach(button => {
        button.addEventListener("click", () => {
            activeSupportFilter = button.dataset.supportFilter;

            document.querySelectorAll("[data-support-filter]").forEach(item => {
                item.className =
                    "support-filter bg-gray-50 text-gray-500 px-3 py-2 rounded-lg font-estedad text-xs";
            });

            button.className =
                "support-filter bg-blue1 text-white px-3 py-2 rounded-lg font-estedad text-xs";

            renderConversationList();
        });
    });


    // ارسال پاسخ
    replyForm.addEventListener("submit", async event => {
        event.preventDefault();

        const message = replyInput.value.trim();

        if (!message || !activeSupportConversation) return;

        sendButton.disabled = true;
        sendButton.textContent = "در حال ارسال...";

        try {
            const conversationId = activeSupportConversation;

            const response = await fetch(
                `${SUPPORT_API}${conversationId}/messages/`,
                {
                    method: "POST",
                    headers: authHeaders(true),
                    body: JSON.stringify({ message })
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.detail || "ارسال پاسخ با خطا مواجه شد."
                );
            }

            replyInput.value = "";

            await loadConversation(conversationId, true);
            await loadConversations();

            showFeedback("پاسخ با موفقیت ارسال شد.");

        } catch (error) {
            showFeedback(error.message, false);

        } finally {
            sendButton.disabled = false;
            sendButton.textContent = "ارسال پاسخ";
        }
    });


    // بستن یا بازکردن گفتگو
    toggleStatusButton.addEventListener("click", async () => {
        if (!activeSupportConversation) return;

        const conversation = supportConversations.find(
            item => String(item.id) === String(activeSupportConversation)
        );

        if (!conversation) return;

        const conversationId = activeSupportConversation;

        const newStatus =
            conversation.status === "closed" ? "open" : "closed";

        toggleStatusButton.disabled = true;

        try {
            const response = await fetch(
                `${SUPPORT_API}${conversationId}/`,
                {
                    method: "PATCH",
                    headers: authHeaders(true),
                    body: JSON.stringify({ status: newStatus })
                }
            );

            if (!response.ok) {
                throw new Error("تغییر وضعیت گفتگو انجام نشد.");
            }

            await loadConversations();

            const updated = supportConversations.find(
                item => String(item.id) === String(conversationId)
            );

            if (updated) {
                renderActiveConversation(updated);
            }

            showFeedback(
                newStatus === "closed"
                    ? "گفتگو بسته شد."
                    : "گفتگو دوباره باز شد."
            );

        } catch (error) {
            showFeedback(error.message, false);

        } finally {
            toggleStatusButton.disabled = false;
        }
    });


    // دریافت اولیه و شروع Polling
    loadConversations(true).then(() => {
        if (supportPageActive) {
            startSupportPolling();
        }
    });
}


// توقف Polling هنگام خروج از صفحه
export function stopSupportPolling() {
    if (supportPollingTimer) {
        clearInterval(supportPollingTimer);
        supportPollingTimer = null;
    }

    supportPageActive = false;
}
