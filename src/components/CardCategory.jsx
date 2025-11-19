import React from "react";
import "./CardCategory.css";

const categories = {
  Deportivas: [],
  Casual: [],
  Botas: [],
  Sandalias: [],
};
const CardCategory = () => {
  return (
    <div>
      <div className="categories-container">
        {Object.keys(categories).map((category) => (
          <div key={category} className="category-card">
            <h2 className="category-title">{category}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardCategory;
