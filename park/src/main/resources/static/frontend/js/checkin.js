// ===============================
// Authentication Check
// ===============================

const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

// ===============================
// Welcome Message
// ===============================

const username = localStorage.getItem("username") || "Admin";

const welcomeText = document.getElementById("welcomeText");

if (welcomeText) {
    welcomeText.innerHTML = "Welcome, " + username + " 👋";
}

// ===============================
// Live Date & Time
// ===============================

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

// ===============================
// QR Scanner
// ===============================

let html5QrCode;

function startScanner() {

    document.getElementById("reader").style.display = "block";

    html5QrCode = new Html5Qrcode("reader");

    html5QrCode.start(

        { facingMode: "environment" },

        {
            fps: 10,
            qrbox: 250
        },

        function(decodedText) {

            document.getElementById("qrCode").value = decodedText;

            html5QrCode.stop().then(() => {

                document.getElementById("reader").style.display = "none";

                checkIn();

            });

        },

        function(errorMessage) {
            // Ignore scan errors
        }

    ).catch(err => {

        alert("Unable to start camera.\n\n" + err);

    });

}

// ===============================
// Check In
// ===============================

async function checkIn() {

    const qrCode = document.getElementById("qrCode").value.trim();

    if (qrCode === "") {

        alert("Please enter QR Code.");

        return;

    }

    try {

        const response = await fetch(

            "http://localhost:8080/api/parking/checkin",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Authorization": "Bearer " + token

                },

                body: JSON.stringify({

                    qrCode: qrCode

                })

            }

        );

        const message = await response.text();

        const result = document.getElementById("result");

        result.style.display = "block";

        if (response.ok) {

            result.className = "alert alert-success mt-3";

            document.getElementById("qrCode").value = "";

        }

        else {

            result.className = "alert alert-danger mt-3";

        }

        result.innerHTML = message;

    }

    catch (error) {

        console.error(error);

        alert("Server Error!");

    }

}

// ===============================
// Logout
// ===============================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("token");
        localStorage.removeItem("username");

        alert("Logged Out Successfully");

        window.location.href = "login.html";

    });

}