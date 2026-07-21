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
        now.toLocaleDateString() + " | " +
        now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

// ===============================
// Load Booking History
// ===============================

async function loadBookings() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/parking/bookings",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load booking history");
        }

        const bookings = await response.json();

        const table =
            document.getElementById("historyTable");

        table.innerHTML = "";

        if (bookings.length === 0) {

            table.innerHTML =
                `<tr>
                    <td colspan="6" class="text-center">
                        No Bookings Found
                    </td>
                </tr>`;

            return;
        }

        bookings.forEach(booking => {

            let badge = "bg-secondary";

            if (booking.status === "BOOKED")
                badge = "bg-success";

            else if (booking.status === "CHECKED_IN")
                badge = "bg-primary";

            else if (booking.status === "CHECKED_OUT")
                badge = "bg-dark";

            else if (booking.status === "WAITING_QUEUE")
                badge = "bg-warning text-dark";

            table.innerHTML += `
                <tr>
                    <td>${booking.bookingId ?? booking.id}</td>
                    <td>${booking.customerName}</td>
                    <td>${booking.vehicleNumber}</td>
                    <td>${booking.slotNumber}</td>
                    <td>
                        <span class="badge ${badge}">
                            ${booking.status}
                        </span>
                    </td>
                    <td>${booking.bookingTime ?? "-"}</td>
                </tr>
            `;
        });

    }

    catch (error) {

        console.error(error);

        alert("Unable to load booking history.");

    }

}

loadBookings();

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