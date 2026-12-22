let products = ["Headphones", "Mouse", "Keyboard", "Monitor", "Charger"];
let stock = [12, 0, 3, 8, 0];
for(let i =0; i<stock.length; i++){
    if(stock[i]>5){
        console.log(`${products[i]}: ${stock[i]}: In stock`);
    }
    else if(stock[i]>=1 && stock[i]<=5){
        console.log(`${products[i]}: ${stock[i]}: Low stock`);
    }
    else{
        console.log(`${products[i]}: ${stock[i]}: Out of stock`);
    }
}