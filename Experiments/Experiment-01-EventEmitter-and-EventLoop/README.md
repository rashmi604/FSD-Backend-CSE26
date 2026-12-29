# Experiment 1: EventEmitter, DOM-like Events & Event Loop

## Objective
1. Create a custom `EventEmitter` that triggers `"greet"` or `"exit"` events.
2. Simulate DOM-like event handling (`addEventListener`, `removeEventListener`, `dispatchEvent`) in Node.js using `events`.
3. Visualize the Node.js event loop using `setTimeout`, `setImmediate`, `Promise`, and `process.nextTick`.

## Files
- `01-custom-event-emitter.js` — Custom `GreetingEmitter` class triggering `greet` (`once` + `on`) and `exit`.
- `02-dom-like-events.js` — `MockDOMElement` simulating `input`, `click`, and `submit` events with `preventDefault()`.
- `03-event-loop-visualization.js` — Demonstrates execution order in top-level code and inside an I/O callback.
- `index.js` — Runs all three parts together.

## How to Run
```bash
node index.js
# Or run individually:
npm run emitter
npm run dom
npm run eventloop
```

## Key Observation (Event Loop Priority)
1. Synchronous code
2. `process.nextTick()` callbacks
3. `Promise.then()` microtasks
4. Timers (`setTimeout`) & Check (`setImmediate`) phases — inside an I/O callback (`fs.readFile`), `setImmediate` always executes before `setTimeout(..., 0)`.
