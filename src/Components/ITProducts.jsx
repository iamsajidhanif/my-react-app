import React from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Laptop",
    brand: "USA",
  },
  {
    id: 2,
    name: "iPad",
    brand: "UK",
  },
];

const ITProducts = () => {
  return (
    <div className="grid gap-4">
      {products.map((p) => {
        <ProductCard product={p} />;
        {
        //   console.log(p.id); // SHOWING IN CONSOLE
        }
        {
        //   console.log(p); // SHOWING IN CONSOLE
        }
      })}
    </div>
  );
};

export default ITProducts;
