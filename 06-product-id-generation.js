let products = [
    "Headphones",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Charger"
];

// Approach 1: Using a separate counter

let startingID = 101;

for (let i = 0; i < products.length; i++) {
    console.log(`PRD-${startingID} | ${products[i]}`);
    startingID++;
}


// Approach 2: Using the array index

let baseID = 101;

for (let i = 0; i < products.length; i++) {
    console.log(`PRD-${baseID + i} | ${products[i]}`);
}