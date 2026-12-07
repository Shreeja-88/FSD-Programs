const fs = require('fs');

// Write data to a file
function writeFile(data, callback) {
    fs.writeFile("data.txt", data, callback);
}

// Append data to a file
function appendFile(data, callback) {
    fs.appendFile("data.txt", data, callback);
}

// Read data from a file
function readFile(callback) {
    fs.readFile("data.txt", "utf8", callback);
}

// Export functions
module.exports = { writeFile, appendFile, readFile };