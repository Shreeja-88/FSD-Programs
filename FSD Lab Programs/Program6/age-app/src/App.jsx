// Implement a React functional component that:
// 1. Accepts an age prop and displays it inside a heading (<h1>).
// 2. Includes an input field and a button that allows the user to update the age in the heading using a state variable (utilizing useState & useEffect).


import React, { useState, useEffect } from "react";

function App({ age: initialAge }) {

    const [age, setAge] = useState(initialAge);
    const [input, setInput] = useState("");

    useEffect(() => {
        console.log("Age updated:", age);
    }, [age]);

    return (
        <div>
            <h1>Age: {age}</h1>

            <input
                type="number"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter age"
            />

            <button onClick={() => setAge(input)}>
                Update Age
            </button>
        </div>
    );
}

export default function Main() {
    return <App age={20} />;
}
