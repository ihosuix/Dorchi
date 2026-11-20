
const API_BASE = 'http://127.0.0.1:8000/api/programs/';

export function createEventSection() {
    const inputClass = 'w-full h-14 px-5 bg-white border border-slate-300 rounded-xl font-pelak font-medium text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-slate-400 focus:border-blue1 focus:ring-4 focus:ring-blue1/10';
    const labelClass = 'block mb-2.5 font-pelak font-semibold text-[13px] text-slate-700';

    return `
    <section class="flex flex-col gap-6 font-pelak" dir="rtl">
        <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
                <span class="w-1.5 h-6 rounded-full bg-blue1"></span>
                <h2 class="font-pelak font-bold text-xl text-slate-900">ایجاد دوره یا رویداد</h2>
            </div>
            <p class="font-pelak font-medium text-[13px] leading-7 text-slate-500">اطلاعات برنامه جدید را تکمیل کنید تا برای بررسی و تأیید مدیر ارسال شود.</p>
        </div>

        <form id="create-program-form" enctype="multipart/form-data"
            class="flex flex-col bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

            <div class="px-6 md:px-8 py-6 border-b border-slate-200 bg-slate-50/80">
                <h3 class="font-pelak font-bold text-[15px] text-slate-900">اطلاعات اصلی برنامه</h3>
                <p class="mt-1.5 font-pelak text-xs text-slate-500">عنوان، نوع، دسته‌بندی و توضیحات برنامه را مشخص کنید.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
                <div class="md:col-span-2">
                    <label for="program-title" class="${labelClass}">عنوان برنامه <span class="text-red-500">*</span></label>
                    <input type="text" name="title" id="program-title" placeholder="عنوان دوره یا رویداد" required maxlength="200" class="${inputClass}">
                </div>
                <div>
                    <label for="program-type" class="${labelClass}">نوع برنامه <span class="text-red-500">*</span></label>
                    <select name="type" id="program-type" required class="${inputClass} cursor-pointer">
                        <option value="">انتخاب نوع برنامه</option>
                        <option value="event">رویداد</option>
                        <option value="course">دوره</option>
                    </select>
                </div>
                <div>
                    <label for="program-category" class="${labelClass}">دسته‌بندی <span class="text-red-500">*</span></label>
                    <select name="category" id="program-category" required class="${inputClass} cursor-pointer">
                        <option value="">در حال دریافت دسته‌بندی‌ها...</option>
                    </select>
                </div>
                <div class="md:col-span-2">
                    <label for="program-description" class="${labelClass}">توضیحات برنامه <span class="text-red-500">*</span></label>
                    <textarea name="description" id="program-description" placeholder="درباره برنامه، محتوای آن و شرایط شرکت توضیح دهید..." required class="${inputClass} h-36 py-4 resize-none leading-7"></textarea>
                </div>
            </div>

            <div class="px-6 md:px-8 py-6 border-y border-slate-200 bg-slate-50/80">
                <h3 class="font-pelak font-bold text-[15px] text-slate-900">زمان و مکان برگزاری</h3>
                <p class="mt-1.5 font-pelak text-xs text-slate-500">تاریخ، ساعت و شیوه برگزاری برنامه را مشخص کنید.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
                <div>
                    <label for="event-date" class="${labelClass}">تاریخ شروع برگزاری <span class="text-red-500">*</span></label>
                    <input type="text" name="start_date" id="event-date" placeholder="انتخاب تاریخ شروع" autocomplete="off" required class="${inputClass}">
                </div>
                <div>
                    <label for="event-time" class="${labelClass}">ساعت شروع <span class="text-red-500">*</span></label>
                    <input type="text" name="start_time" id="event-time" placeholder="انتخاب ساعت شروع" autocomplete="off" required class="${inputClass}">
                </div>
                <div>
                    <label for="program-method" class="${labelClass}">روش برگزاری <span class="text-red-500">*</span></label>
                    <select name="method" id="program-method" required class="${inputClass} cursor-pointer">
                        <option value="">انتخاب روش برگزاری</option>
                        <option value="in_person">حضوری</option>
                        <option value="online">آنلاین</option>
                    </select>
                </div>
                <div id="course-end-date-wrapper" class="hidden">
                    <label for="course-end-date" class="${labelClass}">تاریخ پایان دوره <span class="text-red-500">*</span></label>
                    <input type="text" name="end_date" id="course-end-date" placeholder="انتخاب تاریخ پایان دوره" autocomplete="off" class="${inputClass}">
                </div>
                <div>
                    <label for="program-location" class="${labelClass}">محل یا لینک برگزاری <span class="text-red-500">*</span></label>
                    <input type="text" name="location" id="program-location" placeholder="آدرس محل برگزاری یا لینک جلسه آنلاین" required class="${inputClass}">
                </div>
                <div class="md:col-span-2">
                    <label for="program-contact" class="${labelClass}">راه ارتباطی برگزارکننده <span class="font-normal text-slate-400">(اختیاری)</span></label>
                    <input type="text" name="contact" id="program-contact" placeholder="آدرس شبکه‌های اجتماعی برگزارکننده جهت هماهنگی" class="${inputClass}">
                </div>
            </div>

            <div class="px-6 md:px-8 py-6 border-y border-slate-200 bg-slate-50/80">
                <h3 class="font-pelak font-bold text-[15px] text-slate-900">اطلاعات ثبت‌نام و رزرو</h3>
                <p class="mt-1.5 font-pelak text-xs text-slate-500">ظرفیت، هزینه و بازه زمانی ثبت‌نام را تعیین کنید.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
                <div>
                    <label for="program-capacity" class="${labelClass}">ظرفیت شرکت‌کنندگان <span class="text-red-500">*</span></label>
                    <input type="number" name="capacity" id="program-capacity" placeholder="تعداد ظرفیت" min="1" required class="${inputClass}">
                </div>
                <div>
                    <label for="program-price" class="${labelClass}">هزینه ثبت‌نام (تومان) <span class="text-red-500">*</span></label>
                    <input type="number" name="price" id="program-price" placeholder="برای برنامه رایگان، صفر وارد کنید" min="0" value="0" required class="${inputClass}">
                </div>
                <div>
                    <label for="registration-start-date" class="${labelClass}">تاریخ شروع ثبت‌نام <span class="text-red-500">*</span></label>
                    <input type="text" name="registration_start" id="registration-start-date" placeholder="انتخاب تاریخ شروع ثبت‌نام" autocomplete="off" required class="${inputClass}">
                </div>
                <div>
                    <label for="registration-end-date" class="${labelClass}">تاریخ پایان ثبت‌نام <span class="text-red-500">*</span></label>
                    <input type="text" name="registration_end" id="registration-end-date" placeholder="انتخاب تاریخ پایان ثبت‌نام" autocomplete="off" required class="${inputClass}">
                </div>
            </div>

            <div class="px-6 md:px-8 py-6 border-y border-slate-200 bg-slate-50/80">
                <h3 class="font-pelak font-bold text-[15px] text-slate-900">تصویر برنامه</h3>
                <p class="mt-1.5 font-pelak text-xs text-slate-500">در صورت تمایل، یک تصویر کاور برای نمایش برنامه انتخاب کنید.</p>
            </div>
            <div class="p-6 md:p-8">
                <label for="program-image" class="${labelClass}">تصویر کاور <span class="font-normal text-slate-400">(اختیاری)</span></label>
                <div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-5">
                    <input type="file" name="image" id="program-image" accept="image/*"
                        class="block w-full font-pelak text-xs text-slate-600 file:ml-4 file:rounded-lg file:border-0 file:bg-blue1/10 file:px-5 file:py-3 file:font-pelak file:font-semibold file:text-blue1 hover:file:bg-blue1/15">
                    <p class="font-pelak text-xs text-slate-500 mt-3">بارگذاری تصویر کاور اختیاری است.</p>
                </div>
            </div>

            <div id="program-form-message" class="hidden font-pelak text-sm p-4 rounded-xl mx-6 md:mx-8" role="alert"></div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 md:px-8 py-5 bg-slate-50/70 border-t border-slate-200">
                <p class="font-pelak font-medium text-xs text-slate-500 leading-6">
                    <span class="text-red-500">*</span> تکمیل فیلدهای ستاره‌دار الزامی است.
                </p>
                <button type="submit" id="program-submit-button"
                    class="w-full sm:w-auto min-w-48 h-13 px-8 bg-blue1 text-white font-pelak font-bold text-sm rounded-xl shadow-[0_5px_15px_rgba(43,86,221,0.18)] hover:bg-blue-700 hover:shadow-[0_8px_20px_rgba(43,86,221,0.22)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200">
                    ثبت برنامه
                </button>
            </div>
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
