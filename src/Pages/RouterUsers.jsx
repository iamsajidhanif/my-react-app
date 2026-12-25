import React from "react";
import Home from "./Home";
import Users from "./Users";
import UserDetails from "./UserDetails";
import { Link, NavLink, Route, Routes } from "react-router-dom";

// 78. React Router Part 3

const RouterUsers = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "rounded-lg bg-blue-600 px-4 py-2 text-white"
      : "rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-200";

  return (
    <>
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <nav className="border-b bg-white shadow-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link to="/" className="text-xl font-bold text-blue-700">
              Router Demo 1: Users
            </Link>

            <div className="flex gap-2">
              <NavLink to="/" className={linkClass}>
                Home
              </NavLink>
              <NavLink to="/users" className={linkClass}>
                Users
              </NavLink>

              {/* <NavLink to="/products" className={linkClass}>
            Products
              </NavLink> */}
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />

            {/* :id represents a dynamic URL parameter */}
            <Route path="/users/:id" element={<UserDetails />} />

            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </main>
      </div>
    </>
  );
};

export default RouterUsers;
