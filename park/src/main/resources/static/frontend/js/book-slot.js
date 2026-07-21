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

document.getElementById("welcomeText").innerHTML =
    "Welcome, " + username + " 👋";

// ===============================
// Live Date & Time
// ===============================

function updateDateTime() {

    const now = new Date();

    document.getElementById("currentDateTime").innerHTML =
        now.toLocaleDateString() +
        " | " +
        now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

// ===============================
// Book Slot
// ===============================

document.getElementById("bookingForm")
.addEventListener("submit", async function (e) {

    e.preventDefault();

    const request = {

        customerName:
            document.getElementById("customerName").value,

        vehicleNumber:
            document.getElementById("vehicleNumber").value,

        parkingHours:
            parseInt(document.getElementById("parkingHours").value)

    };

    try {

        const response = await fetch(
            "http://localhost:8080/api/parking/book",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },

                body: JSON.stringify(request)
            }
        );

        if (!response.ok) {

            throw new Error("Booking Failed");

        }

        const booking = await response.json();
localStorage.setItem("parkingPass", JSON.stringify(booking));
window.location.href = "parking-pass.html";
        // ===============================
        // Display Booking Details
        // ===============================

        document.getElementById("displayCustomer").innerText =
            booking.customerName;

        document.getElementById("displayVehicle").innerText =
            booking.vehicleNumber;

        document.getElementById("displaySlot").innerText =
            booking.slotNumber;

        const status =
            document.getElementById("displayStatus");

        status.innerText = booking.status;

        status.className = "badge";

        if (booking.status === "BOOKED") {

            status.classList.add("bg-success");

        } else if (booking.status === "WAITING_QUEUE") {

            status.classList.add("bg-warning", "text-dark");

        } else {

            status.classList.add("bg-secondary");

        }

        // ===============================
        // QR Code
        // ===============================

        const qrImage =
            document.getElementById("qrImage");

        const download =
            document.getElementById("downloadQR");

        if (booking.qrImagePath) {

           const imageUrl =
    "http://localhost:8080" + booking.qrImagePath;
    console.log(imageUrl);

            qrImage.src = imageUrl;
            qrImage.style.display = "block";

            download.href = imageUrl;
            download.style.display = "inline-block";

        } else {

            qrImage.style.display = "none";
            download.style.display = "none";

        }

        alert("Parking Slot Booked Successfully!");

        document.getElementById("bookingForm").reset();

    }

    catch (error) {

        console.error(error);

        alert("Booking Failed!\n\n" + error.message);

    }

});

// ===============================
// Logout
// ===============================

document.getElementById("logoutBtn")
.addEventListener("click", function () {

    localStorage.removeItem("token");
    localStorage.removeItem("username");

    alert("Logged Out Successfully");

    window.location.href = "login.html";

});