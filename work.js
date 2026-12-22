let originalAmount = 5500;
let coupon = "SAVE10";
let discount = 0;

if (coupon === "SAVE10" && originalAmount >= 1000) {
    discount = originalAmount * 0.10;
    console.log(`Coupon Applied: ${coupon}`);
}
else if (coupon === "SAVE20" && originalAmount >= 3000) {
    discount = originalAmount * 0.20;
    console.log(`Coupon Applied: ${coupon}`);
}
else if (coupon === "SAVE30" && originalAmount >= 5000) {
    discount = originalAmount * 0.30;
    console.log(`Coupon Applied: ${coupon}`);
}
else {
    console.log("Invalid coupon or minimum purchase amount not met.");
}

let finalAmount = originalAmount - discount;

console.log(`Original Amount: Rs. ${originalAmount}`);
console.log(`Discount: Rs. ${discount}`);
console.log(`Final Amount: Rs. ${finalAmount}`);