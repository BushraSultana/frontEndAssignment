

#  Basic Level

---

### 1️⃣ What are the primitive data types in JavaScript?

Primitive data types are basic data types that store single values.
They are immutable, meaning their values cannot be changed directly.
They are stored by value in memory.

The 7 primitive data types are:

* String
* Number
* BigInt
* Boolean
* Undefined
* Null
* Symbol

Each primitive represents a simple value and does not have methods directly attached (except through wrapper objects).

---

### 2️⃣ What are the reference data types in JavaScript?

Reference data types store collections of values or complex entities.
They are stored by reference in memory.
When copied, only the reference (memory address) is copied.

Common reference types include:

* Object
* Array
* Function
* Date
* RegExp
* Map and Set

Changes made to one reference affect all variables pointing to it.

---

### 3️⃣ What is the typeof operator?

`typeof` is an operator used to check the type of a variable.
It returns a string indicating the data type.

Example:

```js
typeof 10;        // "number"
typeof "hello";   // "string"
typeof true;      // "boolean"
```

It is commonly used for debugging and type checking.
However, it has some known quirks (like `typeof null`).

---

### 4️⃣ Difference between null and undefined

`undefined` means a variable has been declared but not assigned a value.
`null` represents an intentional absence of value.

Example:

```js
let a;
console.log(a); // undefined

let b = null;
```

`undefined` is automatically assigned by JavaScript.
`null` is manually assigned by developer.
`typeof null` returns `"object"` (historical bug).

---

### 5️⃣ What is NaN and how to check it?

NaN stands for "Not a Number".
It represents invalid numeric operations.

Example:

```js
0 / 0;        // NaN
parseInt("abc"); // NaN
```

To check for NaN:

```js
Number.isNaN(value);
```

`NaN === NaN` is false.
Use `Number.isNaN()` for accurate checking.

---

#  Intermediate & Advanced Level

---

### 6️⃣ What is type coercion?

Type coercion is automatic or manual conversion of one data type into another.

There are two types:

1. Implicit coercion (automatic)
   Example:

```js
"5" + 1; // "51"
```

2. Explicit coercion (manual)
   Example:

```js
Number("5"); // 5
String(10);  // "10"
```

Implicit coercion happens with operators like `+`, `==`.
Explicit coercion uses functions like `Number()`, `String()`, `Boolean()`.

---

### 7️⃣ Difference between == and ===

`==` checks value only (loose equality).
It performs type coercion before comparison.

Example:

```js
1 == "1"; // true
```

`===` checks both value and type (strict equality).
No type conversion happens.

Example:

```js
1 === "1"; // false
```

Best practice: Always use `===`.

---

### 8️⃣ Truthy and falsy values

Truthy values evaluate to true in Boolean context.
Falsy values evaluate to false.

All falsy values in JavaScript:

* false
* 0
* -0
* 0n (BigInt zero)
* "" (empty string)
* null
* undefined
* NaN

Everything else is truthy.

---

#  Output Based

---

### 9️⃣

```js
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof {});
```

### Output:

```
object
undefined
number
object
object
```

### Explanation:

* `typeof null` → "object" (JavaScript bug)
* `typeof undefined` → "undefined"
* `typeof NaN` → "number"
* Arrays are objects → "object"
* Objects → "object"

---

### 🔟

```js
console.log(1 == "1");
console.log(1 === "1");
console.log(null == undefined);
console.log(null === undefined);
console.log(0 == false);
console.log(0 === false);
```

### Output:

```
true
false
true
false
true
false
```

### Explanation:

1 == "1" → true (type coercion)
1 === "1" → false (different types)

null == undefined → true (special rule)
null === undefined → false (different types)

0 == false → true (coercion)
0 === false → false (number vs boolean)


