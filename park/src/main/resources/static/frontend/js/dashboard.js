// ===============================
// Smart Parking Dashboard JS
// ===============================

// Check Login
const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

// Welcome Message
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
// Load Dashboard Statistics
// ===============================

async function loadDashboard() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/parking/dashboard",
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            throw new Error("Dashboard API Error");
        }

        const data = await response.json();

        document.getElementById("totalSlots").innerText =
            data.totalSlots;

        document.getElementById("availableSlots").innerText =
            data.availableSlots;

        document.getElementById("occupiedSlots").innerText =
            data.occupiedSlots;

        document.getElementById("waitingQueue").innerText =
            data.waitingVehicles;

        // Progress Bar
        let percentage = 0;

        if (data.totalSlots > 0) {
            percentage =
                Math.round(
                    (data.occupiedSlots / data.totalSlots) * 100
                );
        }

        const progress =
            document.getElementById("occupancyBar");

        progress.style.width = percentage + "%";
        progress.innerHTML = percentage + "%";

    } catch (error) {

        console.error(error);

        alert("Unable to load dashboard.");

    }

}

// ===============================
// Load Booking History
// ===============================

async function loadBookings() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/parking/bookings",
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            throw new Error("Booking API Error");
        }

        const bookings = await response.json();

        const table =
            document.getElementById("bookingTable");

        table.innerHTML = "";

        if (bookings.length === 0) {

            table.innerHTML =

                `<tr>
                    <td colspan="4" style="text-align:center;">
                        No Bookings Available
                    </td>
                </tr>`;

            return;
        }

        bookings.forEach(booking => {

            table.innerHTML +=

                `<tr>

                    <td>${booking.vehicleNumber}</td>

                    <td>${booking.slotNumber}</td>

                    <td>${booking.status}</td>

                    <td>${booking.bookingTime ?
                        booking.bookingTime.replace("T"," ") : "-"}</td>

                </tr>`;

        });

    } catch (error) {

        console.error(error);

    }

}

// ===============================
// Logout
// ===============================

document
.getElementById("logoutBtn")
.addEventListener("click", function () {

    localStorage.removeItem("token");
    localStorage.removeItem("username");

    alert("Logged Out Successfully");

    window.location.href = "login.html";

});

// ===============================
// Initial Load
// ===============================

loadDashboard();
loadBookings();
// Sidebar active menu

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".sidebar a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.parentElement.classList.add("active");

    }

});