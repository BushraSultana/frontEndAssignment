console.log("---- VAR Example (No TDZ) ----");

console.log(a);   // undefined (hoisted)
var a = 10;
console.log(a);   // 10


console.log("\n---- LET Example (TDZ) ----");

try {
    console.log(b);   //  TDZ
} catch (error) {
    console.log("Error:", error.message);
}
let b = 20;
console.log(b);   // 20


console.log("\n---- CONST Example (TDZ) ----");

try {
    console.log(c);   //  TDZ
} catch (error) {
    console.log("Error:", error.message);
}
const c = 30;
console.log(c);   // 30


console.log("\n---- Block Scope TDZ ----");

{
    try {
        console.log(d);   //  TDZ inside block
    } catch (error) {
        console.log("Error:", error.message);
    }
    let d = 40;
    console.log(d);   // 40
}


console.log("\n---- Function Scope TDZ ----");

function testTDZ() {
    try {
        console.log(e);   //  TDZ inside function
    } catch (error) {
        console.log("Error:", error.message);
    }
    let e = 50;
    console.log(e);   // 50
}

testTDZ();