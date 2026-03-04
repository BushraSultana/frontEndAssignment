function multiplyBy(factor) {
    return function(number) {
        return number * factor;
    };
}

// Example
const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5));   // 10
console.log(triple(5));   // 15