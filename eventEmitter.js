const EventEmitter = require('node:events');
const eventEmitter = new EventEmitter();
// eventEmitter.on('start', () => {
//     console.log('started');
//   });
//   eventEmitter.emit('start');

// eventEmitter.on("download", () => {
//   // Takes 5 seconds
//   heavyCalculation();
// });

  eventEmitter.on("download", () => {
    setImmediate(() => {
      console.log("Heavy work");
    });
  });
  
  console.log("Before");
  
  eventEmitter.emit("download");
  
  console.log("After");
