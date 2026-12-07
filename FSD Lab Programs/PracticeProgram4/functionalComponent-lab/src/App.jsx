//2) develop A REACT function component StudentList that receives an array of students (name, usn, branch) as props and displays them as a list using map() with a unique key. 
// Implement a text box using the useState hook that filters the list  by name as the user types.

import React, { useState } from "react";
import "./App.css";

function StudentList({ students }) {

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Student List</h1>

      <input
        type="text"
        placeholder="Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredStudents.map((student) => (
          <li key={student.usn}>
            <strong>Name:</strong> {student.name} <br />
            <strong>USN:</strong> {student.usn} <br />
            <strong>Branch:</strong> {student.branch}
          </li>
        ))}
      </ul>

      {filteredStudents.length === 0 && (
        <p>No students found!</p>
      )}

    </div>
  );
}

function App() {

  const students = [
    {
      name: "Shreeja",
      usn: "4NI24CS201",
      branch: "CSE"
    },
    {
      name: "Asha",
      usn: "4NI24CS132",
      branch: "CSE"
    },
    {
      name: "Rahul",
      usn: "4NI24EC203",
      branch: "ECE"
    },
    {
      name: "Sneha",
      usn: "4NI24IS124",
      branch: "ISE"
    },
    {
      name: "Kiran",
      usn: "4NI24ME305",
      branch: "ME"
    },
    {
      name: "Ananya",
      usn: "4NI24CE402",
      branch: "CE"
    },
    {
      name: "Rohit",
      usn: "4NI24CS210",
      branch: "CSE"
    }
  ];

  return (
    <div>
      <StudentList students={students} />
    </div>
  );
}

export default App;
