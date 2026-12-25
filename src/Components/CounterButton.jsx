import React from "react";
import { useState } from "react";

// 68. State Lifting:
// Button updating only its own value, it's not updating the counter value of other component (CounterDisplay.jsx) becuase they are managing their states inside their own. We solve this problem with "State Lifting".

const CounterButton = ({ setCount }) => {
  //   const [count, setCount] = useState(0); // We don't manage local state here

  const onClickHandlerIncr = () => {
    setCount((prev) => prev + 1);
  };

  const onClickHandlerDecr = () => {
    setCount((prev) => prev - 1);
  };

  return (
    <>
      <br />
      <button
        className="ml-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={onClickHandlerIncr}
      >
        Increment
      </button>

      <button
        className="ml-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={onClickHandlerDecr}
      >
        Decrement
      </button>

      <p>
        68. State Lifting: We have two seperate components 1. CounterDisplay.jsx
        and 2. CounterButton.jsx, and we are managing their states with the help
        of Parent component App.jsx
      </p>
    </>
  );
};

export default CounterButton;
