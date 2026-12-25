import React from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";

const ProductDetails = () => {
  const { prodId } = useParams();
  const product = products.find((item) => item.prodId === prodId);

  if (!product) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-red-600">Product not found</h1>
        <Link
          to="/products"
          className="mt-4 inline-block text-blue-600 underline"
        >
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <section className="rounded-4xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
        URL Parameter Example 2
      </p>

      <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
      <p className="mt-2 text-slate-600">Brand: <strong>{product.brand}</strong></p>
      <p className="text-slate-600">Made in: <strong>{product.made}</strong></p>

      <div className="mt-5 rounded-xl bg-slate-100 p-4 font-mono text-sm">
        Current URL param id = {prodId}
      </div>

      <Link
        to="/products"
        className="mt-6 inline-block text-blue-600 underline"
      >
        Back to products
      </Link>
    </section>
  );
};

export default ProductDetails;
