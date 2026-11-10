const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const authForm = document.getElementById('auth-form');
const authSubmit = document.getElementById('auth-submit');
const userName = document.getElementById('username');
const password = document.getElementById('password');

let authMode = 'login';

const API_BASE_URL = 'http://127.0.0.1:8000/api/accounts/';

// رفتار تب‌ها
signupTab.addEventListener('click', function () {
    signupTab.classList.add('bg-blue1', 'text-white');
    loginTab.classList.remove('bg-blue1', 'text-white');

    authMode = 'signup';

    userName.value = '';
    password.value = '';
});

loginTab.addEventListener('click', function () {
    loginTab.classList.add('bg-blue1', 'text-white');
    signupTab.classList.remove('bg-blue1', 'text-white');

    authMode = 'login';

    userName.value = '';
    password.value = '';
});

// ارسال فرم
authForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const username = userName.value.trim();
    const userPassword = password.value;

    if (username === '') {
        alert('لطفا نام کاربری را وارد کنید');
        return;
    }

    const usernamePattern = /^[A-Za-z]+$/;

    if (!usernamePattern.test(username)) {
        alert('نام کاربری باید شامل حروف انگلیسی باشد');
        return;
    }

    if (username.length < 3) {
        alert('نام کاربری باید حداقل 3 کاراکتر داشته باشد');
        return;
    }

    if (userPassword.trim() === '') {
        alert('لطفا رمز عبور خود را وارد کنید');
        return;
    }

    if (userPassword.length < 5) {
        alert('رمز عبور باید حداقل 5 کاراکتر داشته باشد');
        return;
    }

    const endpoint = authMode === 'login' ? 'login/' : 'register/';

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

        const data = await response.json();

        if (!response.ok) {
            if (response.status === 400) {
                alert('این نام کاربری قبلاً ثبت شده یا اطلاعات واردشده معتبر نیست.');
            } else if (response.status === 401) {
                alert('نام کاربری یا رمز عبور اشتباه است.');
            } else {
                alert('خطایی در ارتباط با سرور رخ داده است.');
            }
            return;
        }

        if (authMode === 'login') {
            localStorage.setItem('token', data.token);
        } else {
            alert('ثبت‌نام با موفقیت انجام شد. اکنون وارد حساب شوید.');
            loginTab.click();
            return;
        }

        localStorage.setItem('isLoggedIn', 'true');

        window.location.href = './dashboard.html';

    } catch (error) {
        console.error(error);
        alert('ارتباط با سرور برقرار نشد.');
    } finally {
        authSubmit.disabled = false;
    }
});