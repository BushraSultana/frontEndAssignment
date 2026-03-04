1️⃣ map(), filter(), and reduce() with Examples


🔹 map()

Transforms each element.

Returns a new array (same length).

let nums = [1, 2, 3];
let doubled = nums.map(n => n * 2);
console.log(doubled); // [2, 4, 6]

🔹 filter()

Filters elements based on condition.

Returns a new array (may be smaller).

let nums = [1, 2, 3, 4];
let even = nums.filter(n => n % 2 === 0);
console.log(even); // [2, 4]

🔹 reduce()

Reduces array to a single value.

Uses accumulator.

let nums = [1, 2, 3, 4];
let sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 10


2️⃣ Difference Between map() and forEach()

| map()                    | forEach()                       |
| ------------------------ | ------------------------------- |
| Returns new array        | Returns undefined               |
| Used for transformation  | Used for side effects           |
| Can chain methods        | Cannot chain (no return)        |
| Does not modify original | Usually used to modify or print |




3️⃣ How to Chain map(), filter(), and reduce()
let nums = [1, 2, 3, 4, 5];

let result = nums
  .filter(n => n % 2 === 0)   // [2,4]
  .map(n => n * 2)            // [4,8]
  .reduce((acc, n) => acc + n, 0); // 12

console.log(result); // 12

 First filters → then transforms → then reduces.




4️⃣ What reduce() Returns & How Accumulator Works

reduce() returns a single value (number, string, object, etc.).

Accumulator stores the result of previous iteration.

Initial value is given as second argument.

arr.reduce((accumulator, currentValue) => {
   return accumulator + currentValue;
}, initialValue);

Example flow for [1,2,3] with initial 0:

| Step | Acc | Curr | Result |
| ---- | --- | ---- | ------ |
| 1    | 0   | 1    | 1      |
| 2    | 1   | 2    | 3      |
| 3    | 3   | 3    | 6      |

Final return → 6