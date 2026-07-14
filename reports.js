// =======================================
// reports.js
// Izven Enterprises Nigeria Limited
// =======================================

// Temporary Arrays
// Firebase will replace these later

let productReports = [];
let machineReports = [];

// Elements
const newReportBtn = document.getElementById("newReport");
const productReportsContainer = document.getElementById("productReports");
const machineReportsContainer = document.getElementById("machineReports");

// =======================================
// Add Daily Report
// =======================================

newReportBtn.addEventListener("click", createReport);

function createReport() {

    const type = prompt(
        "Enter Report Type:\n\n1. Product\n2. Machine"
    );

    if (!type) return;

    if (type.toLowerCase() === "product" || type === "1") {

        addProductReport();

    } else if (type.toLowerCase() === "machine" || type === "2") {

        addMachineReport();

    } else {

        alert("Invalid Report Type");

    }

}

// =======================================
// Product Report
// =======================================

function addProductReport() {

    const product = prompt("Product Name");

    if (!product) return;

    const openingStock = Number(prompt("Opening Stock"));

    const sold = Number(prompt("Quantity Sold"));

    const remaining = Number(prompt("Remaining Stock"));

    const revenue = Number(prompt("Revenue (₦)"));

    const remarks = prompt("Remarks") || "None";

    const report = {

        date: new Date().toLocaleDateString(),

        product,

        openingStock,

        sold,

        remaining,

        revenue,

        remarks

    };

    productReports.unshift(report);

    renderProductReports();

}

// =======================================
// Machine Report
// =======================================

function addMachineReport() {

    const machine = prompt("Machine Name");

    if (!machine) return;

    const condition = prompt(

        "Condition\n\nWorking\nMaintenance\nFaulty"

    );

    const remarks = prompt("Remarks") || "None";

    const report = {

        date: new Date().toLocaleDateString(),

        machine,

        condition,

        remarks

    };

    machineReports.unshift(report);

    renderMachineReports();

}

// =======================================
// Render Product Reports
// =======================================

function renderProductReports() {

    productReportsContainer.innerHTML = "";

    if (productReports.length === 0) {

        productReportsContainer.innerHTML =

        "<p>No Product Reports Yet.</p>";

        return;

    }

    productReports.forEach(report => {

        productReportsContainer.innerHTML += `

<div class="machine-card">

<h3>${report.product}</h3>

<p><strong>Date:</strong> ${report.date}</p>

<p><strong>Opening Stock:</strong> ${report.openingStock}</p>

<p><strong>Sold:</strong> ${report.sold}</p>

<p><strong>Remaining:</strong> ${report.remaining}</p>

<p><strong>Revenue:</strong> ₦${report.revenue.toLocaleString()}</p>

<p><strong>Remarks:</strong> ${report.remarks}</p>

</div>

`;

    });

}

// =======================================
// Render Machine Reports
// =======================================

function renderMachineReports() {

    machineReportsContainer.innerHTML = "";

    if (machineReports.length === 0) {

        machineReportsContainer.innerHTML =

        "<p>No Machine Reports Yet.</p>";

        return;

    }

    machineReports.forEach(report => {

        machineReportsContainer.innerHTML += `

<div class="machine-card">

<h3>${report.machine}</h3>

<p><strong>Date:</strong> ${report.date}</p>

<p><strong>Condition:</strong> ${report.condition}</p>

<p><strong>Remarks:</strong> ${report.remarks}</p>

</div>

`;

    });

}

// =======================================
// Dummy Reports
// =======================================

productReports.push({

    date: "20/07/2026",

    product: "Family Bread",

    openingStock: 120,

    sold: 90,

    remaining: 30,

    revenue: 135000,

    remarks: "Good Sales"

});

machineReports.push({

    date: "20/07/2026",

    machine: "Industrial Oven",

    condition: "Working",

    remarks: "No Fault"

});

// =======================================

renderProductReports();

renderMachineReports();

document.getElementById("todayReports").textContent =
productReports.length + machineReports.length;

console.log("Reports Loaded");