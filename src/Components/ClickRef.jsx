
import React, { useRef } from "react";

const ClickRef = () => {
  const clicks = useRef(0);

  const handleClick = () => {
    clicks.current++;

    console.log(clicks.current); // for testing clicks
  };

  return (
    <div className="p-8">
      <button
        onClick={handleClick}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Click Me
      </button>
    </div>
  );
};

export default ClickRef;
