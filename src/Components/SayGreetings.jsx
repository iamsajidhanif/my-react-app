import React from "react";

// 69. Events in React
// We just mention the ref of the function:
// Ref: onClick={sayHello}

const SayGreetings = () => {
  // Event Handlers:
  const sayGoodmorning = () => {
    alert("Good Morning! Students");
  };
  const sayHello = (userid) => {
    alert("Hello! Students");
  };
  const sayGoodby = () => {
    alert("Goodby! Students");
  };
  const sayGoodnight = () => {
    alert("Goodnight! Students");
  };

  return (
    <div className="mt-4">
      <button
        className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={sayGoodmorning}
      >
        Say Goodmorning
      </button>

      <button
        className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={sayHello}
      >
        Say Hello
      </button>

      <button
        className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={sayGoodby}
      >
        Say Goodby
      </button>

      <button
        className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={sayGoodnight}
      >
        Say Goodnight
      </button>
    </div>
  );
};

export default SayGreetings;
