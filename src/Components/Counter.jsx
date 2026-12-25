import React from "react";
import { useState } from "react";

// Counter with Increment, Decrement & Reset Buttons:

function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <>
      <div className="mt-4 items-center justify-center text-5xl font-bold">
        <h1>Counter: {counter}</h1>
      </div>

      <br />

      <div>
        <button
          className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
          onClick={() => {
            setCounter(counter + 1);
          }}
        >
          &nbsp;+&nbsp;
        </button>

        <button
          className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
          onClick={() => {
            setCounter(counter - 1);
          }}
        >
          &nbsp; - &nbsp;
        </button>

        <button
          className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
          onClick={() => {
            setCounter(0);
          }}
        >
          Reset
        </button>
      </div>
    </>
  );
}
export default Counter;
