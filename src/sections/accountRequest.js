
export function accountRequestSection() {
    return `
    <section class="flex flex-col gap-y-8">

        <form id="account-request-form"
            class="grid grid-cols-2 gap-4 p-8 rounded-4xl border border-gray-300">

            <div>
                <input id="full_name" name="full_name" type="text"
                    placeholder="نام و نام خانوادگی"
                    required
                    class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div>
                <input id="phone" name="phone" type="tel"
                    placeholder="شماره تلفن"
                    required
                    class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none text-right">
            </div>

            <div>
                <select id="activity" name="activity" required
                    class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none bg-white">
                    <option value="" disabled selected>حوزه فعالیت</option>
                    <option value="educational">آموزشی</option>
                    <option value="technology">فناوری</option>
                    <option value="artistic">هنری</option>
                    <option value="cultural">فرهنگی</option>
                    <option value="other">سایر</option>
                </select>
            </div>

            <div>
                <input id="organization_name" name="organization_name"
                    type="text"
                    placeholder="نام مجموعه یا سازمان"
                    class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div class="col-span-2">
                <input id="address" name="address" type="text"
                    placeholder="آدرس"
                    required
                    class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div class="col-span-2">
                <textarea id="description" name="description"
                    placeholder="توضیحات"
                    class="w-full h-32 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 pt-3 outline-none"></textarea>
            </div>

            <div id="request-message" class="col-span-2 hidden font-pelak text-sm"></div>

            <button id="account-request-submit" type="submit"
                class="col-span-2 w-full h-16 bg-blue1 text-white font-pelak font-semibold text-[16px] rounded-2xl">
                ثبت درخواست
            </button>

        </form>

        <div id="account-request-status"
            class="flex flex-row justify-between items-center border border-gray-300 rounded-2xl px-8 py-5">

            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak font-semibold text-[16px]">وضعیت درخواست</h2>
                <p id="request-status-text" class="font-pelak font-normal text-sm">
                    هنوز درخواستی ثبت نکرده‌اید.
                </p>
            </div>

            <div>
                <span id="request-status-badge"
                    class="bg-gray-100 text-gray-500 rounded-full px-4 py-1.5 font-pelak font-medium text-xs">
                    ثبت نشده
                </span>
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
    const statusText = document.querySelector('#request-status-text');
    const statusBadge = document.querySelector('#request-status-badge');

    const API_URL = 'http://127.0.0.1:8000/api/accounts/account-request/';
    const STATUS_API_URL = 'http://127.0.0.1:8000/api/accounts/my-account-request/';

    function showMessage(text, success = false) {
        message.textContent = text;
        message.classList.remove('hidden', 'text-red-500', 'text-green-600');
        message.classList.add(success ? 'text-green-600' : 'text-red-500');
    }

    function updateStatus(status) {
        const statuses = {
            pending: {
                text: 'درخواست شما ثبت شد و در انتظار تأیید مدیر است.',
                badge: 'در انتظار بررسی',
                classes: 'bg-yellow-100 text-yellow-600'
            },
            approved: {
                text: 'حساب شما با موفقیت به برگزارکننده ارتقا یافت.',
                badge: 'تأیید شده',
                classes: 'bg-green-100 text-green-600'
            },
            rejected: {
                text: 'درخواست شما توسط مدیر رد شده است. می‌توانید درخواست جدیدی ثبت کنید.',
                badge: 'رد شده',
                classes: 'bg-red-100 text-red-500'
            }
        };

        const current = statuses[status];

        if (!current) return;

        statusText.textContent = current.text;
        statusBadge.textContent = current.badge;
        statusBadge.className =
            `rounded-full px-4 py-1.5 font-pelak font-medium text-xs ${current.classes}`;
    }

    async function loadRequest() {
        if (!token) {
            showMessage('برای ثبت درخواست ابتدا وارد حساب خود شوید.');
            submitButton.disabled = true;
            return;
        }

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

            if (!data.status) return;

            updateStatus(data.status);

            if (data.status === 'pending' || data.status === 'approved') {
                form.classList.add('hidden');
            }

        } catch (error) {
            console.error('Load request error:', error);
        }
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!token) {
            showMessage('ابتدا وارد حساب کاربری خود شوید.');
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

                throw new Error(errorText || 'ثبت درخواست انجام نشد.');
            }

            showMessage('درخواست شما با موفقیت ثبت شد.', true);

            updateStatus(result.status);

            form.reset();
            form.classList.add('hidden');

        } catch (error) {
            showMessage(error.message);
            console.error('Account request error:', error);

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'ثبت درخواست';
        }
    });

    loadRequest();
}
