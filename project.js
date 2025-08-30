// 🚀 Part 1: JavaScript Basics
let userName = "Alvin";
let userAge = 25;

if (userAge >= 18) {
    console.log(`${userName}, you're old enough to code!`);
} else {
    console.log(`${userName}, keep learning — you'll be coding soon!`);
}

// 🚀 Part 2: Functions
function greetUser(name) {
    return `Hello, ${name}! Ready to master JavaScript?`;
}

function calculateTotal(price, quantity) {
    return price * quantity;
}

console.log(greetUser(userName));
console.log(`Total cost: ${calculateTotal(1500, 3)} KES`);

// 🚀 Part 3: Loops
let beaches = ["Diani", "Tiwi", "Galu", "Kisite"];
for (let i = 0; i < beaches.length; i++) {
    console.log(`Beach ${i + 1}: ${beaches[i]}`);
}

// ...existing code...
let countdownList = document.getElementById("countdownList");
if (countdownList) {
    for (let i = 5; i >= 1; i--) {
        let li = document.createElement("li");
        li.textContent = `Countdown: ${i}`;
        countdownList.appendChild(li);
    }
}
// ...existing code...

// 🚀 Part 4: DOM Manipulation
let greeting = document.getElementById("greeting");
greeting.textContent = greetUser(userName); // Update text

let toggleBtn = document.getElementById("toggleBtn");
let message = document.getElementById("message");

toggleBtn.addEventListener("click", function() {
    message.classList.toggle("hidden"); // Toggle visibility
});

let newPara = document.createElement("p");
newPara.textContent = "DOM manipulation is fun!";
document.body.appendChild(newPara); // Add new element