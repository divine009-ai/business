// ===========================================
// inventory.js
// Izven Enterprises Nigeria Limited
// ===========================================

// Temporary Product Storage
// Firebase will replace this later

let products = [];

// Elements
const inventoryTable = document.getElementById("inventoryTable");
const addProductBtn = document.getElementById("addProduct");

// =============================
// Add Product
// =============================

addProductBtn.addEventListener("click", addProduct);

function addProduct() {

    const name = prompt("Product Name");

    if (!name) return;

    const price = Number(prompt("Price"));

    if (isNaN(price)) return;

    const quantity = Number(prompt("Quantity"));

    if (isNaN(quantity)) return;

    const image =
        prompt("Image URL (Leave empty for default)") ||
        "images/no-image.png";

    const product = {

        id: Date.now(),

        image,

        name,

        price,

        quantity

    };

    products.push(product);

    renderProducts();

}

// =============================
// Render Products
// =============================

function renderProducts() {

    inventoryTable.innerHTML = "";

    products.forEach(product => {

        let status = "";

        if (product.quantity == 0) {

            status =
                "<span class='out'>Sold Out</span>";

        }

        else if (product.quantity <= 10) {

            status =
                "<span class='low'>Low Stock</span>";

        }

        else {

            status =
                "<span class='available'>Available</span>";

        }

        inventoryTable.innerHTML += `

<tr>

<td>

<img
src="${product.image}"
class="product-image">

</td>

<td>${product.name}</td>

<td>₦${product.price.toLocaleString()}</td>

<td>${product.quantity}</td>

<td>${status}</td>

<td>

<button
class="edit-btn"
onclick="editProduct(${product.id})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete-btn"
onclick="deleteProduct(${product.id})">

<i class="fa-solid fa-trash"></i>

</button>

</td>

</tr>

`;

    });

    document.getElementById("inventoryCount").textContent =
        products.length;

    document.getElementById("totalProducts").textContent =
        products.length;

}

// =============================
// Edit Product
// =============================

function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    const newName =
        prompt("Product Name", product.name);

    if (!newName) return;

    const newPrice =
        Number(prompt("Price", product.price));

    const newQuantity =
        Number(prompt("Quantity", product.quantity));

    product.name = newName;
    product.price = newPrice;
    product.quantity = newQuantity;

    renderProducts();

}

// =============================
// Delete Product
// =============================

function deleteProduct(id) {

    if (!confirm("Delete this product?")) return;

    products = products.filter(p => p.id !== id);

    renderProducts();

}

// =============================
// Dummy Data
// =============================

products = [

{

id:1,

image:"images/bread.jpg",

name:"Family Bread",

price:1500,

quantity:30

},

{

id:2,

image:"images/cake.jpg",

name:"Chocolate Cake",

price:8000,

quantity:0

},

{

id:3,

image:"images/doughnut.jpg",

name:"Doughnut",

price:700,

quantity:8

}

];

// =============================

renderProducts();

console.log("Inventory Loaded");