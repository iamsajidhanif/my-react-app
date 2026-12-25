import React from "react";
import { users } from "../data/users";
import { Link } from "react-router-dom";

const Users = () => {
  return (
    <section>
      <h1 className="text-3xl font-bold">Users</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-4">
        {users.map((user) => (
          <div key={user.id} className="rounded-4xl bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold">{user.name}</h2>

            <Link
              to={`/users/${user.id}`}
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover: bg-blue-700"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Users;
