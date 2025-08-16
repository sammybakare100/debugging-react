import React, { Component } from "react";

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

 
  componentDidMount() {
    setInterval(() => {
      this.setState({ count: this.state.count + 1 });
    }, 1000);
  }

  render() {
    return (
      <div style={{ border: "1px solid blue", padding: "1rem" }}>
        <h2>Counter</h2>
        <p>Count: {this.state.count}</p>
      </div>
    );
  }
}

// Fixed
// componentDidMount() {
//   setInterval(() => {
    // this.setState({ count: this.state.count + 1 });
//   }, 1000);
// }


export default Counter;
