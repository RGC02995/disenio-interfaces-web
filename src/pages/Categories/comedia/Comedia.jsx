import React from "react";
import OfferProducts from "../../../components/OfferProducts";
import "../Categories.css";
import { useAPIFILM } from "../../../api/api.js";

import { Link } from "react-router-dom";

const Comedia = () => {
  const { films } = useAPIFILM();
  return (
    <div className="div-container">
      <h2>Comedia</h2>
      <ul>
        {films.map((film, index) => (
          <Link
            to={`/details/${film.imdbID + index}`}
            key={film.imdbID}
            state={{ filmData: film }}
          >
            <li key={film.imdbID + index}>
              {film.Title}
              <p>Ver detalles</p>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default Comedia;
