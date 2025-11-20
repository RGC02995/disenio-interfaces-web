import React from "react";
import "./OfferProducts.css";

const OfferProducts = () => {
  return (
    <div className="offer-products-container">
      <h2 className="title-offers">Más vendidos</h2>
      <div className="products-cards-offers">
        <div className="product-card-container">
          <div className="product-card-offer">
            <h3 className="product-name-offer">Zapatilla Deportiva X</h3>
            <div className="price-container-offer">
              <p className="product-price-offer">$120.00</p>
              <p className="product-discounted-price-offer">$90.00</p>
            </div>
          </div>
          <div className="product-card-offer">
            <h3 className="product-name-offer">Bota Casual Y</h3>
            <div className="price-container-offer">
              <p className="product-price-offer">$150.00</p>
              <p className="product-discounted-price-offer">$110.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferProducts;
