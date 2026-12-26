import { useContext } from "react";
import { UserContext } from "../context/UserContext";

// 79. Context API Basic:
// Step 3: Consume Context (UserContext):

const Profile = () => {
  const user = useContext(UserContext);

  return (
    <>
      <div className="ml-1">
        <h1 className="text-xl font-semibold">
          Context API is the Solution of Props Drilling
        </h1>
        <h2>Student Name: {user.studentName}</h2>
        <p>Class: {user.class}</p>
      </div>
      <br />
      <div className="ml-1">
        <h1 className="text-xl font-semibold">Context API (Steps)</h1>
        <ol className="list-decimal list-inside space-y-1">
          <li>Create Context</li>
          <li>Create Provider</li>
          <li>Consume Context</li>
        </ol>
        <br />
      </div>

      <div className="ml-1">
        <h1 className="text-xl font-semibold">
          Context API Recommended for the followings:
        </h1>
        <ol className="list-decimal list-inside space-y-1">
          <li>User's information (if user logged in)</li>
          <li>User's cart data (in ecommerce platform)</li>
          <li>Dark theme, light theme (in a dashboard)</li>
        </ol>
      </div>
    </>
  );
};

export default Profile;
