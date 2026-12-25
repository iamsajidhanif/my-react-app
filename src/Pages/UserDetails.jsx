import React from "react";
import { users } from "../data/users";
import { Link, useParams } from "react-router-dom";

const UserDetails = () => {
  const { id } = useParams(); // React Router Hook

  const user = users.find((item) => item.id === id);
  // "users" is an array of objects.
  // ".find()" is a JavaScript array method.
  // "item" represents each user object during iteration.
  // "item.id === id" checks whether the user's ID matches the ID from the URL.
  // If a match is found, ".find()" returns that "user object".
  // If no match is found, it returns "undefined".

  if (!user) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">User not found</h1>

        <Link to="/users" className="mt-4 inline-block text-blue-600 underline">
          Back to users
        </Link>
      </div>
    );
  }

  return (
    <section className="rounded-4xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
        URL Parameter Example 1
      </p>

      <h1 className="mt-2 text-3xl font-bold">{user.name}</h1>
      <p className="mt-2 text-slate-600">{user.role}</p>
      <p className="text-slate-600 font-semibold">{user.city}</p>

      <div className="mt-5 rounded-xl bg-slate-100 p-4 font-mono text-sm">
        Current URL param id = {id}
      </div>

      <Link to="/users" className="mt-6 inline-block text-blue-600 underline">
        Back to users
      </Link>
    </section>
  );
};

export default UserDetails;
