

#  1️⃣

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

###  Output:

```
3
3
3
```

### Explanation:

* `var` is function-scoped, not block-scoped.
* The loop finishes first (`i` becomes 3).
* `setTimeout` callbacks execute after 1 second.
* All callbacks reference the same `i`.
* At execution time, `i = 3`.
* Therefore, 3 is printed three times.

---

#  2️⃣

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

###  Output:

```
0
1
2
```

### Explanation:

* `let` is block-scoped.
* Each loop iteration creates a new `i`.
* Each callback closes over its own `i`.
* After 1 second, values are preserved.
* Hence, 0, 1, 2 are printed.

---

#  3️⃣

```js
const arr = [1, 2, 3];
arr[10] = 10;
console.log(arr.length);
console.log(arr[5]);
```

###  Output:

```
11
undefined
```

### Explanation:

* Assigning to index 10 creates empty slots.
* Array length becomes highest index + 1 → 11.
* Index 5 was never assigned.
* Accessing it returns `undefined`.
* These are called sparse arrays.

---

#  4️⃣

```js
console.log([] + []);
console.log([] + {});
console.log({} + []);
console.log({} + {});
```

###  Output:

```
""
"[object Object]"
"[object Object]"
"[object Object][object Object]"
```

### Explanation:

* `+` triggers type coercion.
* Arrays convert to empty string `""`.
* Objects convert to `"[object Object]"`.
* Concatenation happens as strings.
* JavaScript coerces non-primitives into strings here.

---

#  5️⃣

```js
console.log(+"10");
console.log(+"abc");
console.log(!!"");
console.log(!!"hello");
```

###  Output:

```
10
NaN
false
true
```

### Explanation:

* `+"10"` converts string to number → 10.
* `+"abc"` cannot convert → NaN.
* `!!""` converts empty string to boolean → false.
* `!!"hello"` converts non-empty string → true.
* Double `!!` forces boolean conversion.

---

#  6️⃣

```js
const obj = {
  a: 1,
  b: 2,
  a: 3
};
console.log(obj);
```

###  Output:

```
{ a: 3, b: 2 }
```

### Explanation:

* Object keys must be unique.
* Later duplicate key overwrites earlier one.
* `a: 3` replaces `a: 1`.
* Final object keeps last value.
* JavaScript does not throw error.

---

#  7️⃣

```js
let a = [1, 2, 3];
let b = a;
b.push(4);
console.log(a);
console.log(b);
```

###  Output:

```
[1, 2, 3, 4]
[1, 2, 3, 4]
```

### Explanation:

* Arrays are reference types.
* `b = a` copies reference, not value.
* Both variables point to same array.
* Pushing into `b` affects `a`.
* Both print same updated array.

---

#  8️⃣

```js
function test() {
  console.log(arguments);
}
test(1, 2, 3);
```

###  Output:

```
[Arguments] { '0': 1, '1': 2, '2': 3 }
```

### Explanation:

* `arguments` is array-like object.
* It stores all passed arguments.
* Index-based access possible.
* Not a real array.
* Exists only in regular functions.

---

#  9️⃣

```js
const arr = [1, 2, 3];
const [a, b, c, d = 10] = arr;
console.log(d);
```

###  Output:

```
10
```

### Explanation:

* Array has only 3 elements.
* `d` gets no value from array.
* Default value 10 is assigned.
* Default applies only if value is undefined.

---

#  🔟

```js
const obj = { x: 1, y: 2 };
const { x: a, y: b } = obj;
console.log(a);
console.log(b);
console.log(x);
```

###  Output:

```
1
2
ReferenceError
```

### Explanation:

* `x` is renamed to `a`.
* `y` is renamed to `b`.
* No variable named `x` exists.
* Accessing `x` throws ReferenceError.

---

#  1️⃣1️⃣

```js
const nums = [1, 2, 3];
nums[10] = 10;
const doubled = nums.map(x => x * 2);
console.log(doubled);
```

###  Output:

```
[2, 4, 6, <7 empty items>, 20]
```

### Explanation:

* Sparse array created.
* map() skips empty slots.
* Empty slots remain empty.
* Index 10 → 10*2 = 20.
* Result keeps same length.

---

#  1️⃣2️⃣

```js
function outer() {
  let x = 10;
  return function inner() {
    console.log(x);
    let x = 20;
  };
}
outer()();
```

###  Output:

```
ReferenceError
```

### Explanation:

* Inner function declares `let x`.
* It shadows outer `x`.
* Accessing `x` before declaration.
* This is Temporal Dead Zone.
* Hence ReferenceError.

---

#  1️⃣3️⃣

```js
console.log(typeof typeof 1);
```

###  Output:

```
"string"
```

### Explanation:

* `typeof 1` → "number".
* `typeof "number"` → "string".
* Because typeof always returns string.

---

#  1️⃣4️⃣

```js
const arr = [1, 2, 3];
const [a, , c] = arr;
console.log(a, c);
```

###  Output:

```
1 3
```

### Explanation:

* First element → a = 1.
* Second element skipped.
* Third element → c = 3.
* Comma skips index.

---

#  1️⃣5️⃣

```js
function test(a, b = a * 2) {
  console.log(a, b);
}
test(5);
test(5, 10);
```

###  Output:

```
5 10
5 10
```

### Explanation:

* First call → b = 5*2 = 10.
* Second call → b explicitly provided as 10.
* Default used only if argument undefined.
* Both print 5 10.

