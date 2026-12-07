
//3) Describe type of Node.js modules (core, local, third-party) with examples. Illustrate how module.exports and require() 
// are used to create and import a custom module, and explain the role of the EventEmitter class.

// Core Module
const os = require('os');

console.log("CORE MODULE");
console.log("Operating System:", os.platform());
console.log("Architecture:", os.arch());

// Local Module
const displayStudent = require('./student');

console.log("\nLOCAL MODULE");
displayStudent("Shreeja", "4NI24CS001", "CSE");

// Third-party Module
const _ = require('lodash');

console.log("\nTHIRD-PARTY MODULE");
console.log("Capitalized Name:", _.capitalize("node js"));

// EventEmitter
const EventEmitter = require('events');

const event = new EventEmitter();

event.on('greet', () => {
    console.log("Hello! Welcome to Node.js EventEmitter.");
});

console.log("\nEVENT EMITTER");
event.emit('greet');