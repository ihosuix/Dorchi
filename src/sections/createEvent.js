
const API_BASE = 'http://127.0.0.1:8000/api/programs/';

export function createEventSection() {
    return `
    <section class="flex flex-col gap-y-8">

        <div class="flex flex-col pt-8 gap-y-2">
            <h2 class="font-pelak font-bold text-[16px]">ایجاد دوره یا رویداد</h2>
            <p class="font-pelak font-medium text-sm text-gray-400">
                اطلاعات برنامه جدید را تکمیل کنید
            </p>
        </div>

        <form id="create-program-form"
            enctype="multipart/form-data"
            class="flex flex-col gap-y-8 p-8 rounded-4xl border border-gray-300">

            <section>
                <h2 class="font-pelak font-semibold text-[16px] pb-8">
                    اطلاعات اصلی برنامه
                </h2>

                <div class="grid grid-cols-2 gap-x-4 gap-y-5">

                    <div class="col-span-2">
                        <input
                            type="text"
                            name="title"
                            id="program-title"
                            placeholder="عنوان برنامه"
                            required
                            maxlength="200"
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <select
                            name="type"
                            id="program-type"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-gray-500 text-xs px-6 outline-none focus:border-blue1"
                        >
                            <option value="">نوع برنامه</option>
                            <option value="event">رویداد</option>
                            <option value="course">دوره</option>
                        </select>
                    </div>

                    <div>
                        <select
                            name="category"
                            id="program-category"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-gray-500 text-xs px-6 outline-none focus:border-blue1"
                        >
                            <option value="">در حال دریافت دسته‌بندی‌ها...</option>
                        </select>
                    </div>

                    <div class="col-span-2">
                        <textarea
                            name="description"
                            id="program-description"
                            placeholder="توضیحات برنامه"
                            required
                            class="w-full h-32 border border-gray-300 rounded-2xl font-pelak text-xs px-6 pt-3 outline-none focus:border-blue1"
                        ></textarea>
                    </div>

                </div>
            </section>


            <section>
                <h2 class="font-pelak font-semibold text-[16px] pb-8">
                    زمان و مکان برگزاری
                </h2>

                <div class="grid grid-cols-2 gap-x-4 gap-y-5">

                    <div>
                        <input
                            type="text"
                            name="start_date"
                            id="event-date"
                            placeholder="تاریخ شروع برگزاری"
                            autocomplete="off"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <input
                            type="text"
                            name="start_time"
                            id="event-time"
                            placeholder="ساعت شروع"
                            autocomplete="off"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <select
                            name="method"
                            id="program-method"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-gray-500 text-xs px-6 outline-none focus:border-blue1"
                        >
                            <option value="">روش برگزاری</option>
                            <option value="in_person">حضوری</option>
                            <option value="online">آنلاین</option>
                        </select>
                    </div>

                    <div id="course-end-date-wrapper" class="hidden">
                        <input
                            type="text"
                            name="end_date"
                            id="course-end-date"
                            placeholder="تاریخ پایان دوره"
                            autocomplete="off"
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div class="">
                        <input
                            type="text"
                            name="location"
                            id="program-location"
                            placeholder="آدرس محل برگزاری یا لینک جلسه آنلاین"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div class="col-span-2">
                        <input
                            type="text"
                            name="contact"
                            id="program-contact"
                            placeholder="آدرس شبکه‌های اجتماعی برگزارکننده جهت هماهنگی (اختیاری)"
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                </div>
            </section>


            <section>
                <h2 class="font-pelak font-semibold text-[16px] pb-8">
                    اطلاعات ثبت‌نام و رزرو
                </h2>

                <div class="grid grid-cols-2 gap-x-4 gap-y-5">

                    <div>
                        <input
                            type="number"
                            name="capacity"
                            id="program-capacity"
                            placeholder="ظرفیت شرکت‌کنندگان"
                            min="1"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <input
                            type="number"
                            name="price"
                            id="program-price"
                            placeholder="هزینه ثبت‌نام به تومان (رایگان: صفر)"
                            min="0"
                            value="0"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <input
                            type="text"
                            name="registration_start"
                            id="registration-start-date"
                            placeholder="تاریخ شروع ثبت‌نام"
                            autocomplete="off"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                    <div>
                        <input
                            type="text"
                            name="registration_end"
                            id="registration-end-date"
                            placeholder="تاریخ پایان ثبت‌نام"
                            autocomplete="off"
                            required
                            class="w-full h-16 border border-gray-300 rounded-2xl font-pelak text-xs px-6 outline-none focus:border-blue1"
                        >
                    </div>

                </div>
            </section>


            <section>
                <h2 class="font-pelak font-semibold text-[16px] pb-5">
                    تصویر برنامه
                </h2>

                <input
                    type="file"
                    name="image"
                    id="program-image"
                    accept="image/*"
                    class="w-full border border-gray-300 rounded-2xl p-5 font-pelak text-xs"
                >

                <p class="font-pelak text-xs text-gray-400 mt-3">
                    بارگذاری تصویر کاور اختیاری است.
                </p>
            </section>


            <div
                id="program-form-message"
                class="hidden font-pelak text-sm p-4 rounded-xl"
                role="alert"
            ></div>


            <button
                type="submit"
                id="program-submit-button"
                class="w-full h-16 bg-blue1 text-white font-pelak font-semibold text-[16px] rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
                ثبت برنامه
            </button>

        </form>

    </section>
    `;
}


// تبدیل ارقام فارسی و عربی به انگلیسی
function normalizeDigits(value) {
    const persian = '۰۱۲۳۴۵۶۷۸۹';
    const arabic = '٠١٢٣٤٥٦٧٨٩';

    return String(value)
        .replace(/[۰-۹]/g, digit => persian.indexOf(digit))
        .replace(/[٠-٩]/g, digit => arabic.indexOf(digit));
}


// تبدیل تاریخ شمسی به میلادی
function jalaliToGregorian(date) {

    const normalized = normalizeDigits(date.trim());

    const parts = normalized.split('/');

    if (parts.length !== 3) {
        throw new Error('فرمت تاریخ معتبر نیست.');
    }

    const jy = Number(parts[0]);
    const jm = Number(parts[1]);
    const jd = Number(parts[2]);

    if (
        !Number.isInteger(jy) ||
        !Number.isInteger(jm) ||
        !Number.isInteger(jd) ||
        jm < 1 ||
        jm > 12 ||
        jd < 1 ||
        jd > 31
    ) {
        throw new Error('تاریخ واردشده معتبر نیست.');
    }

    let year = jy + 1595;

    let days =
        -355668 +
        (365 * year) +
        Math.floor(year / 33) * 8 +
        Math.floor(((year % 33) + 3) / 4) +
        jd;

    days += jm < 7
        ? (jm - 1) * 31
        : ((jm - 7) * 30) + 186;

    let gy = 400 * Math.floor(days / 146097);

    days %= 146097;

    if (days > 36524) {
        gy += 100 * Math.floor(--days / 36524);
        days %= 36524;

        if (days >= 365) {
            days++;
        }
    }

    gy += 4 * Math.floor(days / 1461);

    days %= 1461;

    if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
    }

    let gd = days + 1;

    const leap =
        (gy % 4 === 0 && gy % 100 !== 0) ||
        gy % 400 === 0;

    const monthDays = [
        0,
        31,
        leap ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31
    ];

    let gm = 1;

    while (gm <= 12 && gd > monthDays[gm]) {
        gd -= monthDays[gm];
        gm++;
    }

    return [
        gy,
        String(gm).padStart(2, '0'),
        String(gd).padStart(2, '0')
    ].join('-');
}


// دریافت پیام خطای بک‌اند
function getApiError(data) {

    if (typeof data === 'string') {
        return data;
    }

    if (data.detail) {
        return data.detail;
    }

    return Object.entries(data)
        .map(([field, errors]) => {
            const message = Array.isArray(errors)
                ? errors.join('، ')
                : errors;

            return `${field}: ${message}`;
        })
        .join(' | ') || 'خطایی در ثبت برنامه رخ داد.';
}


// دریافت دسته‌بندی‌ها
async function loadProgramCategories() {

    const categorySelect = document.querySelector('#program-category');

    try {

        const response = await fetch(`${API_BASE}categories/`);

        if (!response.ok) {
            throw new Error('دریافت دسته‌بندی‌ها ناموفق بود.');
        }

        const data = await response.json();

        const categories = Array.isArray(data)
            ? data
            : data.results || [];

        categorySelect.innerHTML = `
            <option value="">انتخاب دسته‌بندی</option>
        `;

        categories.forEach(category => {

            const option = document.createElement('option');

            option.value = category.id;
            option.textContent = category.name;

            categorySelect.appendChild(option);
        });

        if (categories.length === 0) {
            categorySelect.innerHTML = `
                <option value="">هنوز دسته‌بندی ثبت نشده است</option>
            `;
        }

    } catch (error) {

        console.error(error);

        categorySelect.innerHTML = `
            <option value="">خطا در دریافت دسته‌بندی‌ها</option>
        `;
    }
}


// فعال‌سازی فرم
export function initCreateEvent() {

    const form = document.querySelector('#create-program-form');

    if (!form) return;

    const typeSelect = document.querySelector('#program-type');
    const methodSelect = document.querySelector('#program-method');

    const endDateWrapper = document.querySelector('#course-end-date-wrapper');
    const endDateInput = document.querySelector('#course-end-date');

    const locationInput = document.querySelector('#program-location');

    const submitButton = document.querySelector('#program-submit-button');
    const messageBox = document.querySelector('#program-form-message');

    // نمایش تاریخ پایان فقط برای دوره
    typeSelect.addEventListener('change', () => {

        const isCourse = typeSelect.value === 'course';

        endDateWrapper.classList.toggle('hidden', !isCourse);

        endDateInput.required = isCourse;

        if (!isCourse) {
            endDateInput.value = '';
        }
    });


    // تغییر placeholder بر اساس روش برگزاری
    methodSelect.addEventListener('change', () => {

        locationInput.placeholder =
            methodSelect.value === 'online'
                ? 'لینک جلسه یا پلتفرم برگزاری'
                : 'آدرس محل برگزاری';
    });


    // فعال‌سازی تقویم‌ها
    const dateFields = [
        '#event-date',
        '#course-end-date',
        '#registration-start-date',
        '#registration-end-date'
    ];

    dateFields.forEach(selector => {

        new AzarDatepicker({
            selector,
            calendar: 'jalali',
            mode: 'date',
            inputFormat: 'YYYY/MM/DD',
            outputFormat: 'YYYY/MM/DD',
            closeOnSelect: true,
            autoLoad: false
        });

    });


    new AzarDatepicker({
        selector: '#event-time',
        mode: 'time',
        inputFormat: 'HH:mm',
        outputFormat: 'HH:mm',
        autoLoad: false
    });


    // دریافت دسته‌بندی‌ها
    loadProgramCategories();


    // ارسال فرم
    form.addEventListener('submit', async (event) => {

        event.preventDefault();

        messageBox.classList.add('hidden');

        if (!form.reportValidity()) {
            return;
        }

        const token = localStorage.getItem('token');

        if (!token) {
            messageBox.textContent = 'برای ثبت برنامه ابتدا وارد حساب کاربری شوید.';
            messageBox.className =
                'font-pelak text-sm p-4 rounded-xl bg-red-50 text-red-600';

            return;
        }

        try {

            const startDate = jalaliToGregorian(
                document.querySelector('#event-date').value
            );

            const registrationStart = jalaliToGregorian(
                document.querySelector('#registration-start-date').value
            );

            const registrationEnd = jalaliToGregorian(
                document.querySelector('#registration-end-date').value
            );

            const endDateValue = endDateInput.value;

            const endDate = endDateValue
                ? jalaliToGregorian(endDateValue)
                : '';

            const startTime = normalizeDigits(
                document.querySelector('#event-time').value
            );

            const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

            if (!timePattern.test(startTime)) {
                throw new Error('ساعت واردشده معتبر نیست.');
            }

            if (registrationStart > registrationEnd) {
                throw new Error('تاریخ شروع ثبت‌نام نمی‌تواند بعد از پایان آن باشد.');
            }

            if (registrationEnd > startDate) {
                throw new Error('پایان ثبت‌نام باید قبل یا هم‌زمان با شروع برنامه باشد.');
            }

            if (typeSelect.value === 'course' && endDate < startDate) {
                throw new Error('تاریخ پایان دوره نمی‌تواند قبل از شروع آن باشد.');
            }

            const formData = new FormData(form);

            formData.set('start_date', startDate);
            formData.set('start_time', startTime);
            formData.set('registration_start', registrationStart);
            formData.set('registration_end', registrationEnd);

            // تاریخ پایان فقط برای دوره ارسال می‌شود
            if (typeSelect.value === 'course') {
                formData.set('end_date', endDate);
            } else {
                formData.delete('end_date');
            }

            // تصویر اختیاری
            const imageInput = document.querySelector('#program-image');

            if (!imageInput.files.length) {
                formData.delete('image');
            }

            // هزینه خالی به معنی رایگان
            const priceInput = document.querySelector('#program-price');

            if (!priceInput.value.trim()) {
                formData.set('price', '0');
            }

            submitButton.disabled = true;
            submitButton.textContent = 'در حال ثبت...';

            const response = await fetch(`${API_BASE}create/`, {
                method: 'POST',
                headers: {
                    'Authorization': `Token ${token}`
                },
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(getApiError(data));
            }

            messageBox.textContent =
                'برنامه با موفقیت ثبت شد و برای تأیید مدیر ارسال گردید.';

            messageBox.className =
                'font-pelak text-sm p-4 rounded-xl bg-green-50 text-green-700';

            form.reset();

            endDateWrapper.classList.add('hidden');
            endDateInput.required = false;

            locationInput.placeholder =
                'آدرس محل برگزاری یا لینک جلسه آنلاین';

        } catch (error) {

            console.error(error);

            messageBox.textContent = error.message;

            messageBox.className =
                'font-pelak text-sm p-4 rounded-xl bg-red-50 text-red-600';

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = 'ثبت برنامه';

        }

    });

}
