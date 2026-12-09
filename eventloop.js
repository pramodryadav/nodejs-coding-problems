const fs = require('fs');
console.log("Start");


fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("File read complete");
});


// Check Phase: This is executed after the Poll phase
setImmediate(() => {
  console.log("Immediate callback");
});
// Timers Phase: This will be executed after all microtasks are processed
setTimeout(() => {
  console.log("Timeout callback");
}, 0);



// Microtask Queue: This will be executed before the next phase
Promise.resolve().then(() => {
  console.log("Promise resolved");
});

// Microtask Queue: This will be executed before the next phase
process.nextTick(() => {
  console.log("NextTick callback");
});

console.log("End");
