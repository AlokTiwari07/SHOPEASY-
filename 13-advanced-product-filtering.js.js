// Feature 13 - Advanced Product Filtering

let products = [
    { id: 101, name: "Headphones", price: 1500, stock: 10, category: "Audio" },
    { id: 102, name: "Mouse", price: 500, stock: 0, category: "Accessories" },
    { id: 103, name: "Keyboard", price: 1000, stock: 5, category: "Accessories" },
    { id: 104, name: "Monitor", price: 8000, stock: 3, category: "Display" },
    { id: 105, name: "Charger", price: 400, stock: 8, category: "Accessories" }
];

// Part A - Filter by Stock

function filterByStock(products) {
    return products.filter((product) => product.stock > 0);
}

// Part B - Filter by Price

function filterByPrice(products, maxPrice) {
    return products.filter((product) => product.price <= maxPrice);
}

// Part C - Filter by Category

function filterByCategory(products, category) {
    return products.filter((product) => product.category === category);
}

// Part D - Filter by Price and Stock

function filterProducts(products, maxPrice) {
    return products.filter((product) =>
        product.stock > 0 && product.price <= maxPrice
    );
}

// Function Calls

console.log("Available Products ");
console.log(filterByStock(products));

console.log(" Products Within Budget ");
console.log(filterByPrice(products, 1000));

console.log(" Products By Category ");
console.log(filterByCategory(products, "Accessories"));

console.log("Available Products Within Budget");
console.log(filterProducts(products, 1500));

// Edge Case - No Matching Products

console.log("Edge Case Testing");

let result = filterProducts(products, 100);

if (result.length === 0) {
    console.log("No products found");
} else {
    console.log(result);
}