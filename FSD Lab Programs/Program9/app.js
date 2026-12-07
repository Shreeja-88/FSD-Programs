//Apply the concept of custom modules in Node.js.
//1. Create a custom module fileOperations.js with functions to read a file, write to a file and append data to a file.
//2. Use this module in another file app.js to demonstrate its functionality by performing file operations.

const fileOps = require('./fileOperations');

// Write to file
fileOps.writeFile("Welcome to Node.js", (err) => {
    if (err) throw err;
    console.log("File written successfully");

    // Append data
    fileOps.appendFile("\nLearning Custom Modules", (err) => {
        if (err) throw err;
        console.log("Data appended successfully");

        // Read file
        fileOps.readFile((err, data) => {
            if (err) throw err;
            console.log("File Content:");
            console.log(data);
        });
    });
});