

#  Basic Level

---

### 1️⃣ What is destructuring in JavaScript?

Destructuring is a JavaScript feature introduced in ES6.
It allows unpacking values from arrays or properties from objects into variables.
It makes code shorter and more readable.
It avoids repetitive property access like `obj.property`.
Destructuring works for arrays and objects.
It improves clarity when handling structured data.

---

### 2️⃣ What is array destructuring and how does it work?

Array destructuring extracts values based on index position.
Variables are assigned according to order in array.
It uses square bracket syntax `[]`.

Example:

```js
const arr = [10, 20, 30];
const [a, b, c] = arr;
```

Here:

* `a = 10`
* `b = 20`
* `c = 30`

Order matters in array destructuring.
You can skip elements using commas.

---

### 3️⃣ What is object destructuring and how does it work?

Object destructuring extracts values based on property names.
It uses curly braces `{}`.
Variable names must match object property names.

Example:

```js
const person = { name: "John", age: 25 };
const { name, age } = person;
```

Here:

* `name = "John"`
* `age = 25`

Order does not matter in object destructuring.
Property names are important.

---

### 4️⃣ How do you assign default values in destructuring?

Default values are used when property or element is undefined.
You assign default using `=` inside destructuring.

Example (Array):

```js
const [a = 10] = [];
```

Example (Object):

```js
const { name = "Guest" } = {};
```

Default applies only if value is undefined.
It improves function safety and prevents errors.

---

### 5️⃣ What is the rest operator in destructuring?

The rest operator collects remaining elements into an array or object.
It is written using `...`.

Example (Array):

```js
const [a, ...rest] = [1,2,3,4];
```

Here:

* `a = 1`
* `rest = [2,3,4]`

Example (Object):

```js
const { name, ...others } = person;
```

It gathers remaining properties.
Must be last element in destructuring.

---

#  Intermediate & Advanced Level

---

### 6️⃣ How do you rename variables during object destructuring?

You can rename variables using `propertyName: newName` syntax.

Example:

```js
const person = { name: "John", age: 25 };
const { name: userName, age: userAge } = person;
```

Here:

* `userName = "John"`
* `userAge = 25`

Original object remains unchanged.
Useful when variable names conflict.

---

### 7️⃣ What is nested destructuring?

Nested destructuring extracts values from nested objects or arrays.

Example:

```js
const user = {
  name: "John",
  address: { city: "Delhi", pin: 12345 }
};

const { address: { city } } = user;
```

Here:

* `city = "Delhi"`

It allows direct access to deeply nested values.
Improves readability but should be used carefully.

---

### 8️⃣ How do you swap two variables using destructuring?

You can swap variables without temporary variable.

Example:

```js
let a = 10;
let b = 20;

[a, b] = [b, a];
```

After swap:

* `a = 20`
* `b = 10`

This is cleaner than using third variable.
It uses array destructuring internally.

---

### 9️⃣ How do you use destructuring in function parameters?

You can destructure directly inside function parameters.

Example (Object):

```js
function greet({ name, age }) {
  console.log(name, age);
}
```

Example (Array):

```js
function sum([a, b]) {
  return a + b;
}
```

This makes functions cleaner.
Very common in React and modern JS.

---

### 🔟 Output-based

```js
const [a, b, ...rest] = [1, 2, 3, 4, 5];
console.log(a);
console.log(b);
console.log(rest);
```

### Output:

```
1
2
[3, 4, 5]
```

### Explanation:

Array destructuring assigns by position.
`a` gets first value → 1.
`b` gets second value → 2.
`...rest` collects remaining elements → `[3,4,5]`.
Rest operator stores values in new array.


