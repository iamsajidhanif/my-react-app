import React from "react";
import { useState } from "react";

// 68. State Lifting:
// Button updating only its own value, it's not updating the counter value of other component (CounterDisplay.jsx) becuase they are managing their states inside their own. We solve this problem with "State Lifting".

const CounterDisplay = ({ count }) => {
  // const [count] = useState(0); // We don't manage local state here

  return (
    <>
    <h1 className="text-4xl text-blue-500 font-bold">68. State Lifting</h1>
      <h2 className="ml-18 text-2xl text-blue-700 font-semibold">Count: {count}</h2>
    </>
  );
};

export default CounterDisplay;
