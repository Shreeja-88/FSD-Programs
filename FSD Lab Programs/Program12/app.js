/*
Develop a Node.js program using the MongoDB native driver to accomplish the following:

1. Read a list of employee records from a file named employees.json.
2. Connect to a MongoDB database CompanyDB and insert the records into a collection called employees.
3. Update the record of the employee with empId = 101 by changing the value of the designation field.
4. Retrieve all employee records and write them into a file named updated_employees.json.
5. Display a message confirming that the export process has been successfully completed.
*/

const fs = require('fs');
const { MongoClient } = require('mongodb');

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
    try {
        // Read employee records from JSON file
        const data = JSON.parse(fs.readFileSync("employees.json", "utf8"));

        // Connect to MongoDB
        await client.connect();
        console.log("Connected to MongoDB");

        // Select database and collection
        const db = client.db("CompanyDB");
        const collection = db.collection("employees");

        // Insert employee records
        await collection.insertMany(data);
        console.log("Employee records inserted");

        // Update employee with empId 101
        await collection.updateOne(
            { empId: 101 },
            { $set: { designation: "Senior Developer" } }
        );
        console.log("Employee record updated");

        // Retrieve all employee records
        const employees = await collection.find().toArray();

        // Export records to JSON file
        fs.writeFileSync(
            "updated_employees.json",
            JSON.stringify(employees, null, 2)
        );

        console.log("Export completed successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        await client.close();
    }
}

main();