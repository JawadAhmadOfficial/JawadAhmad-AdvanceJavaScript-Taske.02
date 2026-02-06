// How to Check 
console.log("Welcom To Task of Optional Chaining");



// Taske. NO: 01
console.log("Taske.NO: 01");

const user = { 
    name: "jawad Ahmad", 
    address: { 
        city: "Lakki Marwat" 
    } 
};

console.log("Name:", user.name ?? "Not provided");
console.log("City:", user.address?.city ?? "Not provided");
console.log("Phone:", user.phone ?? "03129117567");


// Taske. NO: 02
console.log("Taske.NO: 02");
// Basic version
const isLoggedIn = false;
console.log(isLoggedIn ? "Welcome back!" : "Please log in");

// Bonus version
const isLoggedIn1 = true;
const isAdmin = true;

const message = isLoggedIn ? 
    (isAdmin ? "Welcome Admin" : "Welcome User") : 
    "Please log in";
console.log(message);


// Taske. NO: 03
console.log("Taske.NO: 03");
const product = {
    name: "Notebook",
    price: 0
};

console.log("Product:", product.name);
console.log("Price:", product.price ?? "Price not available");
console.log("(OR operator would show:", product.price || "Price not available", ")");

// Taske. NO: 05
console.log("Taske.NO: 05");
const hasMoney = true;

const buyCoffee = new Promise((resolve, reject) => {
    if (hasMoney) {
        resolve("Coffee bought ☕");
    } else {
        reject("Not enough money ❌");
    }
});

buyCoffee
    .then(message => console.log("Success:", message))
    .catch(error => console.log("Error:", error));