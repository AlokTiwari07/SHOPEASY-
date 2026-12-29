let order = {
    orderId: "ORD-101",

    customer: {
        id: "CUS-101",
        name: "Rahul",
        email: "rahul@gmail.com",

        address: {
            city: "Noida",
            state: "Uttar Pradesh",
            pincode: 201301
        }
    },

    products: [
        { name: "Headphones", price: 1500, quantity: 2 },
        { name: "Mouse", price: 500, quantity: 3 },
        { name: "Keyboard", price: 1000, quantity: 1 }
    ],

    payment: {
        method: "UPI",
        status: "Pending"
    },

    orderStatus: "Placed"
};


// Function 1: Display customer details

function displayCustomerDetails(order) {

    console.log("Order ID:", order.orderId);

    console.log("Customer ID:", order.customer.id);
    console.log("Customer Name:", order.customer.name);
    console.log("Email:", order.customer.email);

    console.log("City:", order.customer.address.city);
    console.log("State:", order.customer.address.state);
    console.log("Pincode:", order.customer.address.pincode);
}


// Function 2: Calculate order total

function calculateOrderTotal(order) {

    let total = 0;

    for (let i = 0; i < order.products.length; i++) {

        let subtotal = order.products[i].price * order.products[i].quantity;

        console.log(`${order.products[i].name} | Subtotal: Rs. ${subtotal}`);

        total = total + subtotal;
    }

    return total;
}


// Function 3: Update payment status

function updatePaymentStatus(order, newStatus) {

    order.payment.status = newStatus;

    console.log("Payment Status:", order.payment.status);
}


// Function 4: Update order status

function updateOrderStatus(order, newStatus) {

    if (order.payment.status === "Paid") {

        order.orderStatus = newStatus;

        console.log("Order Status:", order.orderStatus);
    }
    else {
        console.log("Cannot ship order. Payment is pending.");
    }
}


// Function calls

displayCustomerDetails(order);

let total = calculateOrderTotal(order);
console.log("Order Total:", total);

updateOrderStatus(order, "Shipped");

updatePaymentStatus(order, "Paid");

updateOrderStatus(order, "Shipped");

updateOrderStatus(order, "Delivered");

console.log(order);