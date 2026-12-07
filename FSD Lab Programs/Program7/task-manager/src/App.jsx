/*
Build a React application using React Router with the following pages:

1. Dashboard – shows a list of tasks.
2. Task Details – dynamic route showing task info using /task/:taskId.
3. Settings – contains user preferences. Add a navigation menu and show a “Page  Not Found” screen for invalid routes
*/

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams
} from "react-router-dom";

// Dashboard
function Dashboard() {
  let tasks = ["Study React", "Complete Assignment", "Prepare Notes"];

  return (
    <div>
      <h2>Dashboard</h2>
      <h3>Task List</h3>

      {tasks.map((task, index) => (
        <p key={index}>
          <Link to={"/task/" + (index + 1)}>
            {task}
          </Link>
        </p>
      ))}
    </div>
  );
}

// Task Details
function TaskDetails() {
  let { taskId } = useParams();

  return (
    <div>
      <h2>Task Details</h2>
      <p>Task ID: {taskId}</p>
      <p>Task Name: Task {taskId}</p>
    </div>
  );
}

// Settings
function Settings() {
  return (
    <div>
      <h2>Settings</h2>
      <label>
        <input type="checkbox" /> Enable Notifications
      </label>
      <br />
      <label>
        <input type="checkbox" /> Dark Mode
      </label>
    </div>
  );
}

// Page Not Found
function NotFound() {
  return <h2>404 - Page Not Found!</h2>;
}

// Main App
function App() {
  return (
    <BrowserRouter>

      <h1>Task Management App</h1>

      <nav>
        <Link to="/">Dashboard</Link> {" | "}
        <Link to="/settings">Settings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/task/:taskId" element={<TaskDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
