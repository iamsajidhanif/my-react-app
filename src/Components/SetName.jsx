import React from "react";
import { useState } from "react";

// Setting Name in Input Field with useState:

function SetName() {
  const [name, setName] = useState("");

  return (
    <>
      <input
        placeholder="Enter your name"
        className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <br />
      <br />
      <h2 className="ml-4 font-bold">Welcome, {name} </h2>
    </>
  );
}
export default SetName;
