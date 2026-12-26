import Child1 from "./Child1";
import { useState } from "react";

const ChildMemo = () => {
  const [count, setCount] = useState(0);
  const [name] = useState("Sajid Hanif");

  const onClickHandler = () => {
    setCount(count + 1);
  };

  return (
    <>
      <div className="max-w-sm mx-auto p-6 mt-8 bg-gray-100 rounded-xl shadow-md border border-gray-100 grid gap-2">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight m-auto">
          {count}
        </h1>

        <button
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg w-fit mx-auto"
          onClick={onClickHandler}
        >
          Increase
        </button>
        <Child1 name={name} />
      </div>
    </>
  );
};

export default ChildMemo;
