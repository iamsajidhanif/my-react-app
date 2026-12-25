import React from "react";
import { useState } from "react";

// 70. Forms Part 1:
// Setting Name in Input Field with useState:

function ChangeInput() {
  const [name, setName] = useState("");

  // onChange Event Handler:
  const onChangeHandler = (e) => {
    setName(e.target.value);
    console.log(e.target.value); // We can check the input value in console
  };

  return (
    <>
      <input
        placeholder="Enter your name"
        className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
        value={name}
        onChange={onChangeHandler}
      />
      <br />
      <br />
      <h2 className="ml-4 font-bold">Welcome, {name} </h2>
    </>
  );
}
export default ChangeInput;
