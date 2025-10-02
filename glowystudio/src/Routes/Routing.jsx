import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../Components/Home/Home"
import Login from "../Components/Inicio Sesion/Login"
import Reservar from "../Components/Reservas/Reservar"
function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reservar" element={<Reservar/>}/>
      </Routes>
    </Router>
  );
}

export default Routing;