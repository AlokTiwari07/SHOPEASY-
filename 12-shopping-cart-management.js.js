
let products = [
    { id: 101, name: "Headphones", price: 1500, stock: 10 },
    { id: 102, name: "Mouse", price: 500, stock: 8 },
    { id: 103, name: "Keyboard", price: 1000, stock: 5 },
    { id: 104, name: "Monitor", price: 8000, stock: 3 },
    { id: 105, name: "Charger", price: 400, stock: 0 }
];

let cart = [];


// 1. Search product catalogue

function searchProduct(products, productId) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id === productId) {
            return products[i];
        }
    }

    return null;
}


// 2. Add product to cart

function addToCart(products, cart, productId, quantity) {

    let selectedProduct = searchProduct(products, productId);

    if (selectedProduct === null) {
        console.log("Product not found");
        return;
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        console.log("Invalid quantity");
        return;
    }

    if (quantity > selectedProduct.stock) {
        console.log("Insufficient stock");
        return;
    }

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            let updatedQuantity = cart[i].quantity + quantity;

            if (updatedQuantity > selectedProduct.stock) {
                console.log("Insufficient stock");
                return;
            }

            cart[i].quantity = updatedQuantity;

            console.log("Product quantity updated");

            return;
        }
    }

    let obj = {
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: quantity
    };

    cart.push(obj);

    console.log("Product added to cart");
}


// 3. Decrease product quantity

function decreaseQuantity(cart, productId, quantity) {

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        console.log("Invalid quantity");
        return;
    }

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            if (quantity > cart[i].quantity) {
                console.log("Invalid quantity");
                return;
            }

            cart[i].quantity = cart[i].quantity - quantity;

            if (cart[i].quantity === 0) {

                cart.splice(i, 1);

                console.log("Product removed");

            } else {

                console.log("Quantity decreased");
            }

            return;
        }
    }

    console.log("Product not found in cart");
}


// 4. Remove product from cart

function removeFromCart(cart, productId) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cart.splice(i, 1);

            console.log("Product removed");

            return;
        }
    }

    console.log("Product not found in cart");
}


// 5. Calculate cart total

function calculateCartTotal(cart) {

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let subtotal = cart[i].price * cart[i].quantity;

        total = total + subtotal;
    }

    return total;
}


// 6. Display cart

function displayCart(cart) {

    if (cart.length === 0) {
        console.log("Cart is empty");
        return;
    }

    console.log("----- ShopEasy Shopping Cart -----");

    for (let i = 0; i < cart.length; i++) {

        let subtotal = cart[i].price * cart[i].quantity;

        console.log("Product:", cart[i].name);
        console.log("Price:", cart[i].price);
        console.log("Quantity:", cart[i].quantity);
        console.log("Subtotal:", subtotal);
        console.log("------------------------------");
    }

    console.log("Total Amount:", calculateCartTotal(cart));
}


// Function calls

addToCart(products, cart, 102, 3);
addToCart(products, cart, 101, 2);
addToCart(products, cart, 103, 1);
addToCart(products, cart, 102, 2);

decreaseQuantity(cart, 102, 1);

removeFromCart(cart, 103);

displayCart(cart);
