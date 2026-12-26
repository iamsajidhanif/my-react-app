import React from "react";

const Child1 = ({ name }) => {
  // Checking re-rendering
  console.log("Child re-rendering....");

  return (
    <>
      <h2 className="text-4xl md:text-4xl font-bold mx-auto mt-10">{name} </h2>
    </>
  );
};

// Without React.memo (child re-rendering)
// export default Child1;

// With React.memo (child not re-rendering)
export default React.memo(Child1);



