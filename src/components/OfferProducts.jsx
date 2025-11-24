import React from "react";
import "./OfferProducts.css";
import { useAPIFILM } from "../api/api.js";
import { Link } from "react-router-dom";

const OfferProducts = () => {
  const { films } = useAPIFILM();

  return (
    <div className="offer-products-container">
      <h2 className="title-offers">Más vendidos</h2>
      {films.length > 0 && (
        <div className="products-cards-offers">
          <div className="product-card-container">
            {films.map((film, index) => (
              <Link
                to={`/details/${film.imdbID + index}`}
                key={film.imdbID}
                state={{ filmData: film }}
              >
                <div key={film.Title + index} className="product-card-offer">
                  <div className="products-cards-title">{film.Title}</div>
                  <img
                    src={film.Poster}
                    alt={film.Title}
                    className="img-poster"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferProducts;
