import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Reembolso() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>Política de Reembolso</h2>

        <p>
          Los productos podrán solicitar devolución
          dentro de los primeros 10 días posteriores
          a la compra.
        </p>

        <p>
          El producto deberá encontrarse en perfecto
          estado y conservar su embalaje original.
        </p>

        <p>
          No se aceptarán devoluciones por daños
          ocasionados por mal uso del cliente.
        </p>

      </div>

      <Footer />
    </>
  );
}

export default Reembolso;