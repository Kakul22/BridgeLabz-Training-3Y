
console.log("Start");

// Macrotask: Executes after synchronous code and microtasks
setTimeout(() => {
    console.log("SetTimeout callback");
}, 0);

// Microtask: Executes after synchronous code
Promise.resolve().then(() => {
    console.log("Promise callback");
});

// Synchronous statement
console.log("Synchronous log");

console.log("End");
