import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Nosotros() {

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">
          Quiénes Somos
        </h2>

        <div className="card mb-4">

          <div className="card-body">

            <h4>Misión</h4>

            <p>
              Ofrecer mangas y figuras de alta calidad
              a la comunidad geek.
            </p>

          </div>

        </div>

        <div className="card">

          <div className="card-body">

            <h4>Visión</h4>

            <p>
              Ser la tienda líder de cultura otaku
              en la región.
            </p>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Nosotros;