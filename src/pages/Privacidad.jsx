import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function Privacidad() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>Política de Privacidad</h2>

        <p>
          La Comarca del Hobby se compromete a proteger
          la información personal de sus clientes.
        </p>

        <p>
          Los datos recopilados mediante formularios
          serán utilizados únicamente para fines de
          contacto, registro y gestión de compras.
        </p>

        <p>
          No compartiremos información personal con
          terceros sin autorización del usuario.
        </p>

      </div>

      <Footer />
    </>
  );
}

export default Privacidad;