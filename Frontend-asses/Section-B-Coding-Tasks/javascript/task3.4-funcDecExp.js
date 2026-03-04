// Function Declaration
console.log(declaredFunc());  //  Works

function declaredFunc() {
    return "I am a function declaration";
}


// Function Expression
try {
    console.log(expressFunc());  // Error
} catch (error) {
    console.log("Error:", error.message);
}

var expressFunc = function () {
    return "I am a function expression";
};

console.log(expressFunc());  //  Works after assignment