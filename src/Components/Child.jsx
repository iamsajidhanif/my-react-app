import React from "react";
import GrandChild from "./GrandChild";

// 65. Props Part 2:
// Prop Drilling (Receiving the Prop from "App to Parent to Child to GrandChild"):

function Child({ studentName }) {
  
  return (
    <div style={{ border: "2px solid green", padding: "10px", margin: "10px" }}>
      <h2 className="text-2xl flex justify-center">Child Component</h2>

      {/* Passing the same Prop again to GrandChild */}
      <GrandChild studentName={studentName} />
    </div>
  );
}
export default Child;
