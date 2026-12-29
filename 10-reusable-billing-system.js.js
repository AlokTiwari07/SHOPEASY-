let cart1 = [
    { name: "Headphones", price: 1500, quantity: 2 },
    { name: "Mouse", price: 500, quantity: 3 },
    { name: "Keyboard", price: 1000, quantity: 1 }
];

let cart2 = [
    { name: "Monitor", price: 8000, quantity: 1 },
    { name: "Charger", price: 400, quantity: 2 }
];

let cart3 = [
    { name: "Mouse", price: 500, quantity: 1 }
];

// Function 1: Calculate individual product subtotal

function calculateSubtotal(price, quantity) {
    return price * quantity;
}


// Function 2: Calculate total cart amount

function calculateCartTotal(cart) {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let subtotal = calculateSubtotal(
            cart[i].price,
            cart[i].quantity
        );

        total = total + subtotal;
    }

    return total;
}


// Function 3: Calculate discount amount

function calculateDiscount(totalAmount) {

    if (totalAmount >= 5000) {
        return totalAmount * 0.20;
    }
    else if (totalAmount >= 3000) {
        return totalAmount * 0.10;
    }
    else if (totalAmount >= 1000) {
        return totalAmount * 0.05;
    }
    else {
        return 0;
    }
}


// Function 4: Generate complete customer bill

function generateBill(cart, customerName) {

    console.log("ShopEasy Customer Bill");
    console.log(`Customer Name: ${customerName}`);

    for (let i = 0; i < cart.length; i++) {

        let subtotal = calculateSubtotal(
            cart[i].price,
            cart[i].quantity
        );

        console.log(`${cart[i].name} | Price: Rs. ${cart[i].price} | Quantity: ${cart[i].quantity} | Subtotal: Rs. ${subtotal}`);
    }

    let totalAmount = calculateCartTotal(cart);

    let discount = calculateDiscount(totalAmount);

    let finalAmount = totalAmount - discount;

    console.log(`Total Amount: Rs. ${totalAmount}`);
    console.log(`Discount: Rs. ${discount}`);
    console.log(`Final Payable Amount: Rs. ${finalAmount}`);

    console.log("Thank you for shopping with ShopEasy!");
}


// Function calls

generateBill(cart1, "Alok");

generateBill(cart2, "Rahul");

generateBill(cart3, "Aman");