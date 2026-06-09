import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contacto() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [alerta, setAlerta] = useState("");
  const [tipoAlerta, setTipoAlerta] = useState("");

  function validarCorreo(correo) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  }

  function enviarFormulario(e) {

    e.preventDefault();

    if (nombre.trim().length < 3) {

      setAlerta(
        "El nombre debe tener al menos 3 caracteres"
      );

      setTipoAlerta("danger");
      return;
    }

    if (!validarCorreo(correo)) {

      setAlerta("Correo inválido");
      setTipoAlerta("danger");
      return;
    }

    if (mensaje.trim().length < 10) {

      setAlerta(
        "El mensaje debe tener al menos 10 caracteres"
      );

      setTipoAlerta("danger");
      return;
    }

    setAlerta(
      "Mensaje enviado correctamente (simulación)"
    );

    setTipoAlerta("success");

    setNombre("");
    setCorreo("");
    setMensaje("");
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>Contacto</h2>

        {alerta && (

          <div
            className={`alert alert-${tipoAlerta}`}
          >
            {alerta}
          </div>

        )}

        <form onSubmit={enviarFormulario}>

          <input
            type="text"
            placeholder="Nombre"
            className="form-control mb-3"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Correo"
            className="form-control mb-3"
            value={correo}
            onChange={(e) =>
              setCorreo(e.target.value)
            }
          />

          <textarea
            className="form-control mb-3"
            placeholder="Mensaje"
            rows="5"
            value={mensaje}
            onChange={(e) =>
              setMensaje(e.target.value)
            }
          />

          <button
            type="submit"
            className="btn btn-primary"
          >
            Enviar
          </button>

        </form>

        <div className="mt-5">

          <h3>Ubicación</h3>

          <p>
            Punta Arenas, Chile
          </p>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contacto;