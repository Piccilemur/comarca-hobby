import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          La Comarca del Hobby
        </Link>

        <div className="ms-auto d-flex gap-2">

          <Link className="btn btn-outline-light" to="/">
            Inicio
          </Link>

          <Link className="btn btn-outline-light" to="/contacto">
            Contacto
          </Link>

          <Link className="btn btn-outline-light" to="/nosotros">
            Nosotros
          </Link>

          <Link className="btn btn-outline-light" to="/clientes">
            Clientes
          </Link>

          <Link className="btn btn-outline-light" to="/terminos">
            Términos
          </Link>

          <Link className="btn btn-outline-light" to="/requerimientos">
            Requerimientos
          </Link>

          <Link className="btn btn-outline-light" to="/Diagramas">
            Diagramas
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;