
import React, { useEffect, useRef } from "react";

// 83. useRef Hook:

const InputActiveRef = () => {
  const InputRef = useRef(null);

  useEffect(() => {
    InputRef.current.focus();
  }, []);

  return (
    <div className="p-6">
      <input
        ref={InputRef}
        placeholder="Type here...."
        className="border-2 p-2 rounded"
      />
    </div>
  );
};

export default InputActiveRef;
