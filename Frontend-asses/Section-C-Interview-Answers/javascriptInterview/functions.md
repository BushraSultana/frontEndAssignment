

#  Basic Level

---

### 1️⃣ What are the different ways to define a function in JavaScript?

JavaScript provides multiple ways to define functions:

* Function Declaration
* Function Expression
* Arrow Function
* Constructor Function
* IIFE (Immediately Invoked Function Expression)
* Method inside object

Each type has different behavior regarding hoisting and `this`.
Modern JavaScript commonly uses arrow functions and function expressions.
Choosing the right type depends on use case.

---

### 2️⃣ Difference between function declaration and function expression

Function declaration is defined using `function name(){}` syntax.
It is fully hoisted, so it can be called before definition.

Function expression assigns a function to a variable.
It is not fully hoisted (only variable is hoisted).
Calling before assignment causes error.
Function declarations are better for reusable logic.

---

### 3️⃣ What are arrow functions and how are they different?

Arrow functions were introduced in ES6.
They use shorter syntax: `() => {}`.
They do not have their own `this`.
They do not have `arguments` object.
They cannot be used as constructors.
They are best for callbacks and short functions.

---

### 4️⃣ Difference between parameters and arguments

Parameters are variables defined in function definition.
Arguments are actual values passed during function call.

Example:

```js
function add(a, b) { } // a, b = parameters
add(5, 10); // 5, 10 = arguments
```

Parameters receive values from arguments.
They act as placeholders inside function.

---

### 5️⃣ What are default parameters?

Default parameters assign default values if no argument is passed.

Example:

```js
function greet(name = "Guest") {
  return name;
}
```

If argument is undefined, default value is used.
Improves function flexibility.
Introduced in ES6.

---

#  Intermediate Level

---

### 6️⃣ What are rest parameters?

Rest parameters collect multiple arguments into an array.
They use `...` syntax.

Example:

```js
function sum(...nums) {
  return nums;
}
```

It must be last parameter.
Useful for dynamic number of inputs.
Returns a real array.

---

### 7️⃣ Spread operator vs rest parameters

Both use `...` syntax but work differently.

Rest → Collects multiple values into array.
Spread → Expands array/object into individual elements.

Example:

```js
let arr = [1,2,3];
console.log(...arr);
```

Rest is used in function parameters.
Spread is used in function calls or arrays.

---

### 8️⃣ What is an IIFE?

IIFE stands for Immediately Invoked Function Expression.
It runs immediately after being defined.

Example:

```js
(function(){
  console.log("Hello");
})();
```

Used to create private scope.
Prevents global variable pollution.
Common before ES6 modules.

---

### 9️⃣ What is a callback function?

A callback is a function passed as argument to another function.
It executes after some task is completed.

Example:

```js
function greet(name, callback) {
  callback(name);
}
```

Used in asynchronous programming.
Common in setTimeout, event listeners, APIs.

---

### 🔟 Function hoisting vs variable hoisting

Function declarations are fully hoisted with definition.
They can be called before declaration.

Variable hoisting only moves declaration.
Initialization happens during execution phase.
`var` becomes undefined.
`let/const` go into TDZ.

---

#  Advanced Level

---

### 1️⃣1️⃣ Hoisting: declaration vs expression vs arrow

Function declaration → Fully hoisted.
Function expression → Variable hoisted, function not initialized.
Arrow function → Same as function expression.

Example:

```js
test(); // works
function test(){}
```

Expressions cause TypeError if called early.
Arrow functions behave like expressions.

---

### 1️⃣2️⃣ What are higher-order functions?

Higher-order functions either:

* Take function as argument
* Return a function

Example:

```js
function greet(callback){
  callback();
}
```

Examples in JS: `map()`, `filter()`, `reduce()`.
They enable functional programming.
Improve reusability and abstraction.

---

### 1️⃣3️⃣ Arrow functions and this

Regular functions have their own `this`.
Value depends on how function is called.

Arrow functions do not bind `this`.
They inherit `this` from parent scope.
Called lexical `this`.
Useful in callbacks inside classes.

---

### 1️⃣4️⃣ What is arguments object?

`arguments` is array-like object inside regular functions.
It stores all passed arguments.

Example:

```js
function test(){
  console.log(arguments);
}
```

Arrow functions do not have `arguments`.
Instead, use rest parameters.

---

### 1️⃣5️⃣ Function currying

Currying transforms function with multiple arguments into nested functions.

Example:

```js
function add(a){
  return function(b){
    return a + b;
  }
}
```

Used in functional programming.
Helps create reusable functions.
Allows partial application.

---

#  Output Based

---

### 1️⃣6️⃣

```js
function sum(a, b = 5) {
return a + b;
}
console.log(sum(10));
console.log(sum(10, 20));
```

Output:

```
15
30
```

Explanation:
If second argument not provided, default 5 is used.
If provided, default is ignored.

---

### 1️⃣7️⃣

```js
function test(...args) {
console.log(args);
console.log(typeof args);
}
test(1, 2, 3, 4, 5);
```

Output:

```
[1, 2, 3, 4, 5]
object
```

Explanation:
Rest parameter collects arguments into array.
Arrays are objects in JavaScript.

---

### 1️⃣8️⃣

```js
(function() {
var a = 10;
console.log(a);
})();
console.log(a);
```

Output:

```
10
ReferenceError
```

Explanation:
`a` is inside IIFE scope.
Not accessible outside.

---

### 1️⃣9️⃣

```js
const multiply = (a, b) => a * b;
console.log(multiply(5, 3));
```

Output:

```
15
```

Explanation:
Arrow function returns product.
Implicit return used.

---

### 2️⃣0️⃣

```js
function outer() {
var x = 10;
function inner() {
console.log(x);
}
return inner;
}
var func = outer();
func();
```

Output:

```
10
```

Explanation:
Inner function remembers outer variable.
This is called closure.
`x` remains accessible even after outer finishes.

