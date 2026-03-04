1️⃣ V8 Engine Architecture & How It Executes JavaScript

V8 is the JavaScript engine used in Google Chrome and Node.js.

🔹 Main Components of V8:

Parser → Converts JS code into Abstract Syntax Tree (AST)

Ignition → Interpreter (generates bytecode)

TurboFan → Optimizing compiler

Memory Heap → Stores objects & variables

Call Stack → Manages function execution

🔹 How Execution Happens:

You write JavaScript code.

V8 parses it into AST.

Ignition converts AST → Bytecode.

Bytecode runs.

If code runs frequently → TurboFan optimizes it into machine code.

Optimized code runs faster 




2️⃣ Role of Ignition and TurboFan

🔹 Ignition (Interpreter)

Converts JS → Bytecode

Starts execution quickly

Used for code that runs only a few times

🔹 TurboFan (Optimizing Compiler)

Converts frequently used bytecode → Optimized Machine Code

Improves performance

Removes unnecessary checks

Simple idea:

Ignition = Start fast

TurboFan = Run fast



3️⃣ How JIT Compilation Improves Performance

JIT = Just-In-Time Compilation

Instead of:

Fully interpreting code (slow)

Fully compiling before running (slow startup)

V8:

Starts with interpretation (Ignition)

Detects frequently used code

Compiles that code into optimized machine code (TurboFan)



4️⃣ Difference Between Call Stack and Memory Heap

| Call Stack                       | Memory Heap                           |
| -------------------------------- | ------------------------------------- |
| Stores function calls            | Stores objects & reference data       |
| Follows LIFO (Last In First Out) | No specific order                     |
| Stores primitive values          | Stores complex data (objects, arrays) |
| Small & fast                     | Larger memory area                    |

