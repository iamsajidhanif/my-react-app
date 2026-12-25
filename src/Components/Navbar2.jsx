import React from "react";

// The following imports are related to pages (react-router):
import { NavLink } from "react-router-dom";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";

// 77. React Router Part 2 (NavLink):

function Navbar2() {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"}`;

  return (
    <>
      <nav className="flex gap-3 p-4 bg-gray-100">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>
        <NavLink to="/contact" className={linkStyle}>
          Contact
        </NavLink>
      </nav>
    </>
  );
}

export default Navbar2;
