const EventEmitter = require("events");

class GreetingEmitter extends EventEmitter {
  greet(name = "Student") {
    this.emit("greet", name, new Date().toISOString());
  }

  exit(reason = "Session ended normally") {
    this.emit("exit", reason, 0);
  }
}

const emitter = new GreetingEmitter();

// Listener fired only once when the system initializes
emitter.once("greet", () => {
  console.log("[once] Greeting listener triggered for the first time!");
});

// Standard listener for "greet"
emitter.on("greet", (name, timestamp) => {
  console.log(`[greet] Hello, ${name}! Welcome to FSD Workshop-I. (${timestamp})`);
});

// Listener for "exit"
emitter.on("exit", (reason, code) => {
  console.log(`[exit] Exiting application — Reason: ${reason} | Code: ${code}`);
});

console.log("=== Part 1: Custom EventEmitter (greet / exit) ===");
emitter.greet("Rashmi");
emitter.greet("CSE-26 Class");
emitter.exit("All greetings delivered");

module.exports = GreetingEmitter;
