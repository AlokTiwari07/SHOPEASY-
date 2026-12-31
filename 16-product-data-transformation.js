
let products = [
    { id: 101, name: "Headphones", price: 1500, stock: 10 },
    { id: 102, name: "Mouse", price: 500, stock: 0 },
    { id: 103, name: "Keyboard", price: 1000, stock: 5 },
    { id: 104, name: "Monitor", price: 8000, stock: 3 },
    { id: 105, name: "Charger", price: 400, stock: 8 }
];

// Part A: Generate Product Labels

function generateProductLabels(products) {
    return products.map((i) => `${i.name} : Rs ${i.price}`);
}


// Part B: Calculate Discounted Prices

function calculateDiscountedPrices(products, discount) {
    return products.map((i) => {
        let discountAmount = (i.price * discount) / 100;
        let finalPrice = i.price - discountAmount;

        return finalPrice;
    });
}


// Part C: Generate Stock Status

function generateStockStatus(products) {
    return products.map((i) => {
        let status;

        if (i.stock > 5) {
            status = "In Stock";
        } else if (i.stock > 0) {
            status = "Low Stock";
        } else {
            status = "Out of Stock";
        }

        return {
            name: i.name,
            status: status
        };
    });
}


// Part D: Generate Available Product Labels

function filterAvailableProducts(products) {
    return products.filter((i) => i.stock > 0);
}

function generateAvailableLabels(products) {
    let result = filterAvailableProducts(products);

    return result.map((i) => `${i.name} : Rs ${i.price}`);
}


// Function Calls

console.log("Product Labels");
console.log(generateProductLabels(products));

console.log("Discounted Prices (10%)");
console.log(calculateDiscountedPrices(products, 10));

console.log("Stock Status");
console.log(generateStockStatus(products));

console.log("Available Product Labels");
console.log(generateAvailableLabels(products));


// Edge Case: Empty Product Array

console.log("Empty Array Test");
console.log(generateAvailableLabels([]));


// Verify Original Array

console.log("Original Products");
console.log(products);
