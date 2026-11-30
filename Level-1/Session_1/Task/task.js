/*
The Great Pizza Delivery Tragedy:
Khaled received a pizza order with a string instead of a number.
He had to calculate the bill, add a tip, and survive 4 delivery stops.
Ahmed was his first stop, and the night was full of unexpected events
*/


// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed";
const pizzaFlavor ="pepperoni";



// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot= true;
let deliveryAddress = "my address";

console.log(typeof(hungerLevel));
console.log(typeof(isPizzaHot));
console.log(typeof(deliveryAddress));



// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let ordertotal = "85";
let tip = 15;
let extra = true ;
let total = Number(ordertotal) + tip + Number(extra) ;
console.log("total =", total );




// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let pizza_cost = 10 ; 
let totalBill = pizza_cost + tip;
let minutesWaiting = 45 + 15;

let result = minutesWaiting % 2;
if (result == 0 )
    console.log("is even");
else 
    console.log("not even");




// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let x =2 + 3 * 4 - 1;
let y =(2 + 3) * (4 - 1);

console.log(x , y);




// ==========================================
// 6️⃣ If / Else Statements
// ======================================



if (isPizzaHot==true && hungerLevel > 7)
    console.log("OPEN THE DOOR AND SPRINT");

else if (hungerLevel >=5 && hungerLevel<=7)
    console.log("Walk, you have dignity");

else 
    console.log("Order sushi next time");




// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

//1st case 
console.log("1st case = ",hungerLevel > 5);
 //2nd case 
 if (hungerLevel > 5){
    //order now 
    console.log("2nd case = i will do ....");

 }


// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));




// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`hello ${studentName} your ${pizzaFlavor} pizza cost ${totalBill} pounds , it will be delivered in ${minutesWaiting} minutes`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["Ab ", "ac" ,"ad"];

let order = {
    customer: "ahmed" ,

    flavor: "pepperoni",

    isDelivered : false


};

// updat after pizza arrive 
order.isDelivered = true ;

console.log(toppings);
console.log(order);
console.log(order.isDelivered);


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
// Calculates the total order price including the tip

function calculateTotal  (pizza_cost, tip){
       return pizza_cost + tip ;
}

const calculateTotalarrow = (pizza_cost, tip) => pizza_cost + tip ;



let regularResult = calculateTotal(85, 15);

let arrowResult = calculateTotalarrow(85, 15);

console.log("Regular Function:", regularResult);

console.log("Arrow Function:", arrowResult);

console.log(regularResult === arrowResult);



// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i =0 ; i < stops.length;i++){
    console.log(`Delivering to $stops[i]`);
    if (stops[i]== "Ahmed")
        break;
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

/*
The Great Pizza Delivery Tragedy:
Khaled received a pizza order with a string instead of a number.
He had to calculate the bill, add a tip, and survive 4 delivery stops.
Ahmed was his first stop, and the night was full of unexpected events
*/


// Calculates the total order price including the tip


// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
