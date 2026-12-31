// Feature 15 - Advanced Billing and Sales

let products = [
    { name: "Headphones", price: 1500, stock: 10, sold: 4 },
    { name: "Mouse", price: 500, stock: 8, sold: 10 },
    { name: "Keyboard", price: 1000, stock: 5, sold: 3 },
    { name: "Monitor", price: 8000, stock: 3, sold: 2 },
    { name: "Charger", price: 400, stock: 8, sold: 5 }
];

// Part A - Total Units Sold

function calculateTotalUnitsSold(products) {
    return products.reduce((total, item) => total + item.sold, 0);
}

// Part B - Total Sales Revenue

function calculateTotalRevenue(products) {
    return products.reduce((total, item) => total + (item.price * item.sold), 0);
}

// Part C - Total Remaining Inventory Value

function calculateInventoryValue(products) {
    return products.reduce((total, item) => total + (item.price * item.stock), 0);
}

// Part D - Filter Products by Minimum Price

function filterProducts(products, minPrice) {
    return products.filter((item) => item.price >= minPrice);
}

// Calculate Revenue from High-Value Products

function calculateHighValueRevenue(products, minPrice) {
    let filteredProducts = filterProducts(products, minPrice);

    return calculateTotalRevenue(filteredProducts);
}

// Function Calls
console.log("Total Units Sold:", calculateTotalUnitsSold(products));

console.log("Total Sales Revenue:", calculateTotalRevenue(products));

console.log("Total Inventory Value:", calculateInventoryValue(products));

console.log("Revenue from Products Priced 1000 or Above:",
    calculateHighValueRevenue(products, 1000));
