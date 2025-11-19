import React from "react";
import "./Home.css";
import CardCategory from "../components/CardCategory.jsx";
import OfferProducts from "../components/OfferProducts.jsx";
const Home = () => {
  return (
    <>
      <h1 className="title-shop">ZapaShop</h1>
      <CardCategory />
      <OfferProducts />
    </>
  );
};

export default Home;
