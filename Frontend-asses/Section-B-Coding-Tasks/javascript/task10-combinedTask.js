// ======================================================
// Task 10.1 – Bank Account with Private Balance (Closure)
// ======================================================

function createBankAccount(accountNumber, accountHolder, initialBalance = 0) {

    let balance = initialBalance; // 🔒 Private variable

    return {

        deposit(amount) {
            if (typeof amount !== "number" || amount <= 0) {
                return "Invalid deposit amount";
            }
            balance += amount;
            return `Deposited ₹${amount}`;
        },

        withdraw(amount) {
            if (typeof amount !== "number" || amount <= 0) {
                return "Invalid withdrawal amount";
            }
            if (amount > balance) {
                return "Insufficient balance";
            }
            balance -= amount;
            return `Withdrawn ₹${amount}`;
        },

        getBalance() {
            return `Current Balance: ₹${balance}`;
        },

        getStatement() {
            return `
Account Number: ${accountNumber}
Account Holder: ${accountHolder}
Balance: ₹${balance}
`;
        }
    };
}

// Usage
const account = createBankAccount("123456789", "Vaishnavi", 5000);
console.log(account.deposit(2000));
console.log(account.withdraw(1000));
console.log(account.getBalance());
console.log(account.getStatement());




// ======================================================
// Task 10.2 – Product Management
// ======================================================

const products = [
    { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
    { id: 2, name: "Shoes", price: 3000, category: "Fashion" },
    { id: 3, name: "Phone", price: 40000, category: "Electronics" },
    { id: 4, name: "Watch", price: 5000, category: "Fashion" },
    { id: 5, name: "Tablet", price: 25000, category: "Electronics" }
];

// Filter by category
function filterByCategory(category) {
    return products.filter(product => product.category === category);
}

// Find within price range
function filterByPriceRange(min, max) {
    return products.filter(product => product.price >= min && product.price <= max);
}

// Calculate total value
function calculateTotalValue() {
    return products.reduce((total, product) => total + product.price, 0);
}

// Get most expensive product
function getMostExpensiveProduct() {
    return products.reduce((max, product) =>
        product.price > max.price ? product : max
    );
}

// Usage
console.log("Electronics:", filterByCategory("Electronics"));
console.log("Price 10k-50k:", filterByPriceRange(10000, 50000));
console.log("Total Value:", calculateTotalValue());
console.log("Most Expensive:", getMostExpensiveProduct());




// ======================================================
// Task 10.3 – Student Management System
// ======================================================

const students = [
    { id: 1, name: "John", marks: [80, 75, 90] },
    { id: 2, name: "Jane", marks: [60, 65, 70] },
    { id: 3, name: "Bob", marks: [95, 85, 92] },
    { id: 4, name: "Alice", marks: [70, 72, 68] }
];

// Calculate average marks
const studentsWithAverage = students.map(student => {
    const total = student.marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / student.marks.length;

    return { ...student, average };
});

console.log("Students with Average:", studentsWithAverage);

// Filter students with average > 75
const highScorers = studentsWithAverage.filter(student => student.average > 75);
console.log("Average > 75:", highScorers);

// Find topper
const topper = studentsWithAverage.reduce((top, student) =>
    student.average > top.average ? student : top
);

console.log("Topper:", topper);

// Generate report cards
function generateReportCards() {
    studentsWithAverage.forEach(student => {
        console.log(`
Report Card
ID: ${student.id}
Name: ${student.name}
Marks: ${student.marks.join(", ")}
Average: ${student.average.toFixed(2)}
Status: ${student.average >= 40 ? "Pass" : "Fail"}
        `);
    });
}

generateReportCards();