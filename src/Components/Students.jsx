import React from "react";

// Reusability of components:
// We receive an Object in Props:
// Receiving Props from parent component "App.jsx"

function Students(props) {
  console.log("Props:", props);

  return (
    <>
      <h1>Name: {props.name}</h1>
      <h1>Age: {props.age}</h1>
      <h1>City: {props.city}</h1>
    </>
  );
}

export default Students;

// ========================================

// Destructuring the Props:
// We destructure the props to avoid dot notation:

// function Students({ name, age, city }) {
//   return (
//     <>
//       <h1>Name: {name}</h1>
//       <h1>Age: {age}</h1>
//       <h1>City: {city}</h1>
//     </>
//   );
// }

// export default Students;

// ========================================

// Default Value (name = "Unknown") of Props:

// function Students({ name = "Unknown", age, city }) {
//   return (
//     <>
//       <h1>Name: {name}</h1>
//       <h1>Age: {age}</h1>
//       <h1>City: {city}</h1>
//     </>
//   );
// }

// export default Students;
