import React from "react";
import { useState } from "react";

// 66. State Basics: DOM is not updating with JS

// function Count() {
//   let count = 0;

//   return (
//     <>
//       <h1 className="ml-22 mt-4 items-center justify-center text-green-600 text-3xl font-bold">
//         {count}
//       </h1>
//       <button
//         className="ml-12 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
//         onClick={() => {
//           count++;
//           console.log(count);
//         }}
//       >
//         Incremant
//       </button>
//       <p>Increment without using State</p>
//       <p>
//         it's not updating the DOM, but we can check the increment in console.
//       </p>
//     </>
//   );
// }
// export default Count;

// ========================================

// 66. State Basics: DOM can be updated with useState

function Count() {
  let [count, setCount] = useState(0);

  return (
    <>
      <div className="ml-14 mt-4 items-center justify-center text-green-600 text-3xl font-bold">
        <h1>{count}</h1>
      </div>
      <br />
      <div>
        <button
          className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
          onClick={() => {
            setCount(count + 1);
            // console.log(count);
          }}
        >
          Incremant
        </button>
        <br />
        <br />
        <p>Increment with using State</p>
        <p>The DOM is updating now due to useState</p>
      </div>
    </>
  );
}
export default Count;
