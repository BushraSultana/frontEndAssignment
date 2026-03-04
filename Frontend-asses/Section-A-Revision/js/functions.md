1. Difference between Function Declaration, Function Expression, and Arrow Function

🔹 Function Declaration

Defined using function keyword.

Fully hoisted.

Can be called before definition.

greet();
function greet() {
  console.log("Hello");
}

🔹 Function Expression

Function stored in a variable.

Not fully hoisted.

Cannot be called before assignment.

const greet = function() {
  console.log("Hello");
};

🔹 Arrow Function

Short syntax.

Introduced in ES6.

Does not have its own this.

const greet = () => {
  console.log("Hello");
};




2. Default Parameters and Rest Parameters


🔹 Default Parameters

Used to assign default values to parameters.

function add(a = 5, b = 10) {
  return a + b;
}
console.log(add());  // 15
🔹 Rest Parameters

Used to collect multiple arguments into an array.

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));  // 6




3. IIFE (Immediately Invoked Function Expression)

An IIFE is a function that runs immediately after it is defined.

(function() {
  console.log("I run immediately");
})();
Use Cases:

Avoid global variable pollution

Create private scope

Execute code immediately


4. How Arrow Functions Differ from Regular Functions

| Regular Function             | Arrow Function              |
| ---------------------------- | --------------------------- |
| Has its own `this`           | Inherits `this` from parent |
| Has `arguments` object       | No `arguments` object       |
| Can be used with `new`       | Cannot be used with `new`   |
| Can be hoisted (declaration) | Not hoisted                 |






5. Functions as First-Class Citizens

In JavaScript, functions are treated like variables.

This means:

Can be assigned to variables

Can be passed as arguments

Can be returned from other functions

Example:

function greet() {
  return "Hello";
}

function display(fn) {
  console.log(fn());
}

display(greet);