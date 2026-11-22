function getAccounts() {
    return JSON.parse(localStorage.getItem("carvaultAccounts")) || [];
}

function saveCurrentUser(account) {
    localStorage.setItem("carvaultUser", JSON.stringify({
        name: account.name,
        email: account.email
    }));
}

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("register-email").value.trim().toLowerCase();
        const password = document.getElementById("register-password").value;
        const confirmation = document.getElementById("confirm-password").value;
        const message = document.getElementById("register-message");

        if (password !== confirmation) {
            message.textContent = "Паролі не збігаються.";
            return;
        }

        const accounts = getAccounts();
        if (accounts.some(function (account) { return account.email === email; })) {
            message.textContent = "Акаунт із такою адресою вже існує.";
            return;
        }

        const account = { name, email, password };
        accounts.push(account);
        localStorage.setItem("carvaultAccounts", JSON.stringify(accounts));
        localStorage.setItem("carvaultLoggedIn", "true");
        saveCurrentUser(account);
        window.location.href = "index.html";
    });
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const remember = document.getElementById("remember").checked;
        const message = document.getElementById("login-message");
        const account = getAccounts().find(function (item) {
            return item.email === email && item.password === password;
        });

        if (!account) {
            message.textContent = "Не вдалося знайти акаунт із такою поштою та паролем.";
            return;
        }

        const storage = remember ? localStorage : sessionStorage;
        storage.setItem("carvaultLoggedIn", "true");
        saveCurrentUser(account);
        window.location.href = "index.html";
    });
}
