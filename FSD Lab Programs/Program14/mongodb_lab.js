const collegeDB = db.getSiblingDB("CollegeDB");

collegeDB.createCollection("students");

collegeDB.students.insertMany([
    {
        name: "Rahul",
        age: 20,
        sem: 3,
        usn: "4NI24CS101",
        grade: "A"
    },
    {
        name: "Priya",
        age: 19,
        sem: 3,
        usn: "4NI24CS102",
        grade: "B"
    },
    {
        name: "Kiran",
        age: 18,
        sem: 3,
        usn: "4NI24CS103",
        grade: "A"
    }
]);

collegeDB.courses.insertMany([
    {
        courseName: "Database Management System",
        courseCode: "BCS403",
        credits: 4
    },
    {
        courseName: "Operating System",
        courseCode: "BCS405",
        credits: 3
    },
    {
        courseName: "Computer Networks",
        courseCode: "BCS502",
        credits: 2
    }
]);

print("All Students:");
collegeDB.students.find().forEach(printjson);

print("Students with age greater than 18:");
collegeDB.students.find({ age: { $gt: 18 } }).forEach(printjson);

print("Students with grade A:");
collegeDB.students.find({ grade: "A" }).forEach(printjson);

print("Courses with credits >= 3:");
collegeDB.courses.find({ credits: { $gte: 3 } }).forEach(printjson);
