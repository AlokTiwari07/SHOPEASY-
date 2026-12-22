let products = ["Headphones", "Mouse", "Keyboard"];
let prices = [1500, 500, 1000];

let total = 0;

for (let i = 0; i < products.length; i++) {
    console.log(`${products[i]} : Rs. ${prices[i]}`);
    total += prices[i];
}

console.log(`Total Bill: Rs. ${total}`);