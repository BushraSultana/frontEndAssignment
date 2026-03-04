1️⃣ Difference Between Array and Object Destructuring

| Array Destructuring       | Object Destructuring    |
| ------------------------- | ----------------------- |
| Based on position (index) | Based on property names |
| Order matters             | Order does NOT matter   |
| Uses `[]`                 | Uses `{}`               |
| Example: `[a,b] = arr`    | Example: `{name} = obj` |

Example:
// Array
let arr = [10, 20];
let [a, b] = arr;

// Object
let obj = { name: "Vaish", age: 23 };
let { name, age } = obj;



2️⃣ How to Assign Default Values in Destructuring

Used when value is undefined.

let arr = [10];
let [a, b = 20] = arr;
console.log(b); // 20

let obj = { name: "Vaish" };
let { name, age = 25 } = obj;
console.log(age); // 25



3️⃣ How to Rename Variables in Object Destructuring

Use propertyName: newVariableName

let obj = { name: "Vaish", age: 23 };

let { name: userName, age: userAge } = obj;

console.log(userName); // Vaish

 name is property, userName is new variable.


4️⃣ Nested Destructuring

Used when objects/arrays are inside another object.

let user = {
  name: "Vaish",
  address: {
    city: "Bangalore",
    pincode: 560001
  }
};

let { address: { city, pincode } } = user;

console.log(city); // Bangalore

 Directly extracts nested values.