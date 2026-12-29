const fs = require("fs");

console.log("\n=== Part 3: Node.js Event Loop Visualization ===");
console.log("1. [Sync] Start of script");

// Timers phase (0ms)
setTimeout(() => {
  console.log("5. [Timer] setTimeout(0ms) — main script");
}, 0);

// Check phase
setImmediate(() => {
  console.log("6. [Check] setImmediate() — main script");
});

// Microtask queue: Promises run after process.nextTick
Promise.resolve().then(() => {
  console.log("4. [Microtask] Promise.then()");
});

// NextTick queue has highest microtask priority
process.nextTick(() => {
  console.log("3. [NextTick] process.nextTick()");
});

// Inside an I/O callback, setImmediate ALWAYS fires before setTimeout(0)
fs.readFile(__filename, () => {
  console.log("7. [I/O Poll] fs.readFile() callback started");

  setTimeout(() => {
    console.log("10. [I/O -> Timer] setTimeout(0ms) inside I/O callback");
  }, 0);

  setImmediate(() => {
    console.log("9. [I/O -> Check] setImmediate() inside I/O callback (runs before setTimeout)");
  });

  process.nextTick(() => {
    console.log("8. [I/O -> NextTick] process.nextTick() inside I/O callback");
  });
});

console.log("2. [Sync] End of script");
