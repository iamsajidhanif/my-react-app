import React from "react";

// 80. Reusable Components & Patterns:

const Button = ({ text, color = "blue", onClick }) => {
  return (
    <>
      <button
        onClick={onClick}
        className={`bg-${color}-500 text-black mt-2 ml-2 px-4 py-2 rounded`}
      >
        {text}
      </button>
    </>
  );
};

export default Button;
