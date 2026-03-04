1. variables

Here are your **complete assignment answers for C.4 Variables (var, let, const)**
Each answer contains **minimum 5+ lines**, with proper explanation and key points.

---

#  Basic Level

---

### 1️⃣ What are the different ways to declare variables in JavaScript?

In JavaScript, variables can be declared using:

* `var`
* `let`
* `const`

`var` was used before ES6 (ES2015).
`let` and `const` were introduced in ES6 to fix issues with `var`.
Each keyword differs in scope, reassignment, and hoisting behavior.
Modern JavaScript mostly uses `let` and `const`.

---

### 2️⃣ What is the difference between var, let, and const?

`var` has **function scope**, while `let` and `const` have **block scope**.
`var` can be redeclared and reassigned.
`let` can be reassigned but not redeclared in the same scope.
`const` cannot be reassigned after initialization.
`var` is hoisted and initialized with `undefined`.
`let` and `const` are hoisted but stay in Temporal Dead Zone.

---

### 3️⃣ Can you reassign a variable declared with const?

No, you cannot reassign a `const` variable.
It must be initialized at the time of declaration.
If you try to reassign, it throws a TypeError.

Example:

```js
const x = 10;
x = 20; // Error
```

However, if `const` holds an object or array, its properties can be modified.

---

### 4️⃣ What is the scope of var, let, and const?

`var` → Function scope.
It ignores block boundaries like `{}`.

`let` → Block scope.
`const` → Block scope.

Block scope means variable exists only inside `{}`.
Function scope means variable exists throughout function.

---

### 5️⃣ What happens if you declare a variable without var, let, or const?

It becomes a **global variable** (in non-strict mode).
It attaches to the global object (`window` in browsers).
This can cause accidental overwriting.
It creates security and debugging problems.
In strict mode, it throws an error.

Always declare variables properly.

---

#  Intermediate Level

---

### 6️⃣ What is the Temporal Dead Zone (TDZ)?

TDZ is the time between variable hoisting and initialization.
It applies to `let` and `const`.
Accessing variable in TDZ throws ReferenceError.

Example:

```js
console.log(a); // Error
let a = 5;
```

Though hoisted, they are not initialized like `var`.
TDZ prevents accidental early access.

---

### 7️⃣ Block scope vs Function scope

Block scope: Variable exists only inside `{}`.
Example:

```js
if(true){
  let x = 10;
}
console.log(x); // Error
```

Function scope: Variable exists throughout function.

```js
function test(){
  var y = 20;
}
console.log(y); // Error
```

`let` and `const` use block scope.
`var` uses function scope.

---

### 8️⃣ Why is var not recommended?

`var` ignores block scope.
It allows redeclaration.
It causes scope leakage.
It can create unexpected bugs in loops.
Hoisting behavior can confuse developers.
Modern JS recommends `let` and `const`.

---

### 9️⃣ Can you declare const without initialization?

No.
`const` must be initialized immediately.

Example:

```js
const x; // SyntaxError
```

This is because `const` must always hold a value.
It ensures immutability of reference.

---

### 🔟 Difference between let and const in reassignment

`let` allows reassignment:

```js
let x = 5;
x = 10; // Allowed
```

`const` does not allow reassignment:

```js
const y = 5;
y = 10; // Error
```

Both are block scoped.
Use `const` when value should not change.

---

#  Advanced Level

---

### 1️⃣1️⃣ Output-based (var)

```js
var x = 10;
if (true) {
var x = 20;
console.log(x);
}
console.log(x);
```

Output:

```
20
20
```

Explanation:
`var` is function-scoped.
The inner `x` overwrites outer `x`.
Both refer to same variable.

---

### 1️⃣2️⃣ Output-based (let)

```js
let a = 10;
if (true) {
let a = 20;
console.log(a);
}
console.log(a);
```

Output:

```
20
10
```

Explanation:
`let` is block-scoped.
Inner `a` is different variable.
Outer `a` remains unchanged.

---

### 1️⃣3️⃣ Output-based (const array)

```js
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);
arr = [5, 6, 7];
console.log(arr);
```

Output:

```
[1, 2, 3, 4]
TypeError
```

Explanation:
You can modify array contents.
But you cannot reassign the variable.
`const` protects reference, not internal data.

---

### 1️⃣4️⃣ Explain variable shadowing

Variable shadowing occurs when inner variable has same name as outer variable.

Example:

```js
let x = 10;
function test(){
  let x = 20;
  console.log(x);
}
```

Inner `x` shadows outer `x`.
Shadowing works with block scope.
Illegal shadowing happens when `var` conflicts with `let/const`.

---

### 1️⃣5️⃣ Best practices for var, let, and const

Always use `const` by default.
Use `let` when value needs reassignment.
Avoid using `var`.
Never declare variables without keywords.
Keep variables in smallest possible scope.
Enable strict mode to avoid accidental globals.
Write clean and predictable code.


