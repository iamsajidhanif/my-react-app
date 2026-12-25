import React from "react";

function Grade() {
  let marks = 35;
  let result = "";

  return (
    <>
      <p className="text-3xl font-bold">Your Result:</p>

      <p
        className={`text-3xl font-bold text-green-600 ${marks < 40 && "text-red-700"}`}
      >
        {result}

        {marks >= 90
          ? "Topper"
          : marks >= 80
            ? "A1 Grade"
            : marks >= 70
              ? "A Grade"
              : marks >= 60
                ? "B Grade"
                : marks >= 50
                  ? "C Grade"
                  : marks >= 40
                    ? "D Grade"
                    : "Sorry! You are Fail"}
      </p>
    </>
  );
}

export default Grade;
