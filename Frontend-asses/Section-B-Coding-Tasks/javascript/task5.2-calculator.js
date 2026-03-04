function calculator(a, b, operationCallback) {
    return operationCallback(a, b);
}

// Operation callbacks
function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

function multiply(x, y) {
    return x * y;
}

function divide(x, y) {
    return y !== 0 ? x / y : "Cannot divide by zero";
}

// Examples
console.log(calculator(10, 5, add));       // 15
console.log(calculator(10, 5, multiply));  // 50