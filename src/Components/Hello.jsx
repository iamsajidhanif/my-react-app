import React from "react";

// This is a Hello msg:

function Hello() {
  const name = "Sajid Hanif";

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <h1 className="text-5xl font-bold text-blue-700">Hello! {name}</h1>
      </div>
    </>
  );
}

export default Hello;
