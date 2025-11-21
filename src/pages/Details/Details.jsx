import React from "react";
import "./Details.css";
import { useLocation } from "react-router-dom";

const Details = () => {
  const location = useLocation();
  const { filmData } = location.state || {};
  return <div>{filmData.Title}</div>;
};

export default Details;
