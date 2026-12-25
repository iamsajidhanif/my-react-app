import React from "react";

// This is a Fruit list throu map method:

function FruitList() {
  const fruits = ["Apple", "Banana", "Orange", "Grapes"];

  return (
    <>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {index}. {fruit}
          </li>
        ))}
      </ul>
    </>
  );
}

export default FruitList;
