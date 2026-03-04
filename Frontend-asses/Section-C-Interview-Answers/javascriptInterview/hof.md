
#  Basic Level

---

### 1️⃣ What is a higher-order function in JavaScript?

A higher-order function is a function that either:

* Takes another function as an argument, or
* Returns a function as its result.

This is possible because functions are treated as values in JavaScript.
Higher-order functions enable abstraction and reusable logic.
They are heavily used in array methods and asynchronous programming.
Examples include `map()`, `filter()`, and `reduce()`.

---

### 2️⃣ What does it mean that functions are first-class citizens?

In JavaScript, functions are first-class citizens.
This means functions can be:

* Assigned to variables
* Passed as arguments
* Returned from other functions
* Stored inside objects or arrays

Because functions behave like regular values, JavaScript supports powerful patterns like callbacks and closures.
This feature enables higher-order functions.

---

### 3️⃣ How does JavaScript enable higher-order functions?

JavaScript treats functions as objects.
Functions can be stored in variables.
They can be passed to other functions as arguments.
They can be returned from other functions.
Because of this flexibility, JavaScript naturally supports higher-order functions.
This is a core feature of the language design.

---

### 4️⃣ Give 3 examples of built-in higher-order functions

Common built-in higher-order functions include:

1. `map()` – Transforms each element in an array
2. `filter()` – Filters elements based on condition
3. `reduce()` – Reduces array to single value

These functions take callback functions as arguments.
They simplify array processing.
They improve readability and reduce loops.

---

### 5️⃣ Can a function return another function? Example

Yes, a function can return another function.

Example:

```js
function greet(message) {
  return function(name) {
    return message + " " + name;
  };
}
```

Here, outer function returns inner function.
This creates a closure.
Returned function remembers outer variable.

---

#  Intermediate Level

---

### 6️⃣ How is map() a higher-order function?

`map()` takes a callback function as argument.
It applies the function to each element in array.
It returns a new transformed array.

Example:

```js
[1,2,3].map(n => n * 2);
```

Since it accepts a function, it is a higher-order function.
It does not modify original array.

---

### 7️⃣ How is filter() a higher-order function?

`filter()` takes a callback function as parameter.
The callback returns true or false.
Only elements that return true are included.

Example:

```js
[1,2,3,4].filter(n => n % 2 === 0);
```

It returns a new filtered array.
Because it accepts a function, it is higher-order.

---

### 8️⃣ How is reduce() a higher-order function?

`reduce()` takes a callback function and accumulator value.
It processes array elements one by one.
It reduces them into a single value.

Example:

```js
[1,2,3].reduce((sum, n) => sum + n, 0);
```

The callback defines how reduction happens.
Since it accepts a function, it is higher-order.

---

### 9️⃣ Difference between higher-order and regular function

A regular function performs a direct task.
It does not take or return another function.

A higher-order function works with other functions.
It abstracts behavior using callbacks.
Higher-order functions are more flexible and reusable.
They promote functional programming style.

---

### 🔟 Higher-order function that executes a function twice

Example:

```js
function executeTwice(fn) {
  fn();
  fn();
}
```

This function takes another function as parameter.
It calls it two times.
This demonstrates higher-order behavior.
Useful in reusable execution patterns.

---

#  Advanced Level

---

### 1️⃣1️⃣ What is function composition?

Function composition means combining multiple functions.
The output of one function becomes input of another.

Example:

```js
const add = x => x + 2;
const multiply = x => x * 3;
```

Composition allows chaining transformations.
Higher-order functions enable this by returning functions.
It improves modularity and readability.

---

### 1️⃣2️⃣ Benefits of higher-order functions

They improve code reusability.
They reduce repetition.
They make code more readable.
They support functional programming.
They allow abstraction of logic.
They simplify array manipulation.

---

### 1️⃣3️⃣ How do higher-order functions improve reusability?

Logic can be passed as a function instead of rewriting it.
Common structure remains same, behavior changes.

Example:

```js
function operate(a, b, fn) {
  return fn(a, b);
}
```

Only operation changes.
Structure remains reusable.
Reduces duplication.

---

### 1️⃣4️⃣ Relationship with functional programming

Functional programming treats functions as primary building blocks.
Higher-order functions are core concept of FP.
They avoid mutable state.
They promote pure functions.
Methods like map, filter, reduce are FP principles.
JavaScript supports FP due to first-class functions.

---

### 1️⃣5️⃣ Higher-order function returning a function (closure)

Example:

```js
function counter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
```

Outer function returns inner function.
Inner function remembers outer variable.
This is closure.
State persists across calls.

---

#  Output Based

---

### 1️⃣6️⃣

```js
function higherOrder(fn) {
fn();
fn();
}
higherOrder(function() { console.log("Hello"); });
```

Output:

```
Hello
Hello
```

Explanation:
Callback function executes twice.

---

### 1️⃣7️⃣

```js
const double = multiplier(2);
console.log(double(5));
```

Output:

```
10
```

Explanation:
Multiplier returns function.
5 × 2 = 10.

---

### 1️⃣8️⃣

```js
const doubled = numbers.map(function(n) { return n * 2; });
console.log(doubled);
```

Output:

```
[2, 4, 6]
```

Explanation:
Each number multiplied by 2.

---

### 1️⃣9️⃣

```js
const result = operate(5, 3, function(x, y) { return x + y; });
console.log(result);
```

Output:

```
8
```

Explanation:
Operation function adds 5 + 3.

---

### 2️⃣0️⃣

```js
console.log(counter());
console.log(counter());
console.log(counter());
```

Output:

```
1
2
3
```

Explanation:
Closure keeps track of count.
Value persists between calls.


