const employee = {
    id: 101,
    name: "Vaishnavi",
    department: "IT"
};

// Object.keys()
Object.keys(employee).forEach(key => {
    console.log("Key:", key);
});

// Object.values()
Object.values(employee).forEach(value => {
    console.log("Value:", value);
});

// Object.entries()
Object.entries(employee).forEach(([key, value]) => {
    console.log(key, ":", value);
});