function processArray(arr, callback) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i));
    }

    return result;
}

// Example
const numbers = [1, 2, 3, 4];

const squared = processArray(numbers, function(num) {
    return num * num;
});

console.log(squared);  // [1, 4, 9, 16]