const person = {
    name: "Vaishnavi",
    address: {
        city: "Hyderabad"
    }
};

// 🔹 Shallow Copy
const shallowCopy = { ...person };
shallowCopy.address.city = "Delhi";

console.log(person.address.city); 
// ❗ Delhi (original changed)

// 🔹 Deep Copy
const deepCopy = deepClone(person);
deepCopy.address.city = "Mumbai";

console.log(person.address.city); 
// Still Delhi (not affected by deep copy)