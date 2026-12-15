const API_BASE_URL = '/api/schedules';

const AUTH_BASE_URL = "/api/auth";

// ===== エラー表示 =====
function displayError(message) {
    document.getElementById("error-message").textContent = message || "";
}

// ===== ログイン状態表示 =====
function updateAuthStatus() {
    const username = localStorage.getItem("username");
    const status = document.getElementById("auth-status");

    if (username) {
        status.textContent = `ログイン中: ${username}`;
    } else {
        status.textContent = "未ログイン";
    }
}

// ===== ログイン =====
document.getElementById("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    try {
        const response = await fetch(`${AUTH_BASE_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        if (!response.ok) {
            throw new Error("ユーザー名またはパスワードが違います");
        }

        const data = await response.json();

        localStorage.setItem("token", data.token);
        localStorage.setItem("username", username);

        // alert("ログイン成功");

        window.location.href = "/schedule.html";

    } catch (error) {
        displayError(error.message);
    }
});

// ===== ユーザー登録 =====
document.getElementById("register-form").addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;

    try {
        const response = await fetch(`${AUTH_BASE_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        if (!response.ok) {
            throw new Error("ユーザー登録に失敗しました");
        }

        const data = await response.json();

        localStorage.setItem("token", data.token);
        localStorage.setItem("username", username);

        alert("ユーザー登録完了");

        window.location.href = "/schedule.html";

    } catch (error) {
        displayError(error.message);
    }
});

// ===== ログアウト =====
const logoutButton = document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        updateAuthStatus();

        alert("ログアウトしました");
    });
}

// ===== 初期表示 =====
window.addEventListener("load", () => {
    updateAuthStatus();
});