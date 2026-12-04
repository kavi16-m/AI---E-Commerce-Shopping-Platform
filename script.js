const button = document.getElementById("myButton");

button.addEventListener("click", function () {
  console.log("Button clicked!");
});

const fruits = ["apple", "banana", "orange"];

const lastFruit = fruits.pop();   // Removes "orange"
console.log(fruits);
console.log(lastFruit);

const firstFruit = fruits.shift(); // Removes "apple"
console.log(fruits);
console.log(firstFruit);

function add(a, b) {
    return a + b;
}

let a = 5;
let b = 10;
let sum = add(a, b);
console.log("Sum:", sum);

function add(name) {
    console.log("Hello, " + name + "!");
}
add("Kalai");
add("John");

const fruis = ["apple", "banana", "orange", "mango"];

const someFruits = fruits.slice(1, 3);

console.log(someFruits); // ["banana", "orange"]
console.log(fruits);     // Original array stays the same