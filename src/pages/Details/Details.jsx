import React from "react";
import "./Details.css";
import { useLocation } from "react-router-dom";
import { getRandomNumber } from "../../utils/randomNumber.js";

const Details = () => {
  const location = useLocation();
  const { filmData } = location.state || {};
  return (
    <div className="details-container">
      <h1>Detalles sobre la película</h1>
      <h2>{filmData.Title}</h2>
      <div className="film-details">
        <figure className="film-figure">
          <div className="image-caption-container">
            <img src={filmData.Poster} alt={filmData.Title} />
            <figcaption>
              <h3>Psinopsis:</h3>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore
              incidunt voluptas dolorem omnis, reiciendis consectetur. Quidem
              minus nesciunt sunt molestias magnam aliquam. Vitae dolores
              maiores dicta iure? Repellat, totam omnis. Rem neque explicabo
              enim omnis non. Aliquid recusandae amet accusamus consequuntur.
              Itaque incidunt, illo, eaque consequuntur quaerat dolorum ipsum,
              aperiam facilis ad dolore provident animi a id quia quos ea.
              Inventore delectus voluptates fuga quaerat! Totam eum sapiente
              soluta aliquid architecto hic sit obcaecati quia. Esse iure culpa,
              ea numquam aliquam incidunt fuga blanditiis exercitationem ullam
              laudantium provident aut rerum?
            </figcaption>
          </div>
        </figure>
        <div className="film-info">
          <p>
            <strong>Year:</strong> {filmData.Year}
          </p>
          <p>
            <strong>Type:</strong> {filmData.Type}
          </p>
          <p>
            <strong>Price: {getRandomNumber()} €</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Details;
