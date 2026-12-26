import React from "react";
import { useState, useMemo } from "react";

// 84. useMemo - expensiveCalculation:

const FactorialMemo = () => {
  const [number, setNumber] = useState(0);
  const [count, setCount] = useState(0);

  // const result = factorial(number); // without useMemo
  const result = useMemo(() => factorial(number), [number]); // with useMemo

  return (
    <>
      <div className="p-6 rounded-2xl bg-linear-to-br from-[#020086] via-[#090979] to-[#3894A6] shadow-md border border-blue-500 w-fit grid gap-6 mx-auto mt-8">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-400">
          Factorial: {result}{" "}
        </h2>
        <div>

          <input
            className="w-full px-4 py-3 bg-gray-200 text-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
          ></input>

        </div>

        <button
          className="text-lg px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-lg hover:opacity-90 transition"
          onClick={() => setCount(count + 1)}
        >
          Counter: {count}
        </button>
      </div>
    </>
  );
};

export default FactorialMemo;
