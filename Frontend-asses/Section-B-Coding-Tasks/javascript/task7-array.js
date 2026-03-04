// =======================
// Task 7.1
// =======================

const numbers = [1,2,3,4,5,6,7,8,9,10];

// 1️⃣ map() – Square each number
const squared = numbers.map(num => num * num);
console.log("Squared:", squared);

// 2️⃣ filter() – Even numbers
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// 3️⃣ reduce() – Sum of all numbers
const totalSum = numbers.reduce((sum, num) => sum + num, 0);
console.log("Total Sum:", totalSum);

// 4️⃣ Chain – Sum of squares of even numbers
const sumOfSquaresEven = numbers
    .filter(num => num % 2 === 0)
    .map(num => num * num)
    .reduce((sum, num) => sum + num, 0);

console.log("Sum of Squares of Even Numbers:", sumOfSquaresEven);



// =======================
// Task 7.2
// =======================

const users = [
{ name: "John", age: 25, salary: 50000 },
{ name: "Jane", age: 30, salary: 60000 },
{ name: "Bob", age: 35, salary: 55000 },
{ name: "Alice", age: 28, salary: 65000 }
];

// 1️⃣ map() – Get names
const names = users.map(user => user.name);
console.log("Names:", names);

// 2️⃣ filter() – Age > 28
const ageAbove28 = users.filter(user => user.age > 28);
console.log("Age > 28:", ageAbove28);

// 3️⃣ reduce() – Total salary
const totalSalary = users.reduce((sum, user) => sum + user.salary, 0);
console.log("Total Salary:", totalSalary);

// 4️⃣ reduce() – Group by age
const groupByAge = users.reduce((group, user) => {
    if (!group[user.age]) {
        group[user.age] = [];
    }
    group[user.age].push(user);
    return group;
}, {});

console.log("Grouped by Age:", groupByAge);



// =======================
// Task 7.3 – Polyfills
// =======================

// Polyfill for map()
Array.prototype.myMap = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this));
    }
    return result;
};

// Polyfill for filter()
Array.prototype.myFilter = function(callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
};

// Polyfill for reduce()
Array.prototype.myReduce = function(callback, initialValue) {
    let accumulator = initialValue;
    let startIndex = 0;

    if (accumulator === undefined) {
        accumulator = this[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
        accumulator = callback(accumulator, this[i], i, this);
    }

    return accumulator;
};

// Testing polyfills
console.log("myMap:", numbers.myMap(n => n * 2));
console.log("myFilter:", numbers.myFilter(n => n > 5));
console.log("myReduce:", numbers.myReduce((sum, n) => sum + n, 0));



// =======================
// Task 7.4 – Method Chaining (Grace Marks)
// =======================

const students = [
    { name: "A", marks: 45 },
    { name: "B", marks: 75 },
    { name: "C", marks: 55 },
    { name: "D", marks: 85 }
];

const finalTotal = students
    .map(student => {
        if (student.marks < 60) {
            return { ...student, marks: student.marks + 20 };
        }
        return student;
    })
    .filter(student => student.marks > 60)
    .reduce((total, student) => total + student.marks, 0);

console.log("Final Total Marks:", finalTotal);