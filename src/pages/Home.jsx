import React from "react";
import "./Home.css";
import CardCategory from "../components/CardCategory.jsx";
import OfferProducts from "../components/OfferProducts.jsx";
import Title from "../components/Layout/Title/Title.jsx";
const Home = () => {
  return (
    <>
      <Title />
      <CardCategory />
      <OfferProducts />
    </>
  );
};

export default Home;
