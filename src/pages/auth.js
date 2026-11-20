
const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const authForm = document.getElementById('auth-form');
const authSubmit = document.getElementById('auth-submit');
const userName = document.getElementById('username');
const password = document.getElementById('password');

let authMode = 'login';

const API_BASE_URL = 'http://127.0.0.1:8000/api/accounts/';

// تغییر تب ورود و ثبت‌نام
function changeAuthMode(mode) {
    authMode = mode;

    const isLogin = mode === 'login';

    loginTab.classList.toggle('bg-blue1', isLogin);
    loginTab.classList.toggle('text-white', isLogin);

    signupTab.classList.toggle('bg-blue1', !isLogin);
    signupTab.classList.toggle('text-white', !isLogin);

    userName.value = '';
    password.value = '';
}

signupTab.addEventListener('click', function () {
    changeAuthMode('signup');
});

loginTab.addEventListener('click', function () {
    changeAuthMode('login');
});

// تبدیل خطاهای دریافتی از Django به متن
function getErrorText(value) {
    if (typeof value === 'string') {
        return value;
    }

    if (Array.isArray(value)) {
        return value.map(getErrorText).join(' ');
    }

    if (value && typeof value === 'object') {
        return Object.values(value).map(getErrorText).join(' ');
    }

    return '';
}

// تشخیص پیام خطای مناسب
function getAuthError(data, status, mode) {
    const errorText = getErrorText(data).toLowerCase();

    if (mode === 'login') {

        if (
            errorText.includes('inactive') ||
            errorText.includes('disabled') ||
            errorText.includes('غیرفعال')
        ) {
            return 'حساب کاربری شما غیرفعال شده است.';
        }

        if (
            status === 400 ||
            status === 401 ||
            errorText.includes('invalid') ||
            errorText.includes('incorrect') ||
            errorText.includes('unable to log in') ||
            errorText.includes('credentials') ||
            errorText.includes('اشتباه')
        ) {
            return 'نام کاربری یا رمز عبور اشتباه است.';
        }

        if (status === 429) {
            return 'تعداد تلاش‌های ورود بیش از حد مجاز است. کمی بعد دوباره امتحان کنید.';
        }

        return 'ورود انجام نشد. لطفاً دوباره تلاش کنید.';
    }

    // خطاهای ثبت‌نام

    const usernameError = getErrorText(data?.username).toLowerCase();
    const passwordError = getErrorText(data?.password).toLowerCase();

    if (
        usernameError.includes('already exists') ||
        usernameError.includes('already taken') ||
        usernameError.includes('unique') ||
        usernameError.includes('exists') ||
        usernameError.includes('تکراری') ||
        usernameError.includes('قبلاً')
    ) {
        return 'این نام کاربری قبلاً ثبت شده است. نام دیگری انتخاب کنید.';
    }

    if (usernameError) {
        return 'نام کاربری واردشده معتبر نیست.';
    }

    if (passwordError) {
        if (
            passwordError.includes('short') ||
            passwordError.includes('minimum') ||
            passwordError.includes('at least') ||
            passwordError.includes('کوتاه')
        ) {
            return 'رمز عبور کوتاه‌تر از حد مجاز است.';
        }

        if (
            passwordError.includes('common') ||
            passwordError.includes('similar') ||
            passwordError.includes('numeric')
        ) {
            return 'رمز عبور انتخاب‌شده ضعیف است. رمز قوی‌تری انتخاب کنید.';
        }

        return 'رمز عبور شرایط لازم برای ثبت‌نام را ندارد.';
    }

    if (status === 429) {
        return 'تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره امتحان کنید.';
    }

    if (status === 400) {
        return 'اطلاعات ثبت‌نام معتبر نیست. لطفاً آن‌ها را بررسی کنید.';
    }

    return 'ثبت‌نام انجام نشد. لطفاً دوباره تلاش کنید.';
}

// اعتبارسنجی فرم
function validateAuth(username, userPassword, mode) {

    if (!username) {
        return 'لطفاً نام کاربری را وارد کنید.';
    }

    if (!userPassword.trim()) {
        return 'لطفاً رمز عبور را وارد کنید.';
    }

    // محدودیت‌های ساخت حساب فقط برای ثبت‌نام
    if (mode === 'signup') {

        const usernamePattern = /^[A-Za-z]+$/;

        if (!usernamePattern.test(username)) {
            return 'نام کاربری باید فقط شامل حروف انگلیسی باشد.';
        }

        if (username.length < 3) {
            return 'نام کاربری باید حداقل ۳ کاراکتر داشته باشد.';
        }

        if (userPassword.length < 5) {
            return 'رمز عبور باید حداقل ۵ کاراکتر داشته باشد.';
        }
    }

    return null;
}

// ارسال فرم
authForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const username = userName.value.trim();
    const userPassword = password.value;

    const currentMode = authMode;

    // بررسی اطلاعات قبل از ارسال
    const validationError = validateAuth(
        username,
        userPassword,
        currentMode
    );

    if (validationError) {
        alert(validationError);
        return;
    }

    const endpoint = currentMode === 'login'
        ? 'login/'
        : 'register/';

    try {
        authSubmit.disabled = true;

        const response = await fetch(API_BASE_URL + endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: userPassword
            })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            const errorMessage = getAuthError(
                data,
                response.status,
                currentMode
            );

            alert(errorMessage);
            return;
        }

        // ورود موفق
        if (currentMode === 'login') {

            if (!data.token) {
                alert('ورود تأیید شد، اما اطلاعات نشست دریافت نشد.');
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('isLoggedIn', 'true');

            window.location.href = './dashboard.html';
            return;
        }

        // ثبت‌نام موفق
        alert('ثبت‌نام با موفقیت انجام شد. اکنون وارد حساب شوید.');

        changeAuthMode('login');

    } catch (error) {
        console.error('Authentication error:', error);

        alert('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');

    } finally {
        authSubmit.disabled = false;
    }
});
