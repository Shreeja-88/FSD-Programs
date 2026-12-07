//1) explain jsx and how it differs from HTML. Differentiate between function components and class components, 
// and between state and props, with a suitable example for each.

import React, { useState } from "react";
import "./App.css";

function WelcomeFunction() {
  return <h2>Welcome to React using Function Component!</h2>;
}

class WelcomeClass extends React.Component {
  render() {
    return <h2>Welcome to React using Class Component!</h2>;
  }
}

function Student(props) {
  return (
    <h3>Student Name: {props.name}</h3>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Counter: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

function App() {
  return (
    <div className="container">

      <h1>React JS Lab Program</h1>

      <h2>1. JSX Example</h2>
      <p>This is JSX written inside JavaScript.</p>

      <h2>2. Function Component</h2>
      <WelcomeFunction />

      <h2>3. Class Component</h2>
      <WelcomeClass />

      <h2>4. Props Example</h2>
      <Student name="Shreeja" />

      <h2>5. State Example</h2>
      <Counter />

    </div>
  );
}

export default App;
