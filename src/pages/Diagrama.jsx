import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Diagramas() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">
          Diagrama de Clase
        </h2>

        <div className="card mb-4">

          <div className="card-body">
            <img
                src="/img/diagrama.png"
                alt="Diagrama de clases del sistema"
                className="img-fluid"
                />

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Diagramas;