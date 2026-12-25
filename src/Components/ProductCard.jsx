import React from "react";
import Card1 from "./Card1";

const ProductCard = ({product}) => {
    console.log(product.name) // NOT SHOWING IN CONSOLE
    console.log(product.brand) // NOT SHOWING IN CONSOLE

  return (
    <>
      {/* Component Composition: */}
      <Card1 title={product.name}>
        <p>Brand: ${product.brand}</p>
      </Card1>
    </>
  );
};

export default ProductCard;
