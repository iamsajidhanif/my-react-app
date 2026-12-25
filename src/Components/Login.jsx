import React from "react";

//  This is a Login page with Ternary Operator:

// function Login() {
//   const isLoggedIn = true;

//   return (
//     <>
//       <div className="min-h-screen flex items-center justify-center text-5xl font-bold">
//         {isLoggedIn ? (
//           <p className="text-green-600">Login successful</p>
//         ) : (
//           <p className="text-red-600">Invalid user</p>
//         )}
//       </div>
//     </>
//   );
// }

// export default Login;

// ========================================

function Login() {
  const isLoggedIn = true;

  return (
    <>
      <div className="min-h-screen flex items-center justify-center text-5xl font-bold">
        {isLoggedIn ? (
          <p className="text-green-600">Welcome! User</p>
        ) : (
          <button className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-4 px-3 rounded-lg transition">
            Login
          </button>
        )}
      </div>
    </>
  );
}

export default Login;
