//Illustrate react program to implement error boundaries to find
//1. Division by zero error.
//2. Array index of out of bound.


import React, { Component } from "react";

// Error Boundary
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: false };
    }

    static getDerivedStateFromError() {
        return { error: true };
    }

    render() {
        if (this.state.error)
            return <h3 style={{color:"red"}}>Error Occurred!</h3>;

        return this.props.children;
    }
}

// Division Error
function Division() {
    let a = 10, b = 0;

    if (b === 0)
        throw new Error("Division by zero");

    return <h3>Result: {a/b}</h3>;
}

// Array Error
function ArrayError() {
    let arr = [10, 20, 30];
    let index = 5;

    if (index >= arr.length)
        throw new Error("Index out of bounds");

    return <h3>Value: {arr[index]}</h3>;
}

// Main Component
function App() {
    return (
        <div>
            <h2>React Error Boundaries</h2>

            <h3>1. Division by Zero</h3>
            <button onClick={() => document.getElementById("div").style.display="block"}>
                Division
            </button>

            <div id="div" style={{display:"none"}}>
                <ErrorBoundary>
                    <Division />
                </ErrorBoundary>
            </div>

            <h3>2. Array Index Out of Bounds</h3>
            <button onClick={() => document.getElementById("arr").style.display="block"}>
                Array Error
            </button>

            <div id="arr" style={{display:"none"}}>
                <ErrorBoundary>
                    <ArrayError />
                </ErrorBoundary>
            </div>
        </div>
    );
}

export default App;
