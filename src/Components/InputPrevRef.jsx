import React, { useState, useEffect, useRef } from "react";

// 83. useRef Hook:

const InputPrevRef = () => {
  const [name, setName] = useState("");
  const previousVal = useRef("");

  useEffect(() => {
    previousVal.current = name;
  }, [name]);

  const handleonChange = (e) => setName(e.target.value);

  return (
    <div className="p-6">
      <input
        value={name}
        className="border-2 p-2 rounded"
        onChange={handleonChange}
      />
      <p className="font-semibold mt-2">Current Value: {name}</p>
      <p className="font-semibold">Previous Value: {previousVal.current}</p>
    </div>
  );
};

export default InputPrevRef;
