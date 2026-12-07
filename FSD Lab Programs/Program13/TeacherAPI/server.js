/*
Develop an Express.js API for Teacher Records that performs CRUD operations:

i. Add routes to create, fetch all, fetch by ID, update, and delete teacher details.
ii. Ensure JSON data is parsed using middleware and invalid requests return error messages.
iii. Include fields: name, department, experience, and email. Return meaningful success messages for each action.
*/

const express = require('express');
const app = express();

app.use(express.json()); // Parse JSON data

let teachers = [];
let id = 1;

// 1. CREATE - Add teacher
app.post('/teachers', (req, res) => {
    const { name, department, experience, email } = req.body;

    if (!name || !department || experience == null || !email) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const teacher = { id: id++, name, department, experience, email };
    teachers.push(teacher);

    res.status(201).json({ message: "Teacher added successfully", teacher });
});

// 2. READ - Fetch all teachers
app.get('/teachers', (req, res) => {
    res.json({ message: "Teachers fetched successfully", teachers });
});

// 3. READ - Fetch teacher by ID
app.get('/teachers/:id', (req, res) => {
    const teacher = teachers.find(t => t.id === Number(req.params.id));

    if (!teacher) {
        return res.status(404).json({ message: "Teacher not found" });
    }

    res.json({ message: "Teacher fetched successfully", teacher });
});

// 4. UPDATE - Update teacher by ID
app.put('/teachers/:id', (req, res) => {
    const teacher = teachers.find(t => t.id === Number(req.params.id));

    if (!teacher) {
        return res.status(404).json({ message: "Teacher not found" });
    }

    const { name, department, experience, email } = req.body;

    if (!name || !department || experience == null || !email) {
        return res.status(400).json({ message: "All fields are required" });
    }

    teacher.name = name;
    teacher.department = department;
    teacher.experience = experience;
    teacher.email = email;

    res.json({ message: "Teacher updated successfully", teacher });
});

// 5. DELETE - Delete teacher by ID
app.delete('/teachers/:id', (req, res) => {
    const index = teachers.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Teacher not found" });
    }

    teachers.splice(index, 1);

    res.json({ message: "Teacher deleted successfully" });
});

// Start server
app.listen(8000, () => {
    console.log("Server running on port 8000");
});