function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    let copy = Array.isArray(obj) ? [] : {};

    for (let key in obj) {
        copy[key] = deepClone(obj[key]);
    }

    return copy;
}

// Example
const original = {
    name: "Vaishnavi",
    details: {
        age: 22,
        city: "Hyderabad"
    }
};

const cloned = deepClone(original);

cloned.details.age = 30;

console.log(original.details.age); // 22 (unchanged)