const fs = require('fs');
console.log("Start");


fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) throw err;
    setTimeout(() => {
        console.log('timeout');
      }, 0);
      setImmediate(() => {
        console.log('immediate');
      });
    console.log("File read complete");

});