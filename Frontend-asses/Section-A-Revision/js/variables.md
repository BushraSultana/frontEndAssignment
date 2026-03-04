1. Compare var, let, and const with Examples
🔹 var

Function scoped

Can be redeclared

Can be reassigned

Hoisted and initialized with undefined

Example:

var a = 10;
var a = 20;   // redeclaration allowed
a = 30;       // reassignment allowed
console.log(a);  // 30
🔹 let

Block scoped

Cannot be redeclared in the same scope

Can be reassigned

Hoisted but not initialized

Example:

let b = 10;
// let b = 20;  // Error: Cannot redeclare
b = 30;        // Reassignment allowed
console.log(b);  // 30
🔹 const

Block scoped

Cannot be redeclared

Cannot be reassigned

Must be initialized at declaration

Example:

const c = 10;
// c = 20;   // Error: Assignment to constant variable
console.log(c);  // 10


🔹 Comparison Table

| Feature       | var             | let       | const     |
| ------------- | --------------- | --------- | --------- |
| Scope         | Function        | Block     | Block     |
| Redeclaration | Yes             | No        | No        |
| Reassignment  | Yes             | Yes       | No        |
| Hoisting      | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |


2. What is Temporal Dead Zone (TDZ)?

Temporal Dead Zone (TDZ) is the time between the start of a block and the declaration of a let or const variable.

During this time, the variable exists but cannot be accessed.

Example:

console.log(x);  // ReferenceError
let x = 5;

The variable x is in the TDZ from the beginning of the block until it is declared.


3. What happens when you try to access a let variable before declaration?

If you access a let variable before it is declared, JavaScript throws a ReferenceError because the variable is in the Temporal Dead Zone.

Example:

console.log(y);  // ReferenceError
let y = 10;

Unlike var, it does not return undefined.



4. Can you reassign a const object's properties?

Yes, you can modify the properties of a const object.
You cannot reassign the entire object.

Example:

const person = {
  name: "Vaish",
  age: 23
};

person.age = 24;   // Allowed
console.log(person.age);  // 24

// person = {};   // Error: Assignment to constant variable

Explanation:

const prevents reassignment of the variable reference.

It does not make the object immutable.