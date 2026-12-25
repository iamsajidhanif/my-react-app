import React, { useState, useEffect } from "react";
import axios from "axios";

// 75. API Integration using Axios():

const IntegerateApi = () => {
  const [users, setUsers] = useState([]);
  //   const [error, setError] = useState("");
  //   const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );

      setUsers(response.data);
    }

    loadUsers();
  }, []);

  return (
    <div className="min-h-screen flexbg-gray-100 p-6">
      <h1 className="text-3xl text-green-600 font-bold mb-6">
        API Integration using Axios
      </h1>
      <h1 className="text-3xl font-bold mb-6 font- ">Users</h1>

      {users.map((user) => (
        <div key={user.id} className="w-60 bg-gray-200 shadow rounded-2xl p-6 mb-4">
          <h2 className="text-xl font-semibold"> {user.name} </h2>
          <p> {user.email} </p>
          <p> {user.phone} </p>
        </div>
      ))}
    </div>
  );
};

export default IntegerateApi;

// ========================================

// 75. API Integration using Fetch():

// const IntegerateApi = () => {
//   const [users, setUsers] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchUser() {
//       try {
//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users",
//         );

//         if (!response.ok) throw new Error("Failed to fetch users");
//         const data = await response.json();

//         // console.log("response: ", response);

//         setUsers(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchUser();
//   }, []);

//   if (loading) return <p className="text-center mt-10">Loading....</p>;
//   if (error) return <p className="text-red-500 text-center">{error}</p>;

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-3xl text-red-600 font-bold text-center mb-6 font- ">
//         API Integration using Fetch
//       </h1>
//       <h1 className="text-3xl font-bold text-center mb-6 font- ">
//         Users
//       </h1>

//       {users.map((user) => (
//         <div key={user.id} className="bg-gray-200 shadow rounded-2xl p-6 mb-4">
//           <h2 className="text-xl font-semibold"> {user.name} </h2>
//           <p> {user.email} </p>
//           <p> {user.phone} </p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default IntegerateApi;
