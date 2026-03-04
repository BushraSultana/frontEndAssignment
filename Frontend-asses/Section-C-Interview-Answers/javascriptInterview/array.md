

#  Basic Level

---

### 1️⃣ What is an array and how do you create it?

An array is a special object used to store multiple values in a single variable.
It stores elements in indexed positions starting from 0.
Arrays can store mixed data types (numbers, strings, objects, etc.).
They are ordered collections.

You can create arrays using:

```js
const arr = [1, 2, 3];
```

Or:

```js
const arr = new Array(1, 2, 3);
```

Array literals are preferred in modern JavaScript.

---

### 2️⃣ Difference between map() and forEach()

`map()` returns a new transformed array.
`forEach()` does not return anything (returns undefined).
`map()` is used when transformation is needed.
`forEach()` is used for side effects like logging.
`map()` does not modify original array.
Both iterate over each element.

---

### 3️⃣ What does filter() do?

`filter()` creates a new array with elements that pass a condition.
It takes a callback that returns true or false.
Only elements returning true are included.
It does not modify original array.
It is useful for selecting specific data.

Example:

```js
[1,2,3,4].filter(x => x > 2);
```

---

### 4️⃣ What is reduce() and how does it work?

`reduce()` processes array elements into a single value.
It takes a callback and initial value.
The callback receives accumulator and current value.
It loops through array and updates accumulator.
Final result is returned.

Example:

```js
[1,2,3].reduce((sum, n) => sum + n, 0);
```

---

### 5️⃣ Difference between push() and pop()

`push()` adds element to end of array.
It modifies original array.
Returns new length of array.

`pop()` removes last element.
Returns removed element.
Also modifies original array.

Both work at end of array.

---

# ✅ Intermediate Level

---

### 6️⃣ Explain map() with example. Does it modify original?

`map()` creates a new array by transforming each element.
It takes a callback function.
It does not modify original array.
It returns a new array of same length.

Example:

```js
const nums = [1,2,3];
const doubled = nums.map(n => n * 2);
```

Output: `[2,4,6]`
Original array remains `[1,2,3]`.

---

### 7️⃣ Explain filter() with example

`filter()` returns a new array containing only elements that pass condition.
It takes a callback returning boolean.
It does not change original array.
Result length may be smaller.

Example:

```js
const nums = [1,2,3,4];
const even = nums.filter(n => n % 2 === 0);
```

Output: `[2,4]`.

---

### 8️⃣ Explain reduce() in detail

`reduce()` reduces array to a single value.
It takes two parameters: callback and initial value.

Callback parameters:

* Accumulator (stores result)
* Current value (current element)

Example:

```js
[1,2,3].reduce((acc, curr) => acc + curr, 0);
```

Iteration:
0+1 → 1
1+2 → 3
3+3 → 6

Final result: 6.

---

### 9️⃣ How to chain map(), filter(), reduce()

You can chain them because each returns an array (except reduce).

Example:

```js
const result = [1,2,3,4,5]
.map(x => x * 2)
.filter(x => x > 5)
.reduce((acc, curr) => acc + curr, 0);
```

First transform → then filter → then reduce.
Chaining improves readability.
No need for intermediate variables.

---

### 🔟 Difference between map() and reduce()

`map()` transforms each element individually.
It returns array of same length.

`reduce()` combines elements into single value.
It returns single output (number, object, etc.).

Use map when transformation needed.
Use reduce for aggregation.

---

#  Advanced Level

---

### 1️⃣1️⃣ Polyfill for map()

```js
Array.prototype.myMap = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};
```

It loops through array.
Calls callback for each element.
Pushes result into new array.
Returns new array.

---

### 1️⃣2️⃣ Polyfill for filter()

```js
Array.prototype.myFilter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
```

Checks condition for each element.
Adds element only if true.
Returns new filtered array.

---

### 1️⃣3️⃣ Polyfill for reduce()

```js
Array.prototype.myReduce = function(callback, initial) {
  let acc = initial;
  for (let i = 0; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);
  }
  return acc;
};
```

Uses accumulator variable.
Updates value each iteration.
Returns final accumulated value.

---

### 1️⃣4️⃣ Time complexity of map(), filter(), reduce()

All three methods iterate once over array.
Time complexity is O(n).
n = number of elements.
Space complexity depends on usage.
Map and filter create new array → O(n) space.
Reduce may use O(1) extra space.

---

### 1️⃣5️⃣ How array methods handle empty elements?

Array methods skip empty slots in sparse arrays.
They do not execute callback for missing indexes.

Example:

```js
const arr = [1,,3];
arr.map(x => x * 2);
```

Index 1 is skipped.
Result contains empty slot.
This behavior avoids errors.

---

#  Output Based

---

### 1️⃣6️⃣

```js
const arr = [1, 2, 3, 4, 5];
const result = arr.map(x => x * 2);
console.log(result);
console.log(arr);
```

Output:

```
[2, 4, 6, 8, 10]
[1, 2, 3, 4, 5]
```

Explanation:
map returns new array.
Original array unchanged.

---

### 1️⃣7️⃣

```js
const result = arr.filter(x => x % 2 === 0);
```

Output:

```
[2, 4]
```

Explanation:
Only even numbers included.

---

### 1️⃣8️⃣

```js
const result = arr.reduce((acc, curr) => acc + curr, 0);
```

Output:

```
15
```

Explanation:
1+2+3+4+5 = 15.

---

### 1️⃣9️⃣

Step-by-step:

Map → [2,4,6,8,10]
Filter (>5) → [6,8,10]
Reduce → 6+8+10 = 24

Output:

```
24
```

---

### 2️⃣0️⃣

Code counts users by age.

Users:
25, 30, 25

Count result:

```
{ 25: 2, 30: 1 }
```

Explanation:
Accumulator stores age as key.
Each age increments count.


