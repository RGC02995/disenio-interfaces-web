import { useState, useEffect } from "react";

export const useAPIFILM = () => {
  const [films, setFilms] = useState([]);
  useEffect(() => {
    fetch("https://www.omdbapi.com/?apikey=6e153115&s=harry+potter")
      .then((response) => response.json())
      .then((data) => {
        setFilms(data.Search || []);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return { films };
};
