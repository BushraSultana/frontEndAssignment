1. Explain Hoisting with var, let, and const



🔹 What is Hoisting?

Hoisting is JavaScript's default behavior of moving variable and function declarations to the top of their scope during the compilation phase.


🔹 Hoisting with var

Hoisted to the top.

Initialized with undefined.

No error when accessed before declaration.

Example:

console.log(a);  // undefined
var a = 10;

Behind the scenes:

var a;
console.log(a);
a = 10;


🔹 Hoisting with let

Hoisted to the top.

Not initialized.

Exists in Temporal Dead Zone (TDZ).

Accessing before declaration gives ReferenceError.

Example:

console.log(b);  // ReferenceError
let b = 20;


🔹 Hoisting with const

Hoisted to the top.

Not initialized.

Exists in Temporal Dead Zone (TDZ).

Must be initialized at declaration.

Example:

console.log(c);  // ReferenceError
const c = 30;




2. What is the difference between function declaration and function expression hoisting?

1. Function Declaration Hoisting

Function declarations are fully hoisted.

Both the function name and its body are stored in memory during the creation phase.

You can call the function before it is defined in the code.

Example:
greet();  // Output: Hello

function greet() {
  console.log("Hello");
}
Explanation:

During the creation phase, JavaScript stores the entire function in memory.
So calling greet() before its definition works correctly.




2. Function Expression Hoisting

Function expressions are not fully hoisted.

Only the variable declaration is hoisted (if declared with var).

The function body is not assigned until execution reaches that line.

Calling it before assignment results in an error.

Example (Using var):
sayHi();  // TypeError: sayHi is not a function

var sayHi = function() {
  console.log("Hi");
};
Explanation:

During the creation phase:

var sayHi = undefined;

When sayHi() is called before assignment, it is still undefined,
so JavaScript throws a TypeError.



If Function Expression Uses let or const


hello();  // ReferenceError

let hello = function() {
  console.log("Hello");
};

Here, the variable is in the Temporal Dead Zone (TDZ),
so accessing it before declaration throws a ReferenceError.


3. Predict the Output of Hoisting Scenarios


Scenario 1
console.log(a);
var a = 10;

Output:

undefined

Reason: var is hoisted and initialized with undefined.


Scenario 2
console.log(b);
let b = 20;

Output:

ReferenceError

Reason: let is hoisted but in Temporal Dead Zone (TDZ).


Scenario 3
greet();

function greet() {
  console.log("Hello");
}

Output:

Hello

Reason: Function declaration is fully hoisted.



Scenario 4
sayHi();

var sayHi = function() {
  console.log("Hi");
};

Output:

TypeError: sayHi is not a function

Reason: Only variable is hoisted (as undefined), not the function.




Scenario 5
hello();

let hello = function() {
  console.log("Hello");
};

Output:

ReferenceError

Reason: let is in Temporal Dead Zone.




4. Creation Phase and Execution Phase in JavaScript

JavaScript executes code in two main phases:



1. Creation Phase (Memory Phase)

Happens before code execution.

Memory is allocated for variables and functions.

var → initialized with undefined.

let and const → hoisted but placed in Temporal Dead Zone (not initialized).

Function declarations → fully stored in memory.

No code runs in this phase.

Example:
console.log(a);
var a = 10;

During Creation Phase:

var a = undefined;




2. Execution Phase

Code runs line by line.

Variables get assigned actual values.

Functions are executed when called.

Continuing the example:

During Execution Phase:

a = 10;

| Phase           | What Happens                                |
| --------------- | ------------------------------------------- |
| Creation Phase  | Memory allocation for variables & functions |
| Execution Phase | Code runs and values are assigned           |
