
export function accountRequestSection() {
    const inputClass = `
        w-full h-14 px-5
        bg-white border border-slate-300
        rounded-xl
        font-pelak font-medium text-sm text-slate-800
        placeholder:text-slate-400
        outline-none
        transition-all duration-200
        hover:border-slate-400
        focus:border-blue1 focus:ring-4 focus:ring-blue1/10
    `;

    const labelClass = "block mb-2.5 font-pelak font-semibold text-[13px] text-slate-700";

    return `
    <section class="flex flex-col gap-6 font-pelak" dir="rtl">

        <!-- Page Heading -->
        <div class="flex flex-wrap items-center justify-between gap-4">

            <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2">
                    <span class="w-1.5 h-6 bg-blue1 rounded-full"></span>

                    <h2 id="account-request-page-title"
                        class="font-pelak font-bold text-xl text-slate-900">
                        درخواست ارتقای حساب
                    </h2>
                </div>

                <p id="account-request-page-description"
                    class="font-pelak font-medium text-[13px] text-slate-500 leading-7">
                    در حال بررسی وضعیت حساب کاربری شما...
                </p>
            </div>

            <div id="account-request-page-badge"
                class="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 border border-slate-200">

                <span id="account-request-page-badge-dot"
                    class="w-2 h-2 rounded-full bg-slate-400"></span>

                <span id="account-request-page-badge-text"
                    class="font-pelak font-semibold text-xs text-slate-600">
                    در حال بررسی
                </span>
            </div>

        </div>

        <!-- Request Form -->
        <form id="account-request-form"
            class="hidden bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

            <!-- Form Header -->
            <div class="px-8 py-6 bg-slate-50/80 border-b border-slate-200">
                <div class="flex items-center gap-3">

                    <div class="w-10 h-10 rounded-xl bg-blue1/10 flex items-center justify-center">
                        <svg class="w-5 h-5 text-blue1"
                            fill="none" stroke="currentColor"
                            stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m18 0v-2a4 4 0 00-3-3.87M9 11a4 4 0 100-8 4 4 0 000 8zm8-7.87a4 4 0 010 7.75"/>
                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            اطلاعات متقاضی
                        </h3>
                        <p class="font-pelak font-medium text-xs text-slate-500">
                            اطلاعات شما برای بررسی درخواست توسط مدیریت استفاده می‌شود.
                        </p>
                    </div>

                </div>
            </div>

            <!-- Form Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 p-6 md:p-8">

                <div>
                    <label for="full_name" class="${labelClass}">
                        نام و نام خانوادگی
                        <span class="text-red-500">*</span>
                    </label>

                    <input id="full_name" name="full_name" type="text"
                        placeholder="نام و نام خانوادگی خود را وارد کنید"
                        required
                        class="${inputClass}">
                </div>

                <div>
                    <label for="phone" class="${labelClass}">
                        شماره تلفن
                        <span class="text-red-500">*</span>
                    </label>

                    <input id="phone" name="phone" type="tel"
                        placeholder="مثلاً 09123456789"
                        required
                        class="${inputClass} text-right"
                        dir="ltr">
                </div>

                <div>
                    <label for="activity" class="${labelClass}">
                        حوزه فعالیت
                        <span class="text-red-500">*</span>
                    </label>

                    <select id="activity" name="activity" required
                        class="${inputClass} cursor-pointer">
                        <option value="" disabled selected>
                            حوزه فعالیت خود را انتخاب کنید
                        </option>
                        <option value="educational">آموزشی</option>
                        <option value="technology">فناوری</option>
                        <option value="artistic">هنری</option>
                        <option value="cultural">فرهنگی</option>
                        <option value="other">سایر</option>
                    </select>
                </div>

                <div>
                    <label for="organization_name" class="${labelClass}">
                        نام مجموعه یا سازمان
                        <span class="font-pelak font-normal text-xs text-slate-400">
                            (اختیاری)
                        </span>
                    </label>

                    <input id="organization_name"
                        name="organization_name"
                        type="text"
                        placeholder="نام مجموعه یا سازمان شما"
                        class="${inputClass}">
                </div>

                <div class="md:col-span-2">
                    <label for="address" class="${labelClass}">
                        آدرس
                        <span class="text-red-500">*</span>
                    </label>

                    <input id="address" name="address" type="text"
                        placeholder="آدرس محل فعالیت خود را وارد کنید"
                        required
                        class="${inputClass}">
                </div>

                <div class="md:col-span-2">
                    <label for="description" class="${labelClass}">
                        توضیحات تکمیلی
                        <span class="font-pelak font-normal text-xs text-slate-400">
                            (اختیاری)
                        </span>
                    </label>

                    <textarea id="description" name="description"
                        placeholder="درباره فعالیت، سوابق یا هدف خود از برگزاری دوره و رویداد توضیح دهید..."
                        class="${inputClass} h-36 py-4 resize-none leading-7"></textarea>
                </div>

                <div id="request-message"
                    role="alert"
                    class="md:col-span-2 hidden rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-pelak font-medium text-sm leading-7">
                </div>

            </div>

            <!-- Form Footer -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 md:px-8 py-5 bg-slate-50/70 border-t border-slate-200">

                <p class="font-pelak font-medium text-xs text-slate-500 leading-6">
                    <span class="text-red-500">*</span>
                    تکمیل فیلدهای ستاره‌دار الزامی است.
                </p>

                <button id="account-request-submit" type="submit"
                    class="w-full sm:w-auto min-w-48 h-13 px-8
                    bg-blue1 text-white
                    font-pelak font-bold text-sm
                    rounded-xl
                    shadow-[0_5px_15px_rgba(43,86,221,0.18)]
                    hover:bg-blue-700
                    hover:shadow-[0_8px_20px_rgba(43,86,221,0.22)]
                    active:scale-[0.98]
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-200">
                    ثبت درخواست ارتقا
                </button>

            </div>
        </form>

        <!-- Request Status -->
        <div id="account-request-status"
            class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">

            <div class="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-slate-100">

                <div class="flex items-center gap-3">

                    <div id="request-status-icon"
                        class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                        <svg class="w-5 h-5" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/>
                        </svg>
                    </div>

                    <div class="flex flex-col gap-1">
                        <h3 class="font-pelak font-bold text-[15px] text-slate-900">
                            وضعیت درخواست
                        </h3>

                        <p class="font-pelak font-medium text-xs text-slate-500">
                            آخرین وضعیت بررسی درخواست ارتقای حساب
                        </p>
                    </div>
                </div>

                <span id="request-status-badge"
                    class="inline-flex items-center gap-2 bg-slate-100 text-slate-600 border border-slate-200 rounded-full px-4 py-2 font-pelak font-semibold text-xs">
                    <span class="w-2 h-2 rounded-full bg-slate-400"></span>
                    در حال بررسی
                </span>

            </div>

            <div class="px-6 md:px-8 py-6">
                <div class="flex items-start gap-3">

                    <span id="request-status-indicator"
                        class="w-1 min-h-12 self-stretch rounded-full bg-slate-200 shrink-0">
                    </span>

                    <div class="flex flex-col gap-2 py-1">
                        <p id="request-status-text"
                            class="font-pelak font-semibold text-sm text-slate-700 leading-7">
                            در حال دریافت وضعیت حساب...
                        </p>

                        <p id="request-status-description"
                            class="font-pelak font-normal text-xs text-slate-500 leading-6">
                            لطفاً منتظر بمانید.
                        </p>
                    </div>

                </div>
            </div>

        </div>

    </section>
    `;
}


export function initAccountRequest() {
    const form = document.querySelector('#account-request-form');

    if (!form) return;

    const token = localStorage.getItem('token');

    const message = document.querySelector('#request-message');
    const submitButton = document.querySelector('#account-request-submit');

    const pageTitle = document.querySelector('#account-request-page-title');
    const pageDescription = document.querySelector('#account-request-page-description');
    const pageBadge = document.querySelector('#account-request-page-badge');
    const pageBadgeText = document.querySelector('#account-request-page-badge-text');
    const pageBadgeDot = document.querySelector('#account-request-page-badge-dot');

    const statusText = document.querySelector('#request-status-text');
    const statusDescription = document.querySelector('#request-status-description');
    const statusBadge = document.querySelector('#request-status-badge');
    const statusIcon = document.querySelector('#request-status-icon');
    const statusIndicator = document.querySelector('#request-status-indicator');

    const API_URL = 'http://127.0.0.1:8000/api/accounts/account-request/';
    const STATUS_API_URL = 'http://127.0.0.1:8000/api/accounts/my-account-request/';

    const statuses = {
        not_submitted: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'برای تبدیل حساب کاربری به برگزارکننده، اطلاعات زیر را تکمیل کنید.',
            pageBadge: 'آماده ثبت درخواست',

            text: 'هنوز درخواستی ثبت نکرده‌اید.',
            description: 'برای ارتقای حساب خود به برگزارکننده، فرم بالا را تکمیل و ارسال کنید.',
            badge: 'ثبت نشده',

            colors: {
                badge: 'bg-slate-100 text-slate-600 border-slate-200',
                dot: 'bg-slate-400',
                indicator: 'bg-slate-300',
                icon: 'bg-slate-100 text-slate-500'
            },

            showForm: true
        },

        pending: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'درخواست شما ثبت شده و در حال بررسی توسط مدیریت است.',
            pageBadge: 'در انتظار بررسی مدیریت',

            text: 'درخواست ارتقای حساب شما با موفقیت ثبت شده است.',
            description: 'درخواست شما در انتظار بررسی مدیریت است. پس از اعلام نتیجه، وضعیت حساب شما در این بخش به‌روزرسانی می‌شود.',
            badge: 'در انتظار بررسی',

            colors: {
                badge: 'bg-amber-50 text-amber-700 border-amber-200',
                dot: 'bg-amber-500',
                indicator: 'bg-amber-400',
                icon: 'bg-amber-50 text-amber-600'
            },

            showForm: false
        },

        approved: {
            pageTitle: 'حساب برگزارکننده',
            pageDescription: 'حساب شما تأیید شده و دسترسی برگزارکننده برای شما فعال است.',
            pageBadge: 'حساب برگزارکننده فعال',

            text: 'حساب شما با موفقیت به برگزارکننده ارتقا یافت.',
            description: 'اکنون می‌توانید از امکانات پنل برگزارکننده برای ایجاد و مدیریت دوره‌ها و رویدادها استفاده کنید.',
            badge: 'تأیید شده',

            colors: {
                badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                dot: 'bg-emerald-500',
                indicator: 'bg-emerald-500',
                icon: 'bg-emerald-50 text-emerald-600'
            },

            showForm: false
        },

        rejected: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'درخواست قبلی شما تأیید نشده است. می‌توانید درخواست جدیدی ثبت کنید.',
            pageBadge: 'امکان ثبت درخواست مجدد',

            text: 'درخواست ارتقای حساب شما توسط مدیریت رد شده است.',
            description: 'در صورت تمایل می‌توانید اطلاعات خود را اصلاح کرده و درخواست جدیدی برای بررسی ارسال کنید.',
            badge: 'رد شده',

            colors: {
                badge: 'bg-red-50 text-red-700 border-red-200',
                dot: 'bg-red-500',
                indicator: 'bg-red-500',
                icon: 'bg-red-50 text-red-600'
            },

            showForm: true
        },

        loading: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'در حال بررسی وضعیت حساب کاربری شما...',
            pageBadge: 'در حال بررسی',

            text: 'در حال دریافت وضعیت حساب...',
            description: 'لطفاً منتظر بمانید.',
            badge: 'در حال بررسی',

            colors: {
                badge: 'bg-slate-100 text-slate-600 border-slate-200',
                dot: 'bg-slate-400',
                indicator: 'bg-slate-300',
                icon: 'bg-slate-100 text-slate-500'
            },

            showForm: false
        },

        error: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'دریافت اطلاعات حساب با مشکل مواجه شده است.',
            pageBadge: 'خطا در دریافت وضعیت',

            text: 'امکان دریافت وضعیت درخواست وجود ندارد.',
            description: 'ارتباط با سرور را بررسی کنید و صفحه را دوباره بارگذاری کنید.',
            badge: 'خطا در دریافت اطلاعات',

            colors: {
                badge: 'bg-red-50 text-red-700 border-red-200',
                dot: 'bg-red-500',
                indicator: 'bg-red-400',
                icon: 'bg-red-50 text-red-600'
            },

            showForm: false
        },

        login_required: {
            pageTitle: 'درخواست ارتقای حساب',
            pageDescription: 'برای مشاهده وضعیت یا ثبت درخواست، ابتدا وارد حساب کاربری شوید.',
            pageBadge: 'ورود به حساب ضروری است',

            text: 'برای ثبت درخواست باید وارد حساب کاربری شوید.',
            description: 'پس از ورود، می‌توانید وضعیت درخواست خود را مشاهده کنید.',
            badge: 'نیازمند ورود',

            colors: {
                badge: 'bg-slate-100 text-slate-600 border-slate-200',
                dot: 'bg-slate-400',
                indicator: 'bg-slate-300',
                icon: 'bg-slate-100 text-slate-500'
            },

            showForm: false
        }
    };

    const icons = {
        default: `
            <svg class="w-5 h-5" fill="none"
                stroke="currentColor" stroke-width="1.8"
                viewBox="0 0 24 24">
                <path stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/>
            </svg>
        `,

        approved: `
            <svg class="w-5 h-5" fill="none"
                stroke="currentColor" stroke-width="1.8"
                viewBox="0 0 24 24">
                <path stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5 13l4 4L19 7"/>
            </svg>
        `,

        rejected: `
            <svg class="w-5 h-5" fill="none"
                stroke="currentColor" stroke-width="1.8"
                viewBox="0 0 24 24">
                <path stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18L18 6M6 6l12 12"/>
            </svg>
        `
    };

    function showMessage(text, success = false) {
        message.textContent = text;

        message.className = `
            md:col-span-2 rounded-xl border px-5 py-4
            font-pelak font-medium text-sm leading-7
            ${success
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-red-50 border-red-200 text-red-600'}
        `;
    }

    function updateStatus(status) {
        const current = statuses[status];

        if (!current) {
            console.warn('Unknown account request status:', status);
            return;
        }

        const colors = current.colors;

        // Page heading
        pageTitle.textContent = current.pageTitle;
        pageDescription.textContent = current.pageDescription;
        pageBadgeText.textContent = current.pageBadge;

        pageBadge.className = `
            flex items-center gap-2 px-4 py-2 rounded-xl border
            ${colors.badge}
        `;

        pageBadgeText.className =
            'font-pelak font-semibold text-xs';

        pageBadgeDot.className =
            `w-2 h-2 rounded-full ${colors.dot}`;

        // Status content
        statusText.textContent = current.text;
        statusDescription.textContent = current.description;

        statusBadge.className = `
            inline-flex items-center gap-2 rounded-full
            px-4 py-2 border font-pelak font-semibold text-xs
            ${colors.badge}
        `;

        const dot = document.createElement('span');
        dot.className = `w-2 h-2 rounded-full ${colors.dot}`;

        statusBadge.replaceChildren(
            dot,
            document.createTextNode(current.badge)
        );

        statusIndicator.className = `
            w-1 min-h-12 self-stretch rounded-full shrink-0
            ${colors.indicator}
        `;

        statusIcon.className = `
            w-10 h-10 rounded-xl flex items-center justify-center
            ${colors.icon}
        `;

        if (status === 'approved') {
            statusIcon.innerHTML = icons.approved;
        } else if (status === 'rejected' || status === 'error') {
            statusIcon.innerHTML = icons.rejected;
        } else {
            statusIcon.innerHTML = icons.default;
        }

        // Form visibility
        form.classList.toggle('hidden', !current.showForm);
    }

    async function loadRequest() {
        if (!token) {
            updateStatus('login_required');
            return;
        }

        updateStatus('loading');

        try {
            const response = await fetch(STATUS_API_URL, {
                headers: {
                    'Authorization': `Token ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('دریافت وضعیت درخواست ناموفق بود.');
            }

            const data = await response.json();

            if (!data || typeof data !== 'object') {
                throw new Error('پاسخ سرور معتبر نیست.');
            }

            if (!data.status) {
                updateStatus('not_submitted');
                return;
            }

            if (!statuses[data.status] ||
                !['pending', 'approved', 'rejected'].includes(data.status)) {
                throw new Error('وضعیت دریافتی از سرور نامعتبر است.');
            }

            updateStatus(data.status);

        } catch (error) {
            console.error('Load request error:', error);
            updateStatus('error');
        }
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!token) {
            updateStatus('login_required');
            return;
        }

        if (!form.reportValidity()) return;

        const formData = new FormData(form);

        const data = {
            full_name: formData.get('full_name').trim(),
            phone: formData.get('phone').trim(),
            activity: formData.get('activity'),
            organization_name: formData.get('organization_name').trim(),
            address: formData.get('address').trim(),
            description: formData.get('description').trim()
        };

        submitButton.disabled = true;
        submitButton.textContent = 'در حال ثبت...';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${token}`
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                const errorText = Object.values(result)
                    .flat()
                    .join(' ');

                throw new Error(
                    errorText || 'ثبت درخواست انجام نشد.'
                );
            }

            form.reset();

            // وضعیت نهایی از سرور دریافت می‌شود
            await loadRequest();

        } catch (error) {
            showMessage(error.message);
            console.error('Account request error:', error);

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'ثبت درخواست ارتقا';
        }
    });

    loadRequest();
}
