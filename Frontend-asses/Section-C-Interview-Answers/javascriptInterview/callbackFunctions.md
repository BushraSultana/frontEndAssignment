

#  Basic Level

---

### 1️⃣ What is a callback function in JavaScript?

A callback function is a function passed as an argument to another function.
It is executed after the main function completes its task.
Callbacks allow functions to be more flexible and reusable.
They are commonly used in asynchronous operations.
Because functions are first-class citizens in JavaScript, they can be passed as values.
Callbacks are widely used in array methods, events, and APIs.

---

### 2️⃣ Why are callback functions used?

Callbacks are used to handle operations that take time.
They allow execution of code after a task finishes.
They help manage asynchronous behavior in JavaScript.
They make code reusable and modular.
They separate logic from execution flow.
Callbacks are essential in event handling and API requests.

---

### 3️⃣ How do you pass a function as a callback?

You pass the function name without parentheses.

Example:

```js
function greet(name) {
  console.log("Hello " + name);
}

function processUser(callback) {
  callback("Vaishnavi");
}

processUser(greet);
```

Here, `greet` is passed as a callback.
It gets executed inside `processUser`.

---

### 4️⃣ Difference between callback and regular function

A regular function is executed directly when called.
A callback function is passed to another function to be executed later.
Callbacks depend on another function for execution.
Regular functions can work independently.
Callbacks improve flexibility and dynamic behavior.

---

### 5️⃣ Give 3 examples of functions that accept callbacks

Common examples:

* `setTimeout()`
* `setInterval()`
* `addEventListener()`
* Array methods like `map()`, `filter()`, `forEach()`

These functions execute the callback after a certain condition or time.
They are core to asynchronous and event-driven programming.

---

# ✅ Intermediate Level

---

### 6️⃣ Synchronous vs Asynchronous callbacks

Synchronous callbacks execute immediately.
They block execution until complete.

Asynchronous callbacks execute later.
They do not block main thread.
They are placed in callback queue.
Examples: `map()` (sync), `setTimeout()` (async).

---

### 7️⃣ Synchronous callback with map()

`map()` executes callback immediately for each element.

Example:

```js
const numbers = [1,2,3];
const doubled = numbers.map(n => n * 2);
console.log(doubled);
```

The callback runs synchronously.
Each element is processed before moving forward.
Output: `[2,4,6]`.

---

### 8️⃣ Asynchronous callback with setTimeout()

`setTimeout()` delays execution.

Example:

```js
console.log("Start");
setTimeout(() => {
  console.log("Delayed");
}, 2000);
console.log("End");
```

Output:

```
Start
End
Delayed
```

The callback runs after delay.
JavaScript continues executing other code.

---

### 9️⃣ How do you pass arguments to a callback?

You pass arguments inside the function call.

Example:

```js
function calculate(a, b, callback) {
  callback(a, b);
}

calculate(5, 3, function(x, y) {
  console.log(x + y);
});
```

Arguments are passed from main function to callback.
This allows dynamic behavior.

---

### 🔟 Anonymous vs Named callback

Anonymous callback has no name.

Example:

```js
setTimeout(function() {
  console.log("Hello");
}, 1000);
```

Named callback has a function name.

Example:

```js
function greet() {
  console.log("Hello");
}
setTimeout(greet, 1000);
```

Named callbacks improve readability and debugging.

---

### 1️⃣1️⃣ Advantages of callbacks

They enable asynchronous programming.
They make code flexible.
They promote reusable logic.
They separate concerns.
They support event-driven programming.
They allow dynamic execution control.

---

### 1️⃣2️⃣ Callbacks in event handling

Event listeners use callbacks.

Example:

```js
button.addEventListener("click", function() {
  console.log("Clicked");
});
```

The callback runs when event occurs.
JavaScript waits for event trigger.
This is core to interactive web applications.

---

### 1️⃣3️⃣ Callbacks in array methods

Array methods take callbacks as argument.

Example:

```js
[1,2,3].forEach(function(n){
  console.log(n);
});
```

`map()` transforms elements.
`filter()` filters elements.
`reduce()` reduces to single value.
Callbacks define behavior for each element.

---

### 1️⃣4️⃣ What is callback hell?

Callback hell occurs when callbacks are nested deeply.
It makes code hard to read.
It reduces maintainability.
It increases debugging difficulty.
Common in asynchronous API calls.

Example:

```js
doSomething(function(){
  doAnother(function(){
    doMore(function(){
      console.log("Done");
    });
  });
});
```

---

### 1️⃣5️⃣ How to avoid callback hell?

Use Promises.
Use async/await.
Break code into smaller functions.
Use named functions.
Use modular design.
Modern JavaScript prefers async/await.

---

#  Advanced Level

---

### 1️⃣6️⃣ How callbacks enable asynchronous programming

JavaScript is single-threaded.
Callbacks allow non-blocking behavior.
Tasks like API calls run in background.
When complete, callback executes.
This allows UI to remain responsive.
Core concept behind event-driven architecture.

---

### 1️⃣7️⃣ Relationship between callbacks and event loop

Asynchronous callbacks go to Web APIs.
After completion, they move to callback queue.
Event loop checks call stack.
If stack empty, callback is pushed to stack.
Then callback executes.
Event loop manages asynchronous flow.

---

### 1️⃣8️⃣ Error-first callbacks in Node.js

Node.js uses error-first pattern.

Example:

```js
fs.readFile("file.txt", function(err, data){
  if(err) {
    console.log("Error:", err);
  } else {
    console.log(data);
  }
});
```

First parameter is error.
Second parameter is result.
Ensures proper error handling.

---

### 1️⃣9️⃣ Limitations of callbacks vs Promises

Callbacks cause nesting issues.
Hard to handle multiple async operations.
Error handling becomes messy.
No built-in chaining.
Promises provide cleaner syntax.
Async/await improves readability.

---

### 2️⃣0️⃣ Output-based

```js
function processData(data, callback) {
console.log("Processing:", data);
callback(data * 2);
}

processData(5, function(result) {
console.log("Result:", result);
});
```

Output:

```
Processing: 5
Result: 10
```

Explanation:
Main function logs "Processing: 5".
Then callback executes with `data * 2`.
5 × 2 = 10.
Callback prints result.


