import React from "react";
import { useState } from "react";

// Toggle Button for Dark & Light Mode:

function Toggle() {
  const [dark, setDark] = useState(false);

  return (
    <>
      <div className="max-w-sm mx-auto p-6 mt-8 bg-gray-100 rounded-xl shadow-md border border-gray-100 grid gap-2">
        {/* Conditional Classes (Style) using Ternary Operator: */}
        <h2
          className={`text-4xl ${dark && "font-thin text-white bg-gray-700"} m-auto p-12`}
        >
          {/* <h2 className={`text-4xl ${dark ? "font-thin text-white bg-gray-700" : "font-bold text-green-700"}`}> */}
          {dark ? "Dark Mode" : "Light Mode"}
        </h2>

        <br />
        <button
          // className="ml-10 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-3 rounded-lg transition"
          className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition w-fit mx-auto"
          onClick={() => {
            setDark(!dark);
          }}
        >
          Toggle Button
        </button>
      </div>
    </>
  );
}
export default Toggle;
