import React from "react";

function UserProfile({ name }) {
  return (
    <div style={{ border: "1px solid gray", padding: "1rem" }}>
      <h2>User Profile</h2>
      {<UserProfile name="Henry Mbadugha" />}
      <p>Name: {name}</p>
    </div>
  );
}


// Debug Log
// Issue 1: User name not showing  
// Fix: Passed `name` prop to `UserProfile`  
// ```jsx
// {/* <UserProfile name="Henry Mbadugha" /> */}
// 
export default UserProfile;
