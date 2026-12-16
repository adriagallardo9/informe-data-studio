import { Link } from "react-router-dom";

export default function Inici() {
  return (
    <main>
      <h2>Benvingut a PratShop</h2>
      <p>
        Consulta les vendes de la botiga a la pàgina d'
        <Link to="/informes">Informes</Link>.
      </p>
    </main>
  );
}
