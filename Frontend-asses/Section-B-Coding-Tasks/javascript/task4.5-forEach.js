function customForEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i], i, arr);
    }
}

// Example
const fruits = ["Apple", "Banana", "Mango"];

customForEach(fruits, function(item, index) {
    console.log(index, item);
});