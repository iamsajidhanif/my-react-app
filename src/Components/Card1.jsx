import React from "react";

const Card1 = ({ title, children }) => {
  console.log(title) // NOT SHOWING IN CONSOLE
  console.log(children) // NOT SHOWING IN CONSOLE
  return (
    <div className="bg-blue-200 border rounded p-4 shadow-md mt-4 ml-4 mr-170 ">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </div>
  );
};

export default Card1;