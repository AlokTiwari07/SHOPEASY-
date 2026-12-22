let products = ["Headphones", "Mouse", "Keyboard"];
let prices = [1500, 500, 1000];
let quantities = [2, 3, 1];

let total = 0;

for (let i = 0; i < products.length; i++) {
    if (quantities[i] > 0) {
        let subtotal = prices[i] * quantities[i];

        total += subtotal;

        console.log(
            `${products[i]} | Price: Rs. ${prices[i]} | Quantity: ${quantities[i]} | Subtotal: Rs. ${subtotal}`
        );
    }
}

console.log(`Total Bill: Rs. ${total}`);