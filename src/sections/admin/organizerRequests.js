
const API_URL = 'http://127.0.0.1:8000/api/accounts/admin/account-requests/';

export function organizerRequestsSection() {
    return `
        <section class="flex flex-col gap-6">

            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-base font-semibold">
                    درخواست ها
                </h2>

                <p class="font-pelak font-medium text-sm text-gray-500">
                    درخواست های ارتقا حساب
                </p>
            </div>

            <div class="w-full overflow-x-auto rounded-xl border border-gray-300">

                <table class="w-full text-sm text-right">

                    <thead class="bg-blue2">
                        <tr class="font-pelak font-semibold text-xs text-blue1">
                            <th class="p-4">نام و نام خانوادگی</th>
                            <th class="p-4">شماره تماس</th>
                            <th class="p-4">حوزه فعالیت</th>
                            <th class="p-4">نام مجموعه</th>
                            <th class="p-4">آدرس</th>
                            <th class="p-4">وضعیت</th>
                            <th class="p-4">عملیات</th>
                        </tr>
                    </thead>

                    <tbody id="organizer-requests-body"
                        class="[&>tr:nth-child(odd)]:bg-white [&>tr:nth-child(even)]:bg-blue2 font-pelak font-semibold text-xs">

                        <tr>
                            <td colspan="7" class="p-8 text-center text-gray-500">
                                در حال دریافت درخواست ها...
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </section>
    `;
}


export async function initOrganizerRequests() {

    const tbody = document.querySelector('#organizer-requests-body');

    if (!tbody) return;

    const token = localStorage.getItem('adminToken');

    const escapeHTML = (value) => {
        return String(value ?? '').replace(/[&<>"']/g, (char) => ({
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
                <td colspan="7" class="p-8 text-center text-red-500">
                    توکن ورود مدیر پیدا نشد.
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
            style: 'bg-yellow-50 text-yellow-700'
        },
        approved: {
            label: 'تأیید شده',
            style: 'bg-green-50 text-green-700'
        },
        rejected: {
            label: 'رد شده',
            style: 'bg-red-50 text-red-700'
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

            button.textContent = actionText;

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
            throw new Error('دریافت درخواست ها با خطا مواجه شد.');
        }

        const result = await response.json();

        const requests = Array.isArray(result)
            ? result
            : result.results;

        if (!Array.isArray(requests) || requests.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="p-8 text-center text-gray-500">
                        هنوز درخواستی ثبت نشده است.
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
                            data-action="approved"
                            data-request-id="${request.id}"
                            class="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs">
                            تأیید
                        </button>

                        <button
                            data-action="rejected"
                            data-request-id="${request.id}"
                            class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs">
                            رد
                        </button>

                    </div>
                `
                : `
                    <span class="text-xs text-gray-400">
                        بررسی شده
                    </span>
                `;

            return `
                <tr>
                    <td class="p-4">${escapeHTML(request.full_name)}</td>

                    <td class="p-4">${escapeHTML(request.phone)}</td>

                    <td class="p-4">${escapeHTML(activity)}</td>

                    <td class="p-4">${escapeHTML(organization)}</td>

                    <td class="p-4">${escapeHTML(request.address)}</td>

                    <td class="p-4">
                        <span class="inline-flex px-3 py-1.5 rounded-lg ${statusInfo.style} text-xs">
                            ${statusInfo.label}
                        </span>
                    </td>

                    <td class="p-4">
                        ${operation}
                    </td>
                </tr>
            `;

        }).join('');

    } catch (error) {

        console.error('Organizer requests error:', error);

        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="p-8 text-center text-red-500">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

    }
}
