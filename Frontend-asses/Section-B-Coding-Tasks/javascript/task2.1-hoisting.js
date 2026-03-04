console.log(a);
var a = 10;
console.log(a);
console.log(b);
let b = 20;
console.log(b);


// Step-by-Step Execution

// 1️⃣ console.log(a);
// var a is hoisted
// During hoisting:
// var a = undefined;
// So output: undefined

// 2️⃣ var a = 10;
// Now a becomes: a = 10


// 3️⃣ console.log(a);
// Output:
// 10


// 4️⃣ console.log(b);
// let b is also hoisted
// BUT it stays in Temporal Dead Zone (TDZ)
// Accessing before declaration →  Error

// Output:
// ReferenceError: Cannot access 'b' before initialization

//  Execution stops here.
// The last console.log(b); will NOT run.

// 🔥 Final Output
// undefined
// 10
// ReferenceError: Cannot access 'b' before initialization