

#  Basic Level

---

### 1️⃣ What are objects in JavaScript and how do you create them?

Objects are collections of key-value pairs.
They are used to store structured data.
Keys are called properties, and values can be any data type.
Objects allow grouping related data and behavior together.

You can create objects using:

* Object literal `{}`
* `new Object()`
* Constructor functions
* Classes

Objects are reference types in JavaScript.

---

### 2️⃣ Dot notation vs Bracket notation

Dot notation accesses properties using `object.property`.
Example:

```js
person.name;
```

Bracket notation uses `object["property"]`.
Example:

```js
person["name"];
```

Bracket notation allows dynamic property names.
Dot notation is simpler and cleaner.
Bracket notation is required when property name has spaces or variables.

---

### 3️⃣ How to add, modify, and delete properties

Add property:

```js
obj.age = 25;
```

Modify property:

```js
obj.age = 30;
```

Delete property:

```js
delete obj.age;
```

Objects are mutable.
Changes affect original object.

---

### 4️⃣ What is the delete operator?

The `delete` operator removes a property from an object.
It does not delete variables declared with `var`, `let`, or `const`.
It returns `true` if deletion is successful.
After deletion, property becomes undefined when accessed.
It affects object structure directly.

---

### 5️⃣ What is the this keyword in object methods?

`this` refers to the object that calls the method.
It gives access to object properties.

Example:

```js
const person = {
  name: "John",
  greet() {
    console.log(this.name);
  }
};
```

Here, `this.name` refers to `person.name`.
Value of `this` depends on how function is called.

---

#  Intermediate Level

---

### 6️⃣ Different ways to create objects

1. Object literal:

```js
const obj = { name: "John" };
```

2. Constructor function:

```js
function Person(name) {
  this.name = name;
}
```

3. Object.create():

```js
const obj = Object.create(null);
```

4. ES6 Class:

```js
class Person {}
```

Each method has different use cases and prototype behavior.

---

### 7️⃣ What is object destructuring?

Destructuring extracts properties into variables.

Example:

```js
const person = { name: "John", age: 25 };
const { name, age } = person;
```

It simplifies code.
Supports default values.
Supports renaming variables.
Very useful in modern JavaScript.

---

### 8️⃣ Shallow copy vs Deep copy

Shallow copy copies top-level properties only.
Nested objects are copied by reference.

Deep copy copies everything recursively.
Changes in copied object do not affect original.

Spread operator `{...obj}` creates shallow copy.
Deep copy requires JSON methods or structuredClone().

---

### 9️⃣ Object.keys(), Object.values(), Object.entries()

`Object.keys(obj)` returns array of keys.
`Object.values(obj)` returns array of values.
`Object.entries(obj)` returns key-value pairs as arrays.

Example:

```js
Object.keys({a:1,b:2}); // ["a","b"]
```

These methods are useful for iteration.

---

### 🔟 How to check if property exists

1. Using `in` operator:

```js
"name" in obj;
```

2. Using `hasOwnProperty()`:

```js
obj.hasOwnProperty("name");
```

3. Check undefined:

```js
obj.name !== undefined;
```

Best practice: use `hasOwnProperty()`.

---

#  Advanced Level – Output Based

---

### 1️⃣1️⃣

```js
const obj = {
name: "John",
age: 30
};
delete obj.age;
console.log(obj);
```

Output:

```
{ name: "John" }
```

Explanation:
`delete` removes `age` property.
Object now contains only name.

---

### 1️⃣2️⃣

```js
const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123;
a[c] = 456;
console.log(a[b]);
```

Output:

```
456
```

Explanation:
Objects used as keys are converted to string "[object Object]".
Both b and c become same key.
Second assignment overwrites first.

---

### 1️⃣3️⃣

```js
const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(a);
console.log(rest);
```

Output:

```
1
{ b: 2, c: 3 }
```

Explanation:
`a` is extracted.
Remaining properties stored in rest object.

---

### 1️⃣4️⃣

```js
const person = {
name: "Alice",
greet: function() {
console.log(this.name);
}
};
const greet = person.greet;
greet();
```

Output:

```
undefined
```

Explanation:
`this` depends on call context.
Function called without object reference.
`this` becomes global (or undefined in strict mode).

---

### 1️⃣5️⃣

```js
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };
obj2.b.c = 3;

console.log(obj1.b.c);
console.log(obj2.b.c);
```

Output:

```
3
3
```

Explanation:
Spread creates shallow copy.
Nested object `b` is shared reference.
Changing obj2 affects obj1.


