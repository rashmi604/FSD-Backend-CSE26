const EventEmitter = require("events");

/**
 * Simulates a minimal DOM EventTarget / HTMLElement in Node.js.
 */
class MockDOMElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.value = "";
  }

  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  removeEventListener(eventName, listener) {
    this.off(eventName, listener);
  }

  dispatchEvent(eventName, detail = {}) {
    let defaultPrevented = false;
    const eventObject = {
      type: eventName,
      target: { tagName: this.tagName, id: this.id, value: this.value },
      detail,
      timestamp: Date.now(),
      preventDefault() {
        defaultPrevented = true;
      },
      get defaultPrevented() {
        return defaultPrevented;
      },
    };

    this.emit(eventName, eventObject);
    return eventObject;
  }
}

console.log("\n=== Part 2: Simulated DOM-like Event Handling ===");

const usernameInput = new MockDOMElement("input", "username");
const submitButton = new MockDOMElement("button", "submit-btn");
const loginForm = new MockDOMElement("form", "login-form");

const onInput = (event) => {
  usernameInput.value = event.detail.value;
  console.log(`[input] #${event.target.id} changed to "${usernameInput.value}"`);
};

usernameInput.addEventListener("input", onInput);

submitButton.addEventListener("click", (event) => {
  console.log(`[click] #${event.target.id} clicked at ${new Date(event.timestamp).toISOString()}`);
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(
    `[submit] #${event.target.id} submitted for user "${event.detail.username}" (defaultPrevented=${event.defaultPrevented})`
  );
});

// Simulate user interactions
usernameInput.dispatchEvent("input", { value: "rashmi604" });
submitButton.dispatchEvent("click");
loginForm.dispatchEvent("submit", { username: usernameInput.value });

// Demonstrate removing a listener
usernameInput.removeEventListener("input", onInput);
usernameInput.dispatchEvent("input", { value: "should-not-log" });
console.log(`[info] After removeEventListener, value remains "${usernameInput.value}"`);

module.exports = MockDOMElement;
