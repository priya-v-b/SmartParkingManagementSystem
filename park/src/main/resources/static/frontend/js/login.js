// Backend Login API
const API_URL = "http://localhost:8080/api/auth/login";

// HTML Elements
const loginForm = document.getElementById("loginForm");
const loginButton = document.querySelector(".login-btn");
const loginText = document.getElementById("loginText");
const spinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");

// Password Toggle
const passwordField = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    if (passwordField.type === "password") {

        passwordField.type = "text";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        passwordField.type = "password";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    }

});

// Login Form
loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    errorMessage.classList.add("d-none");

    loginButton.disabled = true;

    spinner.classList.remove("d-none");

    loginText.innerHTML = "Signing In...";

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(API_URL, {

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

            throw new Error("Invalid Username or Password");
        }

        const data = await response.json();

        // Save JWT Token
        localStorage.setItem("token", data.token);

        // Save Username
        localStorage.setItem("username", username);

        // Redirect
        window.location.href = "dashboard.html";

    }

    catch (error) {

        errorMessage.innerHTML = error.message;

        errorMessage.classList.remove("d-none");

    }

    finally {

        spinner.classList.add("d-none");

        loginText.innerHTML = "Login";

        loginButton.disabled = false;
    }

});