const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const authForm = document.getElementById('auth-form');
const authSubmit = document.getElementById('auth-submit');
const userName = document.getElementById('username');
const password = document.getElementById('password');


let authMode = 'login';

//رفتار تب ها
signupTab.addEventListener('click', function () {
    signupTab.classList.add('bg-blue1', 'text-white');
    loginTab.classList.remove('bg-blue1', 'text-white');
    authMode = 'signup'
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

//ارسال فرم و تکفکیک ثبت نام و ورود
authForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (userName.value.trim() === '') {
        alert('لطفا نام کاربری را وارد کنید');
        return;
        }
        const usernamePattern = /^[A-Za-z]+$/;
        if (!usernamePattern.test(userName.value.trim())) {
            alert('نام کاربری باید شامل حروف انگلیسی باشد');
            return;
        }
        if (userName.value.trim().length < 3) {
            alert('نام کاربری باید حداقل 3 کاراکتر داشته باشد');
            return;
        }
    if (password.value.trim() === '') {
        alert('لطفا رمز عبور خود را وارد کنید')
        return;
    }
    if (password.value.length < 5) {
        alert('رمز عبور باید حداقل 5 کاراکتر داشته باشد')
        return;
    }

    //userName.value = '';
    //password.value = '';

    if (authMode === 'login') {
        //ذخیره موقت اطلاعات با لوکال استوریج
        localStorage.setItem('isLoggedIn', 'true');

        window.location.href = './dashboard.html';
        console.log(' کاربر قصد ورود دارد');
    } else if (authMode === 'signup') {
         //ذخیره موقت اطلاعات با لوکال استوریج
        localStorage.setItem('isLoggedIn', 'true');

        window.location.href = './dashboard.html';
        console.log('کاربر قصد ثبت نام دارد');
        
    }
});