function calculator(num1 = 0, num2 = 0, operation = "add") {

    switch (operation) {
        case "add":
            return num1 + num2;

        case "subtract":
            return num1 - num2;

        case "multiply":
            return num1 * num2;

        case "divide":
            return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

        default:
            return "Invalid operation";
    }
}

// Examples
console.log(calculator(10, 5, "add"));       // 15
console.log(calculator(10, 5, "multiply"));  // 50
console.log(calculator());                   // 0