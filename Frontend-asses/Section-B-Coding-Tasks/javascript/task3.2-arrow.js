const sumAll = (...numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};

// Examples
console.log(sumAll(1, 2, 3));          // 6
console.log(sumAll(10, 20, 30, 40));   // 100