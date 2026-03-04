function customSort(arr, compareCallback) {
    const newArr = [...arr];  // Copy array

    for (let i = 0; i < newArr.length; i++) {
        for (let j = i + 1; j < newArr.length; j++) {
            if (compareCallback(newArr[i], newArr[j]) > 0) {
                let temp = newArr[i];
                newArr[i] = newArr[j];
                newArr[j] = temp;
            }
        }
    }

    return newArr;
}

// Example
const nums = [5, 2, 8, 1];

const ascending = customSort(nums, function(a, b) {
    return a - b;
});

console.log(ascending);  // [1, 2, 5, 8]