import React, { useEffect, useState } from "react";

// 72. Handling UI States (Loading Data):

// const HandlingUI = () => {
//   const [loading, setLoading] = useState(true);

//   // useEffect Syntax:
//   // useEffect(() => {}, [])

//   // setTimeout Syntax:
//   // setTimeout(() => {}, seconds)
//   useEffect(() => {
//     setTimeout(() => {
//       setLoading(false);
//     }, 2000);
//   }, []);

//   return (
//     <>
//       <div>
//         {loading ? <h2>Loading...</h2> : <h2>Data Loaded Successfully</h2>}
//       </div>
//     </>
//   );
// };

// export default HandlingUI;

// ========================================

// 72. Handling UI States (Error State/ Error Handling):

// const HandlingUI = () => {

//   // Error State/ Error Handling:
//   const [error] = useState(true); // We don't define Setter Function

//   return (
//     <>
//       <div>
//         {error ? <h2>Someting went wrong!</h2> : <h2>Everythin is fine</h2>}
//       </div>
//     </>
//   );
// };

// export default HandlingUI;

// ========================================

// 72. Handling UI States (Managing Empty Array from Backend):

// const HandlingUI = () => {
//   const users = []; // empty array from backend
//   // const users = ["Sajid", "Huzaifa", "Hamza"]; // array with values for testing

//   return (
//     <>
//       {users.length === 0 ? (
//         <h2>No User Found</h2>
//       ) : (
//         users.map((user, index) => <p key={index}>{user}</p>)
//       )}
//     </>
//   );
// };

// export default HandlingUI;

// ========================================

// 72. UI Handling (Final Example):

const HandlingUI = () => {
  const loading = false;
  const error = false;
  const products = ["Laptop", "LED", "Keyboard", "Mouse"];
  // const products = []; // empty array for testing

  // Handling Multiple Conditions:
  if (loading) return <h2>Loading.....</h2>;
  if (error) return <h2>Error loading products.</h2>
  if (products.length === 0) return <h2>No Product Found</h2>
  
  return (
    <>
      <ul>
        {products.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </>
  );
};

export default HandlingUI;
