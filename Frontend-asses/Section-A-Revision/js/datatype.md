1️⃣ Primitive and Reference Data Types

🔹 Primitive Data Types (Stored by value)

Number
String
Boolean
Undefined
Null
BigInt
Symbol

let a = 10;        // Number
let b = "Hello";   // String


🔹 Reference Data Types (Stored by reference)

Object
Array
Function
Date
RegExp
Map
Set

let obj = { name: "Vaish" };
let arr = [1,2,3];

👉 Reference types store memory address, not actual value.

2️⃣ Difference Between == and ===

| `==` (Loose Equality)  | `===` (Strict Equality) |
| ---------------------- | ----------------------- |
| Compares value only    | Compares value + type   |
| Performs type coercion | No type coercion        |
| `"5" == 5` → true      | `"5" === 5` → false     |


3️⃣ Truthy and Falsy Values

🔹 Falsy Values (Only 7)

false

0

-0

"" (empty string)

null

undefined

NaN

Everything else is Truthy.

if("Hello") { console.log("Truthy"); 
}




4️⃣ Type Coercion (Automatic Type Conversion)

JavaScript automatically converts types during operations.

🔹 Example 1:
"5" + 2   // "52"  (Number → String)
🔹 Example 2:
"5" - 2   // 3  (String → Number)
🔹 Example 3:
true + 1  // 2  (true → 1)

 Happens mainly with ==, +, -, comparisons.