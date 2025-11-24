import React from "react";
import "./CardCategory.css";
import { Link } from "react-router-dom";
const categories = {
  Accion: [],
  Aventuras: [],
  Comedia: [],
  Romance: [],
};
const CardCategory = () => {
  return (
    <div className="card-category-container">
      <h2>Categorias</h2>
      <div className="categories-container">
        {Object.keys(categories).map((category) => (
          <Link to={`/${category.toLowerCase()}`} key={category}>
            <div key={category} className="category-card">
              <p className="category-title">{category}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CardCategory;
