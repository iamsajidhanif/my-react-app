import React from "react";

// This is a Welcome msg:

function Welcome() {
  const name = "Sajid Hanif";

  return (
    <>
      <div className="min-h-screen bg-gray-200">
        <br />
        <h1 className="text-4xl font-bold text-pink-700">Hi, {name}</h1>
        <br />
        <p className="text-2xl font-bold text-blue-700">
          Welcome to React.js Course
        </p>
        <button className="ml-10 mt-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition">
          Start Learning
        </button>
      </div>
    </>
  );
}

export default Welcome;
