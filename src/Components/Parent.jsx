import React from "react";
import Child from "./Child";

// 65. Props Part 2:
// Prop Drilling (Receiving the Prop from "App to Parent to Child to GrandChild"):

function Parent({ studentName }) {
  return (
    <div style={{ border: "2px solid blue", padding: "10px", margin: "10px" }}>
      <h2 className="text-2xl flex justify-center">Parent Component</h2>

      {/* Passing the Prop to Child */}
      <Child studentName={studentName} />
    </div>
  );
}
export default Parent;
