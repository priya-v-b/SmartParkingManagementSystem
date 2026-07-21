// ===============================
// Authentication
// ===============================

const token = localStorage.getItem("token");

if (!token) {

    alert("Please Login");

    window.location.href = "login.html";
}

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

                checkOut();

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
// Check Out
// ===============================

async function checkOut() {

    const qrCode =
        document.getElementById("qrCode").value.trim();

    if (qrCode === "") {

        alert("Enter QR Code");

        return;
    }

    try {

        const response =
            await fetch(
                "http://localhost:8080/api/parking/checkout",
                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json",

                        "Authorization":
                            "Bearer " + token

                    },

                    body: JSON.stringify({

                        qrCode: qrCode

                    })

                });

        const message =
            await response.text();

        const result =
            document.getElementById("result");

        result.style.display = "block";

        if (response.ok) {

            result.className =
                "alert alert-success mt-4";

            document.getElementById("qrCode").value = "";

        }

        else {

            result.className =
                "alert alert-danger mt-4";

        }

        result.innerHTML = message;

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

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