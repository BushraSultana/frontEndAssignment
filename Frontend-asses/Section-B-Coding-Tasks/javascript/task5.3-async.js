function fetchData(callback) {
    console.log("Fetching data...");

    setTimeout(() => {
        const data = { id: 1, name: "Vaishnavi" };
        callback(data);
    }, 2000);
}

// Usage
fetchData(function(data) {
    console.log("Data received:", data);
});