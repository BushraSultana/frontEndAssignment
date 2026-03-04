1️⃣ Different Ways to Create Objects in JavaScript

| Method               | Example                                                |
| -------------------- | ------------------------------------------------------ |
| Object Literal       | `let obj = { name: "Vaish" };`                         |
| new Object()         | `let obj = new Object();`                              |
| Constructor Function | `function Person(name){ this.name=name }`              |
| ES6 Class            | `class Person { constructor(name){ this.name=name } }` |
| Object.create()      | `let obj = Object.create(proto);`                      |


2️⃣ How delete Operator Works with Objects

Used to remove a property from an object.

Returns true if deleted successfully.

Does NOT delete variables created with let, var, const.

Example:
let obj = { name: "Vaish", age: 23 };
delete obj.age;

console.log(obj); // { name: "Vaish" }

 It removes the property completely from memory reference.


 3️⃣ this Keyword in Object Methods

this refers to the object that calls the method.

Example:
let person = {
  name: "Vaish",
  greet: function() {
    console.log(this.name);
  }
};

person.greet(); // Vaish

Here this = person object.

⚠ In arrow functions, this does NOT refer to the object (it takes from surrounding scope).




4️⃣ Difference Between Shallow Copy and Deep Copy

| Shallow Copy                     | Deep Copy                        |
| -------------------------------- | -------------------------------- |
| Copies only first level          | Copies all nested levels         |
| Nested objects share reference   | Nested objects copied separately |
| Changes affect original (nested) | Changes do NOT affect original   |
| Example: `Object.assign()`       | Example: `structuredClone()`     |
