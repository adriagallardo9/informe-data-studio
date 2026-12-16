import { NavLink, Route, Routes } from "react-router-dom";
import Inici from "./pages/Inici";
import Informes from "./pages/Informes";

export default function App() {
  return (
    <>
      <header className="capcalera">
        <h1>PratShop</h1>
        <nav>
          <NavLink to="/" end>
            Inici
          </NavLink>
          <NavLink to="/informes">Informes</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Inici />} />
        <Route path="/informes" element={<Informes />} />
      </Routes>
    </>
  );
}
