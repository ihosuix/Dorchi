
import "../../styles/support.css";

const SUPPORT_API = "http://127.0.0.1:8000/api/support/conversation/";
const POLLING_INTERVAL = 3000;

export function supportWidget() {
    return `
        <div id="support-widget" class="fixed bottom-6 right-6 z-[999] font-estedad">

            <div
                id="support-window"
                class="hidden absolute bottom-[82px] right-0 w-[min(420px,calc(100vw-32px))] h-[580px] max-h-[calc(100vh-120px)] bg-white rounded-[24px] shadow-[0_20px_70px_rgba(15,23,42,0.20)] border border-gray-100 overflow-hidden flex-col"
            >

                <!-- Header -->
                <div class="relative bg-blue1 px-5 pt-5 pb-6 text-white overflow-hidden">

                    <div class="absolute -top-12 -left-10 w-40 h-40 rounded-full bg-white/5"></div>
                    <div class="absolute -bottom-16 right-10 w-36 h-36 rounded-full bg-white/5"></div>

                    <div class="relative flex items-center justify-between">

                        <div class="flex items-center gap-3">

                            <div class="relative w-11 h-11 rounded-2xl bg-white/15 border border-white/15 flex items-center justify-center">
                                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
                                </svg>
                            </div>

                            <div>
                                <h3 class="font-pelak text-base">پشتیبانی دورچی</h3>
                                <div class="flex items-center gap-1.5 mt-1">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-300"></span>
                                    <span class="text-[11px] text-white/80">پاسخ‌گوی شما هستیم</span>
                                </div>
                            </div>

                        </div>

                        <button
                            id="support-close"
                            type="button"
                            aria-label="بستن پنجره پشتیبانی"
                            class="w-9 h-9 rounded-xl hover:bg-white/15 flex items-center justify-center transition"
                        >
                            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="m18 6-12 12M6 6l12 12"/>
                            </svg>
                        </button>

                    </div>

                    <p class="relative text-xs text-white/75 mt-4 leading-6">
                        سؤالی دارید؟ از طریق گفت‌وگو با تیم پشتیبانی در ارتباط باشید.
                    </p>

                </div>

                <!-- Chat Body -->
                <div
                    id="support-messages"
                    class="flex-1 overflow-y-auto px-4 py-5 bg-[#F7F9FC] flex flex-col gap-4"
                    dir="rtl"
                >

                    <!-- Welcome Message -->
                    <div id="support-welcome" class="flex items-end gap-2">

                        <div class="w-8 h-8 shrink-0 rounded-xl bg-blue1/10 flex items-center justify-center text-blue1">
                            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
                            </svg>
                        </div>

                        <div class="max-w-[82%]">
                            <div class="bg-white border border-gray-100 rounded-2xl rounded-br-md px-4 py-3 shadow-sm">
                                <p class="text-[13px] leading-7 text-gray-700">
                                    سلام، به دورچی خوش اومدید.
                                    چطور می‌تونیم کمکتون کنیم؟
                                </p>
                            </div>
                            <span class="block text-[10px] text-gray-400 mt-1 mr-1">پشتیبانی دورچی</span>
                        </div>

                    </div>

                   <!-- Quick Actions -->
<div id="support-quick-actions" class="pr-10 flex flex-col items-start gap-2">

    <span class="text-[11px] text-gray-400 mb-1">
        شاید این موارد کمکتون کنه:
    </span>

    <button type="button" data-support-action="register"
        class="support-quick-action">
        نحوه ثبت‌نام در دوره‌ها
        <span>←</span>
    </button>

    <button type="button" data-support-action="account"
        class="support-quick-action">
        راهنمای ساخت حساب کاربری
        <span>←</span>
    </button>

    <button type="button" data-support-action="organizer"
        class="support-quick-action">
        درخواست حساب برگزارکننده
        <span>←</span>
    </button>

</div>

                    <!-- Dynamic Messages -->
                    <div id="support-history" class="flex flex-col gap-4"></div>

                </div>

                <!-- Input Area -->
                <div class="bg-white border-t border-gray-100 px-4 pt-3 pb-4">

                    <form id="support-form" class="flex items-center gap-2">

                        <div class="flex-1 min-w-0 flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-3 focus-within:border-blue1/50 focus-within:ring-2 focus-within:ring-blue1/5 transition">

                            <input
                                id="support-input"
                                type="text"
                                autocomplete="off"
                                maxlength="5000"
                                placeholder="پیامت رو بنویس..."
                                class="w-full min-w-0 bg-transparent outline-none border-0 py-3 text-[12px] text-gray-700 placeholder:text-gray-400"
                            />

                        </div>

                        <button
                            id="support-submit"
                            type="submit"
                            aria-label="ارسال پیام"
                            class="w-11 h-11 shrink-0 rounded-2xl bg-blue1 hover:bg-blue1/90 text-white flex items-center justify-center transition shadow-md shadow-blue1/15"
                        >
                            <svg class="w-5 h-5 -rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path d="m22 2-7 20-4-9-9-4Z"/>
                                <path d="M22 2 11 13"/>
                            </svg>
                        </button>

                    </form>

                    <p id="support-error" class="hidden text-center text-[11px] text-red-500 mt-2"></p>

                    <p class="text-center text-[10px] text-gray-400 mt-3">
                        پشتیبانی آنلاین دورچی
                    </p>

                </div>

            </div>

            <!-- Launcher -->
            <button
                id="support-toggle"
                type="button"
                aria-label="گفت‌وگو با پشتیبانی"
                aria-expanded="false"
                class="relative w-[62px] h-[62px] rounded-[22px] bg-blue1 hover:bg-blue1/90 text-white shadow-[0_8px_30px_rgba(15,45,90,0.25)] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 group"
            >

                <span class="absolute inset-0 rounded-[22px] bg-blue1 animate-ping opacity-15"></span>

                <svg id="support-launcher-icon" class="relative w-7 h-7 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
                </svg>

                <span class="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-emerald-400 border-[3px] border-white"></span>

            </button>

        </div>
    `;
}


export function initSupportWidget() {
    const widget = document.querySelector("#support-widget");

    if (!widget || widget.dataset.initialized === "true") return;

    widget.dataset.initialized = "true";

    const toggleButton = widget.querySelector("#support-toggle");
    const closeButton = widget.querySelector("#support-close");
    const chatWindow = widget.querySelector("#support-window");
    const form = widget.querySelector("#support-form");
    const input = widget.querySelector("#support-input");
    const messages = widget.querySelector("#support-messages");
    const history = widget.querySelector("#support-history");
    const quickActions = widget.querySelector("#support-quick-actions");
    const launcherIcon = widget.querySelector("#support-launcher-icon");
    const submitButton = widget.querySelector("#support-submit");
    const errorElement = widget.querySelector("#support-error");

    let isOpen = false;
    let conversationId = null;
    let lastMessageId = 0;
    let pollingTimer = null;
    let isSending = false;
    let isPolling = false;
    let isLoadingConversation = false;

    const renderedMessageIds = new Set();

    let quickReplyCounter = 0;

    const quickReplies = {

    register: "برای ثبت‌نام در دوره، ابتدا وارد حساب کاربری خود شوید. سپس دوره موردنظر را انتخاب کنید و مراحل ثبت‌نام را تکمیل کنید.",

    account: "برای ساخت حساب کاربری، وارد صفحه ورود و ثبت‌نام شوید. گزینه ثبت‌نام را انتخاب کنید و نام کاربری و رمز عبور خود را وارد کنید.",

    organizer: "برای دریافت حساب برگزارکننده، وارد داشبورد کاربری شوید و از بخش «درخواست تغییر حساب»، درخواست خود را ثبت کنید. پس از بررسی درخواست، نتیجه به شما اعلام خواهد شد."
    
    };


    function getToken() {
        return localStorage.getItem("token");
    }

    function getHeaders() {
        return {
            "Content-Type": "application/json",
            "Authorization": `Token ${getToken()}`
        };
    }

    async function apiRequest(url, options = {}) {
        const token = getToken();

        if (!token) {
            throw new Error("برای استفاده از پشتیبانی ابتدا وارد حساب کاربری شوید.");
        }

        const response = await fetch(url, {
            ...options,
            headers: {
                ...getHeaders(),
                ...options.headers
            }
        });

        let data = {};

        try {
            data = await response.json();
        } catch {
            data = {};
        }

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("نشست کاربری شما معتبر نیست. دوباره وارد حساب شوید.");
            }

            throw new Error(
                data.message ||
                data.detail ||
                "ارتباط با سرور با مشکل مواجه شد."
            );
        }

        return data;
    }

    function showError(message) {
        errorElement.textContent = message;
        errorElement.classList.remove("hidden");
    }

    function hideError() {
        errorElement.textContent = "";
        errorElement.classList.add("hidden");
    }

    function scrollToBottom() {
        messages.scrollTop = messages.scrollHeight;
    }

    function formatTime(value) {
        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "";

        return new Intl.DateTimeFormat("fa-IR", {
            hour: "2-digit",
            minute: "2-digit"
        }).format(date);
    }

    function clearHistory() {
        history.innerHTML = "";
        renderedMessageIds.clear();
        lastMessageId = 0;
        quickActions.classList.remove("hidden");
    }

    function addMessage(messageData) {
        if (!messageData || !messageData.id) return;

        const messageId = Number(messageData.id);

        if (renderedMessageIds.has(messageId)) return;

        renderedMessageIds.add(messageId);

        if (messageId > lastMessageId) {
            lastMessageId = messageId;
        }

        quickActions.classList.add("hidden");

        const isUser = messageData.sender_type === "user";
        const messageElement = document.createElement("div");

        if (isUser) {
            messageElement.className = "flex justify-start";

            const content = document.createElement("div");
            content.className = "max-w-[82%]";

            const bubble = document.createElement("div");
            bubble.className = "bg-blue1 text-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm";

            const text = document.createElement("p");
            text.className = "text-[13px] leading-7 whitespace-pre-wrap break-words";
            text.textContent = messageData.message;

            const time = document.createElement("span");
            time.className = "block text-[10px] text-white/65 mt-1";
            time.textContent = formatTime(messageData.created_at);

            bubble.appendChild(text);
            bubble.appendChild(time);
            content.appendChild(bubble);
            messageElement.appendChild(content);

        } else {
            messageElement.className = "flex items-end gap-2";

            const avatar = document.createElement("div");
            avatar.className = "w-8 h-8 shrink-0 rounded-xl flex items-center justify-center text-blue1";

           

            const content = document.createElement("div");
            content.className = "max-w-[82%] mr-auto";

            const bubble = document.createElement("div");
            bubble.className = "bg-white border border-gray-100 rounded-2xl rounded-br-md px-4 py-3 shadow-sm";

            const text = document.createElement("p");
            text.className = "text-[13px] leading-7 text-gray-700 whitespace-pre-wrap break-words";
            text.textContent = messageData.message;

            const time = document.createElement("span");
            time.className = "block text-[10px] text-gray-400 mt-1";
            time.textContent = formatTime(messageData.created_at);

            const label = document.createElement("span");
            label.className = "block text-[10px] text-gray-400 mt-1 mr-1";
            label.textContent = messageData.sender_name || "پشتیبانی دورچی";

            bubble.appendChild(text);
            bubble.appendChild(time);
            content.appendChild(bubble);
            content.appendChild(label);

            messageElement.appendChild(avatar);
            messageElement.appendChild(content);
        }

        history.appendChild(messageElement);
        scrollToBottom();
    }

    function resetConversation(newConversationId) {
        if (conversationId === newConversationId) return;

        conversationId = newConversationId;
        clearHistory();
    }

    async function loadConversation() {
        if (isLoadingConversation) return;

        isLoadingConversation = true;

        try {
            hideError();

            const data = await apiRequest(SUPPORT_API);

            if (!data.conversation) {
                if (conversationId !== null) {
                    conversationId = null;
                    clearHistory();
                }

                return;
            }

            const newConversationId = data.conversation.id;

            resetConversation(newConversationId);

            (data.messages || []).forEach(addMessage);

            scrollToBottom();

        } catch (error) {
            showError(error.message);

        } finally {
            isLoadingConversation = false;
        }
    }

    async function pollMessages() {
        if (
            !isOpen ||
            isPolling ||
            isLoadingConversation ||
            !getToken()
        ) {
            return;
        }

        isPolling = true;

        try {
            const url = conversationId
                ? `${SUPPORT_API}?after_id=${lastMessageId}`
                : SUPPORT_API;

            const data = await apiRequest(url);

            if (!data.conversation) return;

            const newConversationId = data.conversation.id;

            // اگر گفتگو عوض شده باشد، تاریخچه کامل آن را دوباره دریافت می‌کنیم.
            if (
                conversationId !== null &&
                conversationId !== newConversationId
            ) {
                await loadConversation();
                return;
            }

            resetConversation(newConversationId);

            (data.messages || []).forEach(addMessage);

        } catch (error) {
            console.error("Support polling error:", error);

        } finally {
            isPolling = false;
        }
    }

    function startPolling() {
        if (pollingTimer) return;

        pollingTimer = setInterval(() => {
            pollMessages();
        }, POLLING_INTERVAL);
    }

    function stopPolling() {
        if (!pollingTimer) return;

        clearInterval(pollingTimer);
        pollingTimer = null;
    }

    async function openChat() {
        if (isOpen) return;

        isOpen = true;

        chatWindow.classList.remove("hidden");
        chatWindow.classList.add("flex");

        toggleButton.setAttribute("aria-expanded", "true");

        launcherIcon.innerHTML = `
            <path d="m18 6-12 12M6 6l12 12"/>
        `;

        input.focus();

        await loadConversation();

        if (isOpen) {
            startPolling();
            scrollToBottom();
        }
    }

    function closeChat() {
        isOpen = false;

        stopPolling();

        chatWindow.classList.add("hidden");
        chatWindow.classList.remove("flex");

        toggleButton.setAttribute("aria-expanded", "false");

        launcherIcon.innerHTML = `
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
        `;
    }

    async function sendMessage(message) {
        if (isSending) return;

        isSending = true;
        submitButton.disabled = true;
        submitButton.classList.add("opacity-50", "cursor-not-allowed");

        hideError();

        try {
            const data = await apiRequest(SUPPORT_API, {
                method: "POST",
                body: JSON.stringify({
                    message,
                    page_url: window.location.href,
                    page_title: document.title
                })
            });

            if (data.conversation) {
                const newConversationId = data.conversation.id;

                if (
                    conversationId !== null &&
                    conversationId !== newConversationId
                ) {
                    resetConversation(newConversationId);

                    // در صورت تغییر گفتگو، تاریخچه کامل را از سرور می‌گیریم.
                    await loadConversation();

                } else {
                    resetConversation(newConversationId);

                    if (data.message) {
                        addMessage(data.message);
                    }
                }
            }

            input.value = "";
            scrollToBottom();

        } catch (error) {
            showError(error.message);

        } finally {
            isSending = false;
            submitButton.disabled = false;
            submitButton.classList.remove("opacity-50", "cursor-not-allowed");
            input.focus();
        }
    }

    toggleButton.addEventListener("click", () => {
        if (isOpen) {
            closeChat();
        } else {
            openChat();
        }
    });

    closeButton.addEventListener("click", closeChat);

   quickActions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-support-action]");

    if (!button) return;

    const action = button.dataset.supportAction;
    const reply = quickReplies[action];

    if (!reply) return;

    // نمایش سؤال انتخاب‌شده از طرف کاربر
    addMessage({
        id: -(Date.now() + 100000),
        sender_type: "user",
        message: button.textContent.trim(),
        created_at: new Date().toISOString()
    });

    // نمایش پاسخ آماده پشتیبانی
    quickReplyCounter++;

    addMessage({
        id: -(Date.now() + quickReplyCounter + 200000),
        sender_type: "admin",
        sender_name: "پشتیبانی دورچی",
        message: reply,
        created_at: new Date().toISOString()
    });
});

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const message = input.value.trim();

        if (!message || isSending) return;

        await sendMessage(message);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen) {
            closeChat();
        }
    });
}
