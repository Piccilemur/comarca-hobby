import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";




function Terminos() {

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>
          Términos y Condiciones
        </h2>

        <div className="card mt-4">

          <div className="card-body">

            <p>
              Las compras están sujetas a disponibilidad
              de stock.
            </p>

            <p>
              Los precios publicados pueden variar sin
              previo aviso.
            </p>

            <p>
              Este sitio corresponde a una simulación
              académica desarrollada para fines
              educativos.
            </p>

            <hr />

            <h4>Políticas Relacionadas</h4>
            <div className="d-flex flex-column gap-2">

              <Link className="btn btn-outline-primary" to="/Privacidad">
                Política de Privacidad
              </Link>

              <Link className="btn btn-outline-warning" to="/reembolso">
                Política de Reembolso
              </Link>

              <Link className="btn btn-outline-success" to="/envios">
                Política de Envíos
              </Link>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Terminos;