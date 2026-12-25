import React, { useEffect, useState } from "react";

// 73. useEffect (Dependency Array without Value):
// DOM Manipulation (Example 1):

const SideEffect = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Side Effect
    document.title = `Count: ${count}`;
  }, []); // It will render on 1st rendering only because the dependency array has no value. (Not Recommended)

  return (
    <>
      <p>{count}</p>

      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Counter
      </button>
    </>
  );
};

export default SideEffect;

// ========================================

// 73. useEffect (Dependency Array with Value):
// DOM Manipulation (Example 2):

// const SideEffect = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     // Side Effect
//     console.log("Hello from useEffect")

//     document.title = `Count: ${count}`;
//   }, [count]); // It will render, whenever the "value of dependency array (count)" is changed (Recommended)

//   return (
//     <>
//       <p>{count}</p>

//       <button
//         onClick={() => {
//           setCount(count + 1);
//         }}
//       >
//         Counter
//       </button>
//     </>
//   );
// };

// export default SideEffect;

// ========================================

// 73. useEffect (Fetch API) Example:

// const SideEffect = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data));
//   }, []);

//   return (
//     <>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>{user.name}</li>
//         ))}
//       </ul>
//     </>
//   );
// };

// export default SideEffect;

// ========================================

// 73. useEffect (Cleanup Function) Example:

// const SideEffect = () => {
//   const [seconds, setseconds] = useState(0);

//   useEffect(() => {
//     const id = setInterval(() => {
//       setseconds((prev) => prev + 1);
//     }, 1000);

//     return () => { // Cleanup Function
//     // Whenever we use setInternal in useEffect, we have to clear it in "cleanup function" in order to avoid "Memory Leakage" and "Slow Down the Browser".
//       clearInterval(id);
//     };
//   }, []);

//   return (
//     <>
//       <h2>{seconds}</h2>
//     </>
//   );
// };

// export default SideEffect;
