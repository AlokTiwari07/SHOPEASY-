let products = [
    "Headphones",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Charger"
];

let stock = [12, 0, 3, 8, 0];

for (let i = 0; i < products.length; i++) {
    if (stock[i] > 5) {
        console.log(`${products[i]} : In Stock`);
    }
    else if (stock[i] >= 1 && stock[i] <= 5) {
        console.log(`${products[i]} : Low Stock`);
    }
    else {
        console.log(`${products[i]} : Out of Stock`);
    }
}