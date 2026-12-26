import { useState, useCallback } from "react";

// 85. useCallback Hook:
// NOTE: Re-rendering problem exists, find the solution later.

const IncrCallback = () => {
  const [count, setCount] = useState(0);

  // Without useCallback():
  // const increment = () => {
  //   setCount((c) => c + 1);
  //   console.log("Check re-rendering....")
  // };

  // With useCallback():
  const increment = useCallback(() => {
    setCount((c) => c + 1);
    console.log("Checking....");
  }, []);

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-200 to-indigo-400 shadow-md border border-blue-500 max-w-sm grid gap-6 mx-auto mt-4">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mx-auto">
        {count}
      </h1>

      <button
        className="bg-blue-600 text-white px-5 py-2.5 rounded-lg w-fit mx-auto"
        onClick={increment}
      >
        Increment
      </button>
    </div>
  );
};

export default IncrCallback;
