let products = [
    "Headphones",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Charger"
];

let prices = [1500, 500, 1000, 8000, 400];
let soldQuantities = [4, 10, 3, 2, 5];

let totalRevenue = 0;
let totalUnitsSold = 0;

let maxRevenue = 0;
let highestRevenueProduct = "";

let maxQuantity = 0;
let mostSoldProduct = "";

for (let i = 0; i < products.length; i++) {

    // Calculate individual product revenue
    let revenue = prices[i] * soldQuantities[i];

    // Calculate overall sales
    totalRevenue += revenue;
    totalUnitsSold += soldQuantities[i];

    // Find highest revenue product
    if (revenue > maxRevenue) {
        maxRevenue = revenue;
        highestRevenueProduct = products[i];
    }

    // Find most sold product
    if (soldQuantities[i] > maxQuantity) {
        maxQuantity = soldQuantities[i];
        mostSoldProduct = products[i];
    }

    console.log(`${products[i]} | Units Sold: ${soldQuantities[i]} | Revenue: Rs. ${revenue}`);
}

console.log("\n----- Sales Summary -----");

console.log(`Total Revenue: Rs. ${totalRevenue}`);
console.log(`Total Units Sold: ${totalUnitsSold}`);

console.log(`Highest Revenue Product: ${highestRevenueProduct}`);
console.log(`Highest Revenue: Rs. ${maxRevenue}`);

console.log(`Most Sold Product: ${mostSoldProduct}`);
console.log(`Maximum Units Sold: ${maxQuantity}`);