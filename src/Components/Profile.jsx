import React from "react";

import { useContext } from "react";
import { UserContext } from "../UserContext";

const Profile = () => {
  const user = useContext(UserContext);

  return (
    <>
      <div>
        <h1 className="text-xl font-semibold">
          Context API is the Solution of Props Drilling
        </h1>
        <h2>Student Name: {user.studentName}</h2>
        <p>Class: {user.class}</p>
      </div>
      <br />
      <h1 className="text-xl font-semibold">
        Context API Recommended for the followings:
      </h1>
      <ol className="list-decimal list-inside space-y-1">
        <li>User's information (if user logged in)</li>
        <li>User's cart data (in ecommerce platform)</li>
        <li>Dark theme, light theme (in a dashboard)</li>
      </ol>
    </>
  );
};

export default Profile;
