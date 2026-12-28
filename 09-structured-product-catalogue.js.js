let products = [
    {
        id: "PRD-101",
        name: "Headphones",
        price: 1500,
        stock: 12,
        category: "Audio"
    },
    {
        id: "PRD-102",
        name: "Mouse",
        price: 500,
        stock: 10,
        category: "Accessories"
    },
    {
        id: "PRD-103",
        name: "Keyboard",
        price: 1000,
        stock: 3,
        category: "Accessories"
    },
    {
        id: "PRD-104",
        name: "Monitor",
        price: 8000,
        stock: 8,
        category: "Display"
    },
    {
        id: "PRD-105",
        name: "Charger",
        price: 400,
        stock: 0,
        category: "Accessories"
    }
];

let totalInStockProducts = 0;
let totalOutOfStockProducts = 0;
let totalInventoryValue = 0;

console.log("----- ShopEasy Product Catalogue -----");

for (let i = 0; i < products.length; i++) {

    // Display product details
    console.log(`${products[i].id} | ${products[i].name}`);
    console.log(`Price: Rs. ${products[i].price}`);
    console.log(`Stock: ${products[i].stock}`);
    console.log(`Category: ${products[i].category}`);

    // Check stock status and count products
    if (products[i].stock > 5) {
        console.log("Status: In Stock");
        totalInStockProducts++;
    }
    else if (products[i].stock > 0) {
        console.log("Status: Low Stock");
        totalInStockProducts++;
    }
    else {
        console.log("Status: Out of Stock");
        totalOutOfStockProducts++;
    }

    // Calculate individual inventory value
    let productValue = products[i].price * products[i].stock;

    // Calculate total inventory value
    totalInventoryValue = totalInventoryValue + productValue;

    console.log(`Inventory Value: Rs. ${productValue}`);
    console.log("-----------------------------");
}

// Display inventory summary
console.log("----- Inventory Summary -----");

console.log(`Total Products: ${products.length}`);
console.log(`Available Products: ${totalInStockProducts}`);
console.log(`Out of Stock Products: ${totalOutOfStockProducts}`);
console.log(`Total Inventory Value: Rs. ${totalInventoryValue}`);

// Add a new product
let newProduct = {
    id: "PRD-106",
    name: "Webcam",
    price: 2500,
    stock: 6,
    category: "Accessories"
};

products.push(newProduct);

console.log("New product added successfully!");

console.log("Updated Product Catalogue:");
console.log(products);

console.log(`Updated Product Count: ${products.length}`);