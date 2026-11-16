
const form = document.getElementById('admin-login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const submitButton = document.getElementById('admin-login-submit');
const message = document.getElementById('admin-login-message');

const API_URL = 'http://127.0.0.1:8000/api/accounts/login/';

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        showMessage('نام کاربری و رمز عبور را وارد کنید.');
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'در حال ورود...';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            showMessage('نام کاربری یا رمز عبور اشتباه است.');
            return;
        }

        // بررسی دسترسی مدیریتی
        const checkResponse = await fetch(
            'http://127.0.0.1:8000/api/accounts/admin/account-requests/',
            {
                headers: {
                    'Authorization': `Token ${data.token}`
                }
            }
        );

        if (checkResponse.status === 403) {
            showMessage('این حساب دسترسی مدیر ندارد.');
            return;
        }

        if (!checkResponse.ok) {
            showMessage('بررسی دسترسی مدیر با خطا مواجه شد.');
            return;
        }

        localStorage.setItem('adminToken', data.token);

        window.location.href = './admin.html';

    } catch (error) {
        console.error(error);
        showMessage('ارتباط با سرور برقرار نشد.');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'ورود به پنل مدیریت';
    }
});

function showMessage(text) {
    message.textContent = text;
    message.classList.remove('hidden');
}
