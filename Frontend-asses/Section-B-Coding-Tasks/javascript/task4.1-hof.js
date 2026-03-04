function repeat(n, action) {
    for (let i = 0; i < n; i++) {
        action(i);
    }
}

// Example
repeat(3, function(index) {
    console.log("Hello", index);
});