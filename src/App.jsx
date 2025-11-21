import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Details from "./pages/Details/Details.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/Details/:id" element={<Details />}></Route>
    </Routes>
  );
}

export default App;
