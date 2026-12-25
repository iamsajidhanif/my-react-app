import React, { useState } from "react";

// 67. State with Objects: Update object

// const UpdateObj = () => {
//   const [student, setStudent] = useState({
//     rollNo: 101,
//     name: "Hamza",
//     age: 12,
//     class: "4",
//   });

//   const onClickHandler = () => {
//     setStudent({
//       ...student,
//       class: "5",
//     });
//   };

//   return (
//     <>
//       <p>{student.rollNo}</p>
//       <p>{student.name}</p>
//       <p>{student.age}</p>
//       <p>{student.class}</p>

//       <button
//       className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
//        onClick={onClickHandler}>Change Class</button>
//     </>
//   );
// };

// export default UpdateObj;

// ========================================

// 67. State with Objects: Update nested object

// const UpdateObj = () => {
//   const [user, setUser] = useState({
//     name: "Hamza",
//     age: 12,
//     address: {
//       area: "DHA",
//       city: "Karachi",
//     },
//   });

//   const onClickHandler = () => {
//     setUser({
//       ...user,
//       address: {
//         ...user.address,
//         area: "Clifton"
//       },
//     });
//   };

//   return (
//     <>
//       <p>{user.name}</p>
//       <p>{user.age}</p>
//       <p>{user.address.city}</p>
//       <p>{user.address.area}</p>

//       <button
//         className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
//         onClick={onClickHandler}
//       >
//         Change Area
//       </button>
//     </>
//   );
// };

// export default UpdateObj;

// ========================================

// 67. State with Objects: Update Array adding element

const UpdateObj = () => {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Orange", "Mango"]);

  const onClickHandler = () => {
    setFruits([...fruits, "Grapes"]);
  };

  return (
    <>
      {fruits.map((fruit, index) => (
        // console.log(fruit);
        <p key={index}>{fruit}</p>
      ))}

      <button
        className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition"
        onClick={onClickHandler}
      >
        Add Fruit
      </button>
    </>
  );
};

export default UpdateObj;

