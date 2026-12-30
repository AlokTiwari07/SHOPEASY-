// Feature 14 - Product Sorting

let products = [
    { name: "Headphones", price: 1500, stock: 10 },
    { name: "Mouse", price: 500, stock: 0 },
    { name: "Keyboard", price: 1000, stock: 5 },
    { name: "Monitor", price: 8000, stock: 3 },
    { name: "Charger", price: 400, stock: 8 }
];

// Part A - Price Low to High

function sortByPriceAscending(products) {
    return [...products].sort((a, b) => a.price - b.price);
}

// Part B - Price High to Low

function sortByPriceDescending(products) {
    return [...products].sort((a, b) => b.price - a.price);
}

// Part C - Stock High to Low

function sortByStock(products) {
    return [...products].sort((a, b) => b.stock - a.stock);
}

// Part D - Product Name A to Z

function sortByName(products) {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
}

// Function Calls

console.log(" Price: Low to High");
console.log(sortByPriceAscending(products));

console.log(" Price: High to Low ");
console.log(sortByPriceDescending(products));

console.log(" Stock: High to Low ");
console.log(sortByStock(products));

console.log("Product Name: A to Z ");
console.log(sortByName(products));

// Verify Original Array

console.log(" Original Product Catalogue ");
console.log(products);