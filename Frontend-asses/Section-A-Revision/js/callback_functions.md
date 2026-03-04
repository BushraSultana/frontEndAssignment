1️⃣ What is a Callback Function?

A callback function is a function that is passed as an argument to another function and is executed later.

 Why it is used?

To run code after another task completes

To handle asynchronous operations

To make code modular and reusable


2️⃣ Synchronous vs Asynchronous Callbacks

| Synchronous Callback            | Asynchronous Callback                      |
| ------------------------------- | ------------------------------------------ |
| Runs immediately                | Runs later                                 |
| Blocks next line until finished | Does not block execution                   |
| Example: `array.map()`          | Example: `setTimeout()`                    |
| Execution is sequential         | Execution depends on event/task completion |





3️⃣ How to Pass Arguments to a Callback Function?

You pass arguments through the parent function.

function processUser(name, callback) {
  callback(name);
}

function greet(user) {
  console.log("Hello " + user);
}

processUser("Vaish", greet);

 Here, "Vaish" is passed to the callback.



 

4️⃣ 3 Real-World Examples of Callbacks

setTimeout()

setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);

Event Listeners

button.addEventListener("click", function() {
  console.log("Button clicked");
});

Array Methods

[1,2,3].forEach(num => console.log(num));