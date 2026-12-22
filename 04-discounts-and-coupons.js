let totalAmount = 5500;
let coupon = "SAVE20";
let discount = 0;

if (coupon === "SAVE10" && totalAmount >= 1000) {
    discount = totalAmount * 0.10;
    console.log("SAVE10 coupon applied successfully");
}
else if (coupon === "SAVE20" && totalAmount >= 3000) {
    discount = totalAmount * 0.20;
    console.log("SAVE20 coupon applied successfully");
}
else if (coupon === "SAVE30" && totalAmount >= 5000) {
    discount = totalAmount * 0.30;
    console.log("SAVE30 coupon applied successfully");
}
else {
    console.log("Invalid coupon or minimum order amount not met");
}

let finalAmount = totalAmount - discount;

console.log(`Original Amount: Rs. ${totalAmount}`);
console.log(`Discount: Rs. ${discount}`);
console.log(`Final Amount: Rs. ${finalAmount}`);