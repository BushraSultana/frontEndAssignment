function loopDifference() {

    console.log("Using var:");
    for (var i = 0; i < 3; i++) {
        setTimeout(() => console.log(i), 100);
    }

    console.log("Using let:");
    for (let j = 0; j < 3; j++) {
        setTimeout(() => console.log(j), 100);
    }

    console.log("Using const:");
    for (const k of [0, 1, 2]) {
        setTimeout(() => console.log(k), 100);
    }
}

loopDifference();



// Output Explanation :

// 🔹 Using var
// var is function-scoped, not block-scoped.
// Loop finishes first → i = 3

// Output:

// 3
// 3
// 3

// 🔹 Using let
// let is block-scoped.
// Each loop iteration creates a new j.

// Output:

// 0
// 1
// 2

// 🔹 Using const
// const is block-scoped like let.

// Output:

// 0
// 1
// 2