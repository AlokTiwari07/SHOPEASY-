let products = [
    "Headphones",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Charger"
];

let stock = [12, 10, 5, 8, 0];

let purchasedProduct = "Mouse";
let purchasedQuantity = 3;

let index = products.indexOf(purchasedProduct);

if (index === -1) {
    console.log("Product not found!");
}
else if (purchasedQuantity <= 0) {
    console.log("Invalid purchased quantity!");
}
else if (purchasedQuantity > stock[index]) {
    console.log("Insufficient stock!");
    console.log(`Available Stock: ${stock[index]}`);
}
else {
    console.log(`Product: ${products[index]}`);
    console.log(`Previous Stock: ${stock[index]}`);
    console.log(`Purchased Quantity: ${purchasedQuantity}`);

    stock[index] -= purchasedQuantity;

    console.log(`Remaining Stock: ${stock[index]}`);
    console.log("Purchase successful!");
}

console.log("Updated Inventory:", stock);