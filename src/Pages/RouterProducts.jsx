import React from "react";
import Home from "./Home";
import Products from "./Products";
import ProductDetails from "./ProductDetails";

import { Link, NavLink, Route, Routes } from "react-router-dom";
import UserDetails from "./UserDetails";

// 78. React Router Part 3

const linkClass = ({ isActive }) =>
  isActive
    ? "rounded-lg bg-blue-600 px-4 py-2 text-white"
    : "rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-200";

const RouterProducts = () => {
  return (
    <>
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <nav className="border-b bg-white shadow-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link to="/" className="text-xl font-bold text-blue-700">
              Router Demo 2: Products
            </Link>

            <div className="flex gap-2">
              <NavLink to="/" className={linkClass}>
                Home
              </NavLink>
              <NavLink to="/products" className={linkClass}>
                Products
              </NavLink>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-5xl px-6 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:prodId" element={<ProductDetails />} />
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </main>
      </div>
    </>
  );
};

export default RouterProducts;
