import React from "react";

// 69. Events in React:

function SynthEvent() {
  const onClickHandler = (event) => {
    console.log(event); // We get "SyntheticBaseEvent", check in console
    console.log(event.target); // We get "HTML element", check in consloe
  };

  return (
    <>
      <button
        placeholder="Enter your name"
        onClick={onClickHandler}
        className="ml-4 mt-4 border-2 border-gray-900 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
      >
        Check Synthetic Event
      </button>
    </>
  );
}
export default SynthEvent;

