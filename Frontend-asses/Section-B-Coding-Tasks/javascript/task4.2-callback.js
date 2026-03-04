function filterArray(arr, condition) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (condition(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

// Example
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = filterArray(numbers, function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);  // [2, 4, 6]