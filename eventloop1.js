const fs = require('fs');

console.log("Start");
fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("File read complete",data);
});

setTimeout(() => {
    console.log("Timeout executed");
}, 0);


setImmediate(() => {
    console.log("Immediate callback executed");
});

Promise.resolve().then(() => {
    console.log("Promise resolved");
  });
  
  // Microtask Queue: This will be executed before the next phase
  process.nextTick(() => {
    console.log("NextTick callback");
  });

console.log("End");
