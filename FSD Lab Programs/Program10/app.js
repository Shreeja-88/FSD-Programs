//Illustrate how to add an event listener, emit an event to trigger the listener and then remove the event listener in node.js.

const EventEmitter = require('events');

// Create an event emitter object
const event = new EventEmitter();

// Define event listener
function greet() {
    console.log("Hello! Event is triggered.");
}

// Add event listener
event.on('welcome', greet);
console.log("Listener added");

// Emit event
event.emit('welcome');

// Remove event listener
event.removeListener('welcome', greet);
console.log("Listener removed");

// Emit event again
event.emit('welcome');