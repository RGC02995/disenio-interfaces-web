import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Details from "./pages/Details/Details.jsx";
import Accion from "./pages/Categories/accion/Accion.jsx";
import Aventuras from "./pages/Categories/aventuras/Aventuras.jsx";
import Comedia from "./pages/Categories/comedia/Comedia.jsx";
import Romance from "./pages/Categories/romance/Romance.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/accion" element={<Accion />}></Route>
      <Route path="/aventuras" element={<Aventuras />}></Route>
      <Route path="/comedia" element={<Comedia />}></Route>
      <Route path="/romance" element={<Romance />}></Route>
      <Route path="/Details/:id" element={<Details />}></Route>
    </Routes>
  );
}

export default App;
