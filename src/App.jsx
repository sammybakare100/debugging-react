import React, { Component } from "react";
import UserProfile from "./components/Counter";
import Counter from "./components/UserProfile";

class App extends Component {
  render() {
    return (
      <div className="App">
        <h1>Debug Checkpoint</h1>

        {<UserProfile name="Henry Mbadugha" />}
        <UserProfile />

        <Counter />
      </div>
    );
  }
}



// Debug Log
// Issue 1: User name not showing  
// Fix: Passed `name` prop to `UserProfile`  
// ```jsx
// {/* <UserProfile name="Henry Mbadugha" /> */}
// 

export default App;
