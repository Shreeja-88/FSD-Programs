//Implement a Node.js program to read input from the console and store it in a file using file server module.

const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter some text: ", (data) => {

    fs.writeFile('output.txt', data, (err) => {
        if (err) {
            console.log("Error:", err);
        } else {
            console.log("Data successfully stored!");
        }

        rl.close();
    });

});