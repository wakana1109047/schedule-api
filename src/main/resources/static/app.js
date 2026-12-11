const API_URL = "http://localhost:8080/api/auth";

// 新規登録
async function register() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            alert("登録失敗\n" + errorText);
            return;
        }

        const data = await response.json();

        document.getElementById("token").value = data.token;

        localStorage.setItem("token", data.token);

        alert("登録成功");

    } catch (error) {

        console.error(error);
        alert("登録エラー");

    }
}

// ログイン
async function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            alert("ログイン失敗\n" + errorText);
            return;
        }

        const data = await response.json();

        document.getElementById("token").value = data.token;

        localStorage.setItem("token", data.token);

        alert("ログイン成功");

    } catch (error) {

        console.error(error);
        alert("ログインエラー");

    }
}

// 保存済みトークン表示
window.onload = () => {

    const token = localStorage.getItem("token");

    if (token) {
        document.getElementById("token").value = token;
    }

};

// ログアウト
function logout() {

    localStorage.removeItem("token");

    document.getElementById("token").value = "";

    alert("ログアウトしました");

}