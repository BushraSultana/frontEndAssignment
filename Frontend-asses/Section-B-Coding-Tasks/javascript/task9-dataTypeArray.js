// =======================
// Task 9.1 – Type Coercion Examples
// =======================

console.log("---- Type Coercion Examples ----");

console.log("5" + 2);          // "52"  (number → string)
console.log("5" - 2);          // 3     (string → number)
console.log(true + 1);         // 2     (true → 1)
console.log(false + 5);        // 5     (false → 0)
console.log(null + 1);         // 1     (null → 0)
console.log(undefined + 1);    // NaN
console.log("10" * "2");       // 20
console.log([] + 1);           // "1"
console.log([1,2] + 3);        // "1,23"
console.log("" == 0);          // true


// =======================
// Task 9.2 – Data Type Checker
// =======================

function checkType(value) {

    if (value === null) return "Type is Null";
    if (Array.isArray(value)) return "Type is Array";
    if (value instanceof Date) return "Type is Date";
    if (value instanceof RegExp) return "Type is RegExp";

    const type = typeof value;

    switch (type) {
        case "string": return "Type is String";
        case "number": return "Type is Number";
        case "boolean": return "Type is Boolean";
        case "undefined": return "Type is Undefined";
        case "bigint": return "Type is BigInt";
        case "symbol": return "Type is Symbol";
        case "function": return "Type is Function";
        case "object": return "Type is Object";
        default: return "Unknown Type";
    }
}

// Examples
console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(true));
console.log(checkType(undefined));
console.log(checkType(null));
console.log(checkType([1,2,3]));
console.log(checkType({a:1}));
console.log(checkType(() => {}));



// =======================
// Task 9.3 – == vs === (10 Examples)
// =======================

console.log("---- == vs === Examples ----");

console.log(5 == "5");      // true
console.log(5 === "5");     // false

console.log(0 == false);    // true
console.log(0 === false);   // false

console.log(null == undefined);   // true
console.log(null === undefined);  // false

console.log("" == 0);       // true
console.log("" === 0);      // false

console.log(true == 1);     // true
console.log(true === 1);    // false



// =======================
// Task 9.4 – Identify Truthy and Falsy Values
// =======================

function separateTruthyFalsy(arr) {

    const truthy = [];
    const falsy = [];

    for (let value of arr) {
        if (value) {
            truthy.push(value);
        } else {
            falsy.push(value);
        }
    }

    return { truthy, falsy };
}

const mixedValues = [0, 1, "", "Hello", null, undefined, false, true, [], {}, NaN];

const result = separateTruthyFalsy(mixedValues);

console.log("Truthy Values:", result.truthy);
console.log("Falsy Values:", result.falsy);