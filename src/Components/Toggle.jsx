import React from "react";
import { useState } from "react";

// Toggle Button for Dark & Light Mode:

function Toggle() {
  const [dark, setDark] = useState(false);

  return (
    <>
        {/* Conditional Classes (Style) using Ternary Operator: */}
        <h2 className={`text-4xl ${dark && "font-thin text-white bg-gray-700"}`}>
        {/* <h2 className={`text-4xl ${dark ? "font-thin text-white bg-gray-700" : "font-bold text-green-700"}`}> */}
        {dark ? "Dark Mode" : "Light Mode"}
      </h2>

      <br />
      <button
        className="ml-10 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={() => {
          setDark(!dark);
        }}
      >
        Toggle Button
      </button>
    </>
  );
}
export default Toggle;
