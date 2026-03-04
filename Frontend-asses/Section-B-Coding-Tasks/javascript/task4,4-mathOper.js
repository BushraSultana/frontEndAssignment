function operate(a, b, operation) {
    return operation(a, b);
}

// Example operations
function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log(operate(10, 5, add));       // 15
console.log(operate(10, 5, multiply));  // 50