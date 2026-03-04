

#  Basic Level

---

### 1️⃣ What is hoisting in JavaScript?

Hoisting is JavaScript’s default behavior of moving declarations to the top of their scope before code execution.
It happens during the **creation phase** of execution.
Only declarations are hoisted, not initializations.
This means variables and functions can be used before they are declared in code.
However, behavior differs for `var`, `let`, `const`, and functions.
Hoisting is possible because JavaScript has a compilation phase before execution.

---

### 2️⃣ Which declarations are hoisted in JavaScript?

The following are hoisted:

* `var` variable declarations
* Function declarations
* `let` and `const` declarations (but differently)
* Class declarations

Function declarations are fully hoisted with their definitions.
Variables declared with `var` are hoisted and initialized with `undefined`.
`let`, `const`, and classes are hoisted but placed in Temporal Dead Zone.

---

### 3️⃣ Are variables declared with let and const hoisted?

Yes, they are hoisted.
But unlike `var`, they are not initialized immediately.
They remain in the **Temporal Dead Zone (TDZ)** until execution reaches their declaration.
Accessing them before declaration causes a ReferenceError.
This behavior prevents accidental early usage.
So technically hoisted, but not usable before declaration.

---

### 4️⃣ What value is assigned to hoisted var variables before initialization?

When `var` variables are hoisted, they are automatically initialized with `undefined`.

Example:

```js
console.log(a); // undefined
var a = 5;
```

During creation phase, memory is allocated and assigned `undefined`.
During execution phase, value 5 is assigned.
That is why no error occurs, but value is undefined initially.

---

### 5️⃣ Difference between hoisting of var and let/const

`var` is hoisted and initialized with `undefined`.
`let` and `const` are hoisted but not initialized.
`var` allows access before declaration (returns undefined).
`let` and `const` throw ReferenceError if accessed early.
This difference exists because of Temporal Dead Zone.
`let` and `const` provide safer behavior.

---

#  Intermediate Level

---

### 6️⃣ Explain creation phase and execution phase

JavaScript runs in two phases:

**1. Creation Phase**

* Memory is allocated for variables and functions.
* `var` is set to undefined.
* Function declarations are stored fully.
* `let` and `const` are hoisted but not initialized.

**2. Execution Phase**

* Code runs line by line.
* Variables get assigned values.
* Functions execute when called.

Hoisting happens during creation phase.

---

### 7️⃣ What is Temporal Dead Zone (TDZ)?

TDZ is the time between hoisting and initialization of `let` and `const`.
During TDZ, accessing the variable causes ReferenceError.

Example:

```js
console.log(x); // Error
let x = 5;
```

TDZ improves code safety.
It ensures variables are declared before use.
TDZ ends when execution reaches declaration line.

---

### 8️⃣ Function declarations vs function expressions hoisting

Function declarations are fully hoisted.
You can call them before they appear in code.

Example:

```js
test();
function test() {}
```

Function expressions are treated like variables.
If declared using `var`, only variable is hoisted (undefined).
If using `let/const`, they stay in TDZ.

---

### 9️⃣ Are arrow functions hoisted?

Arrow functions behave like function expressions.
They are not fully hoisted.
If declared with `var`, variable is hoisted as undefined.
If declared with `let/const`, they are in TDZ.
You cannot call arrow function before declaration.

---

### 🔟 Hoisting behavior of class declarations

Classes are hoisted but placed in TDZ.
You cannot access class before declaration.

Example:

```js
const obj = new Person(); // Error
class Person {}
```

Unlike function declarations, classes are not fully initialized during creation phase.
Accessing before declaration causes ReferenceError.

---

#  Advanced Level – Output Based

---

### 1️⃣1️⃣

```js
console.log(a);
var a = 5;
console.log(a);
```

Output:

```
undefined
5
```

Explanation:
`var a` is hoisted and initialized with undefined.
First console prints undefined.
Then value 5 is assigned.
Second console prints 5.

---

### 1️⃣2️⃣

```js
console.log(b);
let b = 10;
```

Output:

```
ReferenceError
```

Explanation:
`let b` is hoisted but not initialized.
It is in TDZ.
Accessing before declaration throws error.

---

### 1️⃣3️⃣

```js
test();
function test() {
console.log("Function Declaration");
}
```

Output:

```
Function Declaration
```

Explanation:
Function declarations are fully hoisted.
They are stored in memory during creation phase.
So calling before definition works.

---

### 1️⃣4️⃣

```js
test();
var test = function() {
console.log("Function Expression");
}
```

Output:

```
TypeError: test is not a function
```

Explanation:
`var test` is hoisted as undefined.
During call, test = undefined.
Undefined is not callable.
Hence TypeError.

---

### 1️⃣5️⃣

```js
var x = 10;
function foo() {
console.log(x);
var x = 20;
console.log(x);
}
foo();
```

Output:

```
undefined
20
```

Explanation:
Inside function, `var x` is hoisted.
It shadows global x.
Initially undefined.
Then assigned 20.

---

### 1️⃣6️⃣

```js
function test() {
console.log(a);
console.log(b);
var a = 10;
let b = 20;
}
test();
```

Output:

```
undefined
ReferenceError
```

Explanation:
`var a` hoisted as undefined.
`let b` is in TDZ.
Accessing b throws error.

---

### 1️⃣7️⃣

```js
var a = 10;
{
console.log(a);
let a = 20;
}
```

Output:

```
ReferenceError
```

Explanation:
Block has `let a`.
It shadows outer `a`.
Before declaration, it is in TDZ.
Accessing causes error.

---

### 1️⃣8️⃣

```js
console.log(typeof myFunc);
var myFunc = function() {};
console.log(typeof myFunc);
```

Output:

```
undefined
function
```

Explanation:
`var myFunc` is hoisted as undefined.
typeof undefined → "undefined".
After assignment, it becomes function.

---

### 1️⃣9️⃣

```js
foo();
var foo = function() {
console.log("First");
}
foo();
function foo() {
console.log("Second");
}
foo();
```

Output:

```
Second
First
First
```

Explanation:
Function declaration is hoisted first.
So first call prints "Second".
Then variable assignment overrides it.
Remaining calls print "First".

---

### 2️⃣0️⃣ Hoisting Explanation

```js
var x = 1;
function outer() {
console.log(x);
var x = 2;
function inner() {
console.log(x);
var x = 3;
console.log(x);
}
inner();
console.log(x);
}
outer();
```

Output:

```
undefined
undefined
3
2
```

Explanation:

Inside `outer`, `var x` is hoisted → initialized as undefined.
So first console prints undefined.

Inside `inner`, `var x` is hoisted → undefined.
First inner console prints undefined.
Then x = 3 → prints 3.

After inner finishes, outer x is 2 → prints 2.

This happens due to variable shadowing and hoisting at each function scope.


