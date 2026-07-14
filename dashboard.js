// ===============================
// dashboard.js
// Izven Enterprises Nigeria Limited
// ===============================

// Navigation Buttons
const menuItems = document.querySelectorAll(".sidebar li[data-page]");
const pages = document.querySelectorAll(".page");

// Switch Between Pages
menuItems.forEach(item => {

    item.addEventListener("click", () => {

        // Remove Active Menu
        menuItems.forEach(btn => btn.classList.remove("active"));

        // Hide All Pages
        pages.forEach(page => page.classList.remove("active-page"));

        // Activate Selected Menu
        item.classList.add("active");

        // Show Selected Page
        const page = document.getElementById(item.dataset.page);

        if (page) {
            page.classList.add("active-page");
        }

    });

});

// ===============================
// Current Date
// ===============================

const currentDate = document.getElementById("currentDate");

function updateDate() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    currentDate.textContent = now.toLocaleDateString("en-NG", options);

}

updateDate();

// ===============================
// Dashboard Cards
// (Temporary Dummy Data)
// ===============================

const dashboardData = {

    products: 18,

    machines: 12,

    lowStock: 4,

    reports: 1

};

document.getElementById("totalProducts").textContent =
dashboardData.products;

document.getElementById("totalMachines").textContent =
dashboardData.machines;

document.getElementById("lowStock").textContent =
dashboardData.lowStock;

document.getElementById("todayReports").textContent =
dashboardData.reports;

// ===============================
// Logout
// ===============================

const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", () => {

    const confirmLogout = confirm("Logout from Admin Panel?");

    if (confirmLogout) {

        // Firebase logout will be added later

        window.location.href = "index.html";

    }

});

// ===============================
// Welcome Email
// ===============================

// Temporary
// Firebase will replace this later

document.getElementById("adminEmail").textContent =
"admin@izven.com";

// ===============================
// Dashboard Ready
// ===============================

console.log("Dashboard Loaded Successfully");