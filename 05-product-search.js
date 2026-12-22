let products = [
    "Wireless Mouse",
    "Gaming Keyboard",
    "Wireless Headphones",
    "USB Charger",
    "Gaming Mouse",
    "Monitor"
];

let search = "mouse";
let count = 0;

for (let i = 0; i < products.length; i++) {
    if (products[i].toLowerCase().includes(search.toLowerCase())) {
        count++;
        console.log(products[i]);
    }
}

if (count === 0) {
    console.log("No products found");
}

console.log(`Number of products found: ${count}`);