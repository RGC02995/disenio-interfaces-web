fetch("https://www.omdbapi.com/?apikey=6e153115&s=batman")
  .then((response) => response.json())
  .then((data) => console.log(data));
