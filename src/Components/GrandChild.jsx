import React from "react";

// 65. Props Part 2:
// Prop Drilling (Receiving the Prop from "App to Parent to Child to GrandChild"):

function GrandChild({ studentName }) {

  return (
    <div style={{ border: "2px solid red", padding: "10px", margin: "10px" }}>
      <h2 className="text-2xl flex justify-center">GrandChild Component</h2>

      <h3 className="text-purple-600 font-bold text-2xl flex justify-center">
        Student Name: {studentName}
      </h3>
    </div>
  );
}
export default GrandChild;
