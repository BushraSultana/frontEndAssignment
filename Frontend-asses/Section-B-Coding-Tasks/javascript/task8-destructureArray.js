// =======================
// Given Data
// =======================

const arr = [10, 20, 30, 40, 50];

const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
};


// =======================
// Task 8.1
// =======================

// 1️⃣ Extract first two elements & rest
const [first, second, ...restNumbers] = arr;

console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", restNumbers);


// 2️⃣ Extract firstName, age, and city
const {
    firstName,
    age,
    address: { city }
} = person;

console.log("firstName:", firstName);
console.log("age:", age);
console.log("city:", city);


// 3️⃣ Rename firstName to fName
const {
    firstName: fName
} = person;

console.log("Renamed firstName:", fName);



// =======================
// Task 8.2
// Function using destructuring in parameters
// =======================

function displayPerson({ firstName, age, address: { city } }) {
    console.log(`Name: ${firstName}`);
    console.log(`Age: ${age}`);
    console.log(`City: ${city}`);
}

displayPerson(person);



// =======================
// Task 8.3
// Swap two variables using destructuring
// =======================

let x = 10;
let y = 20;

console.log("Before Swap:", x, y);

[x, y] = [y, x];

console.log("After Swap:", x, y);