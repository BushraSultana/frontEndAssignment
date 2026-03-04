1️⃣ What is a Higher-Order Function?

A Higher-Order Function (HOF) is a function that:

 Takes another function as an argument

 Returns a function

 Or both

Because in JavaScript, functions are first-class citizens (they can be passed, returned, and stored).

 3 Examples:

map()

filter()

setTimeout()





2️⃣ How is map() a Higher-Order Function?

map() takes a callback function as an argument.

let numbers = [1, 2, 3];

let doubled = numbers.map(function(num) {
  return num * 2;
});

Here, map() is a HOF because it accepts another function.





3️⃣ Custom Higher-Order Function Example
function greet(name) {
  return "Hello " + name;
}

function processUser(callback) {
  return callback("Vaish");
}

console.log(processUser(greet));

 processUser() is a Higher-Order Function because it takes greet as an argument.





4️⃣ Why Higher-Order Functions Are Important in JavaScript?

✔ Makes code clean and reusable

✔ Helps in functional programming

✔ Reduces repetition

✔ Improves readability

✔ Used heavily in async programming (callbacks, promises)