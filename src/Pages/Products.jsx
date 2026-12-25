import React from "react";
import { products } from "../data/products";
import { Link, useSearchParams } from "react-router-dom";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // IMPORTAN:
  const searchText = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    function updateSearch(value) {
      setSearchParams({
        q: value,
        category,
      });
    }

    function clearFilters() {
      setSearchParams({});
    }

    // To be completed...

    return matchesSearch && matchesCategory;
    
  });

  return (
    <section>
      <h1 className="text-3xl font-bold">Products</h1>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.prodId}
            className="rounded-4xl bg-white p-5 shadow-sm"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>

            <Link
              to={`/products/${product.prodId}`}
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

export default Products;
