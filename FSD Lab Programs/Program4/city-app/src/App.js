// Demonstrate all the methods of mounting and updating phase of react class Component by changing the city name from “Mysore” 
// to “Bangalore” after 2 seconds and display the same.

import React, { Component } from "react";

class App extends Component {

    constructor() {
        super();
        this.state = { city: "Mysore" };
        console.log("1. Constructor");
    }

    static getDerivedStateFromProps() {
        console.log("2. getDerivedStateFromProps");
        return null;
    }

    componentDidMount() {
        console.log("4. componentDidMount");

        setTimeout(() => {
            this.setState({ city: "Bangalore" });
        }, 2000);
    }

    shouldComponentUpdate() {
        console.log("5. shouldComponentUpdate");
        return true;
    }

    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log("6. getSnapshotBeforeUpdate:", prevState.city);
        return null;
    }

    componentDidUpdate() {
        console.log("7. componentDidUpdate");
    }

    render() {
        console.log("3. Render");

        return (
            <div>
                <h2>React Class Component</h2>
                <h3>City: {this.state.city}</h3>
            </div>
        );
    }
}

export default App;
