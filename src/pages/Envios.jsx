import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Envios() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>Política de Envíos</h2>

        <p>
          Los despachos se realizan a todo Chile
          mediante empresas de transporte asociadas.
        </p>

        <p>
          Los tiempos de entrega pueden variar
          dependiendo de la región de destino.
        </p>

        <p>
          El costo de envío será informado antes
          de finalizar la compra.
        </p>

      </div>

      <Footer />
    </>
  );
}

export default Envios;