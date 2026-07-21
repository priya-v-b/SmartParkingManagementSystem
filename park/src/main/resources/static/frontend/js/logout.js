// ======================================
// Authentication Check
// ======================================

const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

// ======================================
// Welcome Message
// ======================================

const username = localStorage.getItem("username") || "Admin";

const welcomeText = document.getElementById("welcomeText");

if (welcomeText) {
    welcomeText.innerHTML = "Welcome, " + username + " 👋";
}

// ======================================
// Live Date & Time
// ======================================

function updateDateTime() {

    const now = new Date();

    const dateTime = document.getElementById("currentDateTime");

    if (dateTime) {

        dateTime.innerHTML =
            now.toLocaleDateString() +
            " | " +
            now.toLocaleTimeString();

    }
}

updateDateTime();
setInterval(updateDateTime, 1000);

// ======================================
// Logout
// ======================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        const logout = confirm("Are you sure you want to logout?");

        if (logout) {

            // Remove all stored data
            localStorage.removeItem("token");
            localStorage.removeItem("username");
            localStorage.removeItem("parkingPass");

            // Clear local storage
            localStorage.clear();

            alert("Logged Out Successfully!");

            // Redirect to Login Page
            window.location.href = "login.html";

        }

    });

}