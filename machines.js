// =======================================
// machines.js
// Izven Enterprises Nigeria Limited
// =======================================

// Temporary Storage
// Firebase will replace this later

let machines = [];

// Elements

const machineCards = document.getElementById("machineCards");
const addMachineBtn = document.getElementById("addMachine");

// =======================================
// Add Machine
// =======================================

addMachineBtn.addEventListener("click", addMachine);

function addMachine() {

    const name = prompt("Machine Name");

    if (!name) return;

    const quantity = Number(prompt("Quantity Available"));

    if (isNaN(quantity)) return;

    const condition = prompt(

        "Condition\n\nWorking\nMaintenance\nFaulty"

    ) || "Working";

    const machine = {

        id: Date.now(),

        name,

        quantity,

        condition

    };

    machines.push(machine);

    renderMachines();

}

// =======================================
// Render Machines
// =======================================

function renderMachines() {

    machineCards.innerHTML = "";

    let totalMachines = 0;

    machines.forEach(machine => {

        totalMachines += machine.quantity;

        let badge = "";

        switch (machine.condition.toLowerCase()) {

            case "working":

                badge =
                "<span class='available'>Working</span>";

                break;

            case "maintenance":

                badge =
                "<span class='low'>Maintenance</span>";

                break;

            case "faulty":

                badge =
                "<span class='out'>Faulty</span>";

                break;

            default:

                badge =
                "<span class='available'>Working</span>";

        }

        machineCards.innerHTML += `

<div class="machine-card">

<h3>${machine.name}</h3>

<div class="qty">

${machine.quantity}

</div>

${badge}

<br><br>

<button
class="edit"
onclick="editMachine(${machine.id})">

<i class="fa-solid fa-pen"></i>

Edit

</button>

<button
class="delete"
onclick="deleteMachine(${machine.id})">

<i class="fa-solid fa-trash"></i>

Delete

</button>

</div>

`;

    });

    document.getElementById("machineCount").textContent =
        totalMachines;

    document.getElementById("totalMachines").textContent =
        totalMachines;

}

// =======================================
// Edit Machine
// =======================================

function editMachine(id) {

    const machine = machines.find(m => m.id === id);

    if (!machine) return;

    const newName =
        prompt("Machine Name", machine.name);

    if (!newName) return;

    const newQuantity =
        Number(prompt("Quantity", machine.quantity));

    const newCondition =
        prompt(
            "Condition",
            machine.condition
        );

    machine.name = newName;
    machine.quantity = newQuantity;
    machine.condition = newCondition;

    renderMachines();

}

// =======================================
// Delete Machine
// =======================================

function deleteMachine(id) {

    if (!confirm("Delete this machine?")) return;

    machines = machines.filter(machine => machine.id !== id);

    renderMachines();

}

// =======================================
// Dummy Data
// =======================================

machines = [

{

id:1,

name:"Industrial Oven",

quantity:4,

condition:"Working"

},

{

id:2,

name:"Dough Mixer",

quantity:3,

condition:"Working"

},

{

id:3,

name:"Bread Slicer",

quantity:2,

condition:"Maintenance"

},

{

id:4,

name:"Generator",

quantity:1,

condition:"Working"

},

{

id:5,

name:"Packaging Machine",

quantity:2,

condition:"Faulty"

}

];

// =======================================

renderMachines();

console.log("Machines Loaded Successfully");