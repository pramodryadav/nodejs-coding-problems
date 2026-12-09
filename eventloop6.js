const fs = require('fs');

setTimeout(() => console.log('Timer 1'), 0);
setImmediate(() => console.log('Immediate 1'));

fs.readFile('example.txt','utf-8', (err,data) => {
  console.log('File Read Complete',data.split(/\s+/).filter(Boolean).length);

});

console.log('Start');
