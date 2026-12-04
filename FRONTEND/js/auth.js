
const API_URL = "http://localhost:8080";

function showMessage(elementId, message, isError = true) {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.textContent = message;
    element.style.color = isError ? "#dc2626" : "#15803d";
}

function saveUserSession(user) {
    localStorage.setItem("userId", user.userId);
    localStorage.setItem("fullName", user.fullName);
    localStorage.setItem("email", user.email);
    localStorage.setItem("preferredLanguage", user.preferredLanguage || "en");
    localStorage.setItem("siteLanguage", user.preferredLanguage || "en");
}

async function readResponse(response) {
    const text = await response.text();

    let data = {};
    try {
        data = text ? JSON.parse(text) : {};
    } catch {
        data = { message: text };
    }

    if (!response.ok) {
        throw new Error(data.message || data.error || `Request failed (${response.status})`);
    }

    return data;
}

// LOGIN
const loginForm = document.getElementById("loginFormElement");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const button = document.getElementById("loginButton");

        if (!email || !password) {
            showMessage("loginMessage", "Please enter your email and password.");
            return;
        }

        button.disabled = true;
        button.textContent = "Logging in...";

        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const user = await readResponse(response);
            saveUserSession(user);

            showMessage("loginMessage", user.message || "Login successful.", false);

            window.location.replace("dashboard.html");
        } catch (error) {
            showMessage("loginMessage", error.message || "Login failed.");
        } finally {
            button.disabled = false;
            button.textContent = "Login";
        }
    });
}

// REGISTRATION
const registerForm = document.getElementById("registerFormElement");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const fullName = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const languageElement = document.getElementById("registerLanguage");

        const preferredLanguage = languageElement
            ? languageElement.value
            : "en";

        const button = document.getElementById("registerButton");

        if (!fullName || !email || !password) {
            showMessage("registerMessage", "Please fill in all required fields.");
            return;
        }

        if (password.length < 8) {
            showMessage("registerMessage", "Password must contain at least 8 characters.");
            return;
        }

        button.disabled = true;
        button.textContent = "Creating account...";

        try {
            const response = await fetch(`${API_URL}/api/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName,
                    email,
                    password,
                    preferredLanguage
                })
            });

            const result = await readResponse(response);

            showMessage(
                "registerMessage",
                result.message || "Registration successful. Please log in.",
                false
            );

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1200);

        } catch (error) {
            showMessage("registerMessage", error.message || "Registration failed.");
        } finally {
            button.disabled = false;
            button.textContent = "Create Account";
        }
    });
}

// LANGUAGE SELECTION
const authLanguage = document.getElementById("authLanguage");

if (authLanguage) {
    const savedLanguage = localStorage.getItem("siteLanguage") || "en";
    authLanguage.value = savedLanguage;

    authLanguage.addEventListener("change", function () {
        localStorage.setItem("siteLanguage", this.value);
    });
}
