
const API_URL = 'http://127.0.0.1:8000/api/accounts/admin/account-requests/';

export function organizerRequestsSection() {
    return `
        <section class="flex flex-col gap-6 font-pelak" dir="rtl">

            <!-- Page Heading -->
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <span class="h-6 w-1.5 rounded-full bg-blue1"></span>

                        <h2 class="font-pelak text-xl font-bold text-slate-900">
                            درخواست‌های ارتقای حساب
                        </h2>
                    </div>

                    <p class="font-pelak text-[13px] font-medium leading-7 text-slate-500">
                        درخواست‌های کاربران برای تبدیل حساب به برگزارکننده را بررسی و مدیریت کنید.
                    </p>
                </div>

                <div class="flex items-center gap-2 rounded-xl border border-blue1/15 bg-blue1/5 px-4 py-2">
                    <span class="size-2 rounded-full bg-blue1"></span>
                    <span class="font-pelak text-xs font-semibold text-blue1">
                        مدیریت درخواست‌ها
                    </span>
                </div>
            </div>

            <!-- Main Panel -->
            <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <!-- Panel Header -->
                <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-5 py-6 md:px-6">

                    <div class="flex items-center gap-3">
                        <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue1/10 text-blue1">
                            <svg class="size-5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M8 3h8a2 2 0 012 2v15a1 1 0 01-1.5.86L12 18l-4.5 2.86A1 1 0 016 20V5a2 2 0 012-2z"/>
                                <path d="M9 8h6M9 12h6"/>
                            </svg>
                        </div>

                        <div class="flex flex-col gap-1">
                            <h3 class="font-pelak text-[15px] font-bold text-slate-900">
                                فهرست درخواست‌ها
                            </h3>

                            <p class="font-pelak text-xs font-medium text-slate-500">
                                اطلاعات متقاضیان و وضعیت بررسی درخواست‌ها
                            </p>
                        </div>
                    </div>

                    <span class="rounded-xl border border-slate-200 bg-white px-4 py-2 font-pelak text-xs font-semibold text-slate-600">
                        درخواست‌های کاربران
                    </span>
                </div>

                <!-- Table -->
                <div class="w-full overflow-x-auto">

                    <table class="w-full min-w-[1050px] border-collapse text-right">

                        <thead class="border-b border-slate-200 bg-slate-50">
                            <tr class="font-pelak text-[11px] font-semibold text-slate-500">
                                <th class="whitespace-nowrap px-5 py-4">نام و نام خانوادگی</th>
                                <th class="whitespace-nowrap px-5 py-4">شماره تماس</th>
                                <th class="whitespace-nowrap px-5 py-4">حوزه فعالیت</th>
                                <th class="whitespace-nowrap px-5 py-4">نام مجموعه</th>
                                <th class="whitespace-nowrap px-5 py-4">آدرس</th>
                                <th class="whitespace-nowrap px-5 py-4">وضعیت</th>
                                <th class="whitespace-nowrap px-5 py-4">عملیات</th>
                            </tr>
                        </thead>

                        <tbody
                            id="organizer-requests-body"
                            class="divide-y divide-slate-100 bg-white font-pelak text-xs"
                        >
                            <tr>
                                <td colspan="7" class="px-6 py-14 text-center">
                                    <div class="flex flex-col items-center gap-4">
                                        <div class="size-9 animate-spin rounded-full border-4 border-blue1/10 border-t-blue1"></div>
                                        <p class="font-pelak text-sm font-medium text-slate-500">
                                            در حال دریافت درخواست‌ها...
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>

                <!-- Footer -->
                <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 md:px-6">
                    <p class="font-pelak text-[11px] font-medium text-slate-500">
                        درخواست‌های در انتظار بررسی از همین بخش قابل تأیید یا رد هستند.
                    </p>

                    <span class="font-pelak text-[11px] text-slate-400">
                        مدیریت برگزارکنندگان دورچی
                    </span>
                </div>

            </div>

        </section>
    `;
}


export async function initOrganizerRequests() {

    const tbody = document.querySelector('#organizer-requests-body');

    if (!tbody) return;

    const token = localStorage.getItem('adminToken');

    const escapeHTML = (value) => {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    };

    if (!token) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-12 text-center">
                    <div class="inline-flex rounded-xl border border-red-200 bg-red-50 px-5 py-4">
                        <p class="font-pelak text-sm font-medium text-red-600">
                            توکن ورود مدیر پیدا نشد.
                        </p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    const activityNames = {
        educational: 'آموزشی',
        technology: 'فناوری',
        artistic: 'هنری',
        cultural: 'فرهنگی',
        other: 'سایر'
    };

    const statusNames = {
        pending: {
            label: 'در انتظار بررسی',
            style: 'border-amber-200 bg-amber-50 text-amber-700',
            dot: 'bg-amber-500'
        },
        approved: {
            label: 'تأیید شده',
            style: 'border-emerald-200 bg-emerald-50 text-emerald-700',
            dot: 'bg-emerald-500'
        },
        rejected: {
            label: 'رد شده',
            style: 'border-red-200 bg-red-50 text-red-600',
            dot: 'bg-red-500'
        }
    };

    // مدیریت دکمه‌های تأیید و رد
    tbody.onclick = async (event) => {

        const button = event.target.closest('[data-action]');

        if (!button || button.disabled) return;

        const requestId = button.dataset.requestId;
        const decision = button.dataset.action;

        const actionText = decision === 'approved' ? 'تأیید' : 'رد';

        if (!confirm(`آیا از ${actionText} این درخواست مطمئن هستید؟`)) {
            return;
        }

        const row = button.closest('tr');
        const buttons = row.querySelectorAll('button');

        buttons.forEach(item => item.disabled = true);

        const originalHTML = button.innerHTML;

        button.textContent = 'در حال انجام...';

        try {

            const response = await fetch(
                `${API_URL}${requestId}/decision/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Token ${token}`
                    },
                    body: JSON.stringify({
                        decision: decision
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || 'عملیات انجام نشد.'
                );
            }

            // دریافت مجدد جدول با وضعیت جدید
            await initOrganizerRequests();

        } catch (error) {

            console.error('Decision error:', error);

            alert(error.message);

            buttons.forEach(item => item.disabled = false);

            button.innerHTML = originalHTML;

        }
    };

    try {

        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Authorization': `Token ${token}`
            }
        });

        if (response.status === 403) {
            throw new Error('شما دسترسی مدیر سایت را ندارید.');
        }

        if (!response.ok) {
            throw new Error('دریافت درخواست‌ها با خطا مواجه شد.');
        }

        const result = await response.json();

        const requests = Array.isArray(result)
            ? result
            : result.results;

        if (!Array.isArray(requests) || requests.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="px-6 py-14 text-center">

                        <div class="flex flex-col items-center gap-4">

                            <div class="flex size-14 items-center justify-center rounded-2xl bg-blue1/10 text-blue1">
                                <svg class="size-7" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M8 3h8a2 2 0 012 2v15a1 1 0 01-1.5.86L12 18l-4.5 2.86A1 1 0 016 20V5a2 2 0 012-2z"/>
                                    <path d="M9 8h6M9 12h6"/>
                                </svg>
                            </div>

                            <h3 class="font-pelak text-sm font-bold text-slate-800">
                                درخواستی وجود ندارد
                            </h3>

                            <p class="font-pelak text-xs font-medium text-slate-500">
                                هنوز هیچ درخواست ارتقای حسابی ثبت نشده است.
                            </p>

                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = requests.map(request => {

            const statusInfo = statusNames[request.status];

            if (!statusInfo) return '';

            const activity = activityNames[request.activity] || '—';

            const organization = request.organization_name || '—';

            const operation = request.status === 'pending'
                ? `
                    <div class="flex items-center gap-2">

                        <button
                            type="button"
                            data-action="approved"
                            data-request-id="${request.id}"
                            class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 font-pelak text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <svg class="size-3.5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 13l4 4L19 7"/>
                            </svg>
                            تأیید
                        </button>

                        <button
                            type="button"
                            data-action="rejected"
                            data-request-id="${request.id}"
                            class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-pelak text-[11px] font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <svg class="size-3.5" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M6 6l12 12M18 6 6 18"/>
                            </svg>
                            رد
                        </button>

                    </div>
                `
                : `
                    <span class="inline-flex items-center gap-1.5 font-pelak text-[11px] font-medium text-slate-400">
                        <svg class="size-3.5" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1.8"
                            stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="9"/>
                            <path d="M8 12l3 3 5-6"/>
                        </svg>
                        بررسی شده
                    </span>
                `;

            return `
                <tr class="transition-colors duration-200 hover:bg-slate-50/80">

                    <td class="px-5 py-5 align-middle">
                        <span class="font-pelak text-xs font-semibold text-slate-900">
                            ${escapeHTML(request.full_name)}
                        </span>
                    </td>

                    <td class="whitespace-nowrap px-5 py-5 align-middle">
                        <span class="font-pelak text-xs font-medium text-slate-600" dir="ltr">
                            ${escapeHTML(request.phone)}
                        </span>
                    </td>

                    <td class="px-5 py-5 align-middle">
                        <span class="inline-flex rounded-lg border border-blue1/15 bg-blue1/5 px-3 py-1.5 font-pelak text-[11px] font-semibold text-blue1">
                            ${escapeHTML(activity)}
                        </span>
                    </td>

                    <td class="px-5 py-5 align-middle">
                        <span class="font-pelak text-xs font-medium text-slate-700">
                            ${escapeHTML(organization)}
                        </span>
                    </td>

                    <td class="min-w-[180px] px-5 py-5 align-middle">
                        <span class="block break-words font-pelak text-xs font-medium leading-6 text-slate-600">
                            ${escapeHTML(request.address || '—')}
                        </span>
                    </td>

                    <td class="whitespace-nowrap px-5 py-5 align-middle">
                        <span class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 font-pelak text-[11px] font-semibold ${statusInfo.style}">
                            <span class="size-1.5 rounded-full ${statusInfo.dot}"></span>
                            ${statusInfo.label}
                        </span>
                    </td>

                    <td class="whitespace-nowrap px-5 py-5 align-middle">
                        ${operation}
                    </td>

                </tr>
            `;

        }).join('');

    } catch (error) {

        console.error('Organizer requests error:', error);

        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-12 text-center">

                    <div class="inline-flex rounded-xl border border-red-200 bg-red-50 px-5 py-4">
                        <p class="font-pelak text-sm font-medium text-red-600">
                            ${escapeHTML(error.message)}
                        </p>
                    </div>

                </td>
            </tr>
        `;

    }
}
