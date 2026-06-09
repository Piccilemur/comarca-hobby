import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Clientes() {

  const [clientes, setClientes] = useState(() => {
    const datosGuardados =
      localStorage.getItem("clientes");

    return datosGuardados
      ? JSON.parse(datosGuardados)
      : [];
  });
  const [mostrarFormulario, setMostrarFormulario] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  const [nombre, setNombre] = useState("");
  const [rut, setRut] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  const fechaMaxima = new Date()
    .toISOString()
    .split("T")[0];

  useEffect(() => {

    localStorage.setItem(
      "clientes",
      JSON.stringify(clientes)
    );

  }, [clientes]);

  function calcularEdad(fecha) {

    const hoy = new Date();
    const nacimiento = new Date(fecha);

    let edad =
      hoy.getFullYear() -
      nacimiento.getFullYear();

    const mes =
      hoy.getMonth() -
      nacimiento.getMonth();

    if (
      mes < 0 ||
      (
        mes === 0 &&
        hoy.getDate() <
          nacimiento.getDate()
      )
    ) {
      edad--;
    }

    return edad;
  }

function validarRut(rutCompleto) {

  rutCompleto = rutCompleto.replace(/\./g, "").replace(/\s/g, "");

  if (!/^[0-9]{7,8}-[0-9kK]$/.test(rutCompleto)) {
    return false;
  }

  const [numero, dv] = rutCompleto.split("-");

  let suma = 0;
  let multiplicador = 2;

  for (let i = numero.length - 1; i >= 0; i--) {

    suma += Number(numero[i]) * multiplicador;

    multiplicador++;

    if (multiplicador > 7) {
      multiplicador = 2;
    }
  }

  const resto = 11 - (suma % 11);

  const dvCalculado =
    resto === 11
      ? "0"
      : resto === 10
      ? "K"
      : resto.toString();

  return dvCalculado === dv.toUpperCase();
}

  function validarCorreo(correo) {

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(correo);
  }

  function validarTelefono(telefono) {

    const telefonoLimpio =
      telefono.replace(/\s/g, "");

    const regex =
      /^(\+569|569|9)[0-9]{8}$/;

    return regex.test(telefonoLimpio);
  }

  function encriptarTexto(texto) {
    return btoa(texto);
  }

  function limpiarFormulario() {

    setNombre("");
    setRut("");
    setCorreo("");
    setTelefono("");
    setFechaNacimiento("");

    setEditandoId(null);
  }

  function guardarCliente() {

  if (nombre.trim().length < 3) {

    setMensaje(
      "El nombre debe tener al menos 3 caracteres"
    );

    setTipoMensaje("danger");

    return;
  }

  if (!validarRut(rut)) {

    setMensaje(
      "El RUT ingresado no es válido"
    );

    setTipoMensaje("danger");

    return;
  }

  const correoExiste = clientes.some(cliente => {
  const correoGuardado = atob(cliente.correo);
      return correoGuardado === correo && cliente.id !== editandoId;
    });

    if (correoExiste) {
      setMensaje("Ya existe un cliente con ese correo");
      setTipoMensaje("danger");
      return;
    }

  const rutExiste = clientes.some(cliente => {

    const rutGuardado = atob(cliente.rut);

    return (
      rutGuardado === rut &&
      cliente.id !== editandoId
    );

  });

  if (rutExiste) {

    setMensaje(
      "Ya existe un cliente registrado con ese RUT"
    );

    setTipoMensaje("danger");

    return;
  }

    if (!validarCorreo(correo)) {

      setMensaje("Correo inválido");
      setTipoMensaje("danger");
      return;
    }

    if (!validarTelefono(telefono)) {

      setMensaje(
        "Ingrese un teléfono chileno válido"
      );

      setTipoMensaje("danger");

      return;
    }

    if (!fechaNacimiento) {

      setMensaje(
        "Debe ingresar fecha de nacimiento"
      );

      setTipoMensaje("danger");
      return;
    }

    const hoy = new Date();
    const fechaIngresada = new Date(fechaNacimiento);

    if (fechaIngresada > hoy) {
      setMensaje(
        "La fecha de nacimiento no puede ser futura"
      );
      setTipoMensaje("danger");
      return;
    }
    const edad = calcularEdad(fechaNacimiento);

    if (edad < 12 || edad > 120) {
      setMensaje(
        "La fecha de nacimiento ingresada no es válida"
      );
      setTipoMensaje("danger");
      return;
    }

    if (editandoId !== null) {

      const actualizados =
        clientes.map(cliente =>
          cliente.id === editandoId
            ? {
                ...cliente,
                nombre,
                rut: encriptarTexto(rut),
                correo:
                  encriptarTexto(correo),
                telefono:
                  encriptarTexto(
                    telefono
                  ),
                fechaNacimiento,
                edad
              }
            : cliente
        );

      setClientes(actualizados);

    } else {

      const nuevoCliente = {
        id: Date.now(),
        nombre,
        rut: encriptarTexto(rut),
        correo:
          encriptarTexto(correo),
        telefono:
          encriptarTexto(
            telefono
          ),
        fechaNacimiento,
        edad
      };

      setClientes([
        ...clientes,
        nuevoCliente
      ]);
    }

    setMensaje(
      editandoId !== null
        ? "Cliente actualizado correctamente"
        : "Cliente agregado correctamente"
    );

    setTipoMensaje("success");

    limpiarFormulario();
  }

  function eliminarCliente(id) {

    const resultado =
      clientes.filter(
        cliente =>
          cliente.id !== id
      );

    setClientes(resultado);

    setMensaje(
      "Cliente eliminado correctamente"
    );

    setTipoMensaje("success");
  }

  function editarCliente(cliente) {

    setNombre(cliente.nombre);

    setRut(
      cliente.rut
        ? atob(cliente.rut)
        : ""
    );

    setCorreo(
      cliente.correo
        ? atob(cliente.correo)
        : ""
    );

    setTelefono(
      cliente.telefono
        ? atob(cliente.telefono)
        : ""
    );

    setFechaNacimiento(
      cliente.fechaNacimiento
    );

    setEditandoId(cliente.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2>
          Registro de Clientes
        </h2>

        {mensaje && (

          <div
            className={`alert alert-${tipoMensaje}`}
          >
            {mensaje}
          </div>

        )}

        <button
          className="btn btn-secondary mb-3"
          onClick={() =>
            setMostrarFormulario(
              !mostrarFormulario
            )
          }
        >
          {mostrarFormulario
            ? "Ocultar formulario"
            : "Mostrar formulario"}
        </button>

        {mostrarFormulario && (

          <div className="card p-4 mb-4">

            <div className="mb-3">

              <label>Nombre</label>

              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) =>
                  setNombre(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="mb-3">

              <label>Rut</label>

              <input
                type="text"
                className="form-control"
                placeholder="12345678-5"
                value={rut}
                onChange={(e) =>
                  setRut(
                    e.target.value
                  )
                }
              />

              {rut !== "" && (

                <small
                  className={
                    validarRut(rut)
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  {validarRut(rut)
                    ? "✓ RUT válido"
                    : "✗ RUT inválido"}
                </small>

              )}

            </div>

            <div className="mb-3">

              <label>Correo</label>

              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) =>
                  setCorreo(
                    e.target.value
                  )
                }
              />
              {correo !== "" && (
                <small className={validarCorreo(correo) ? "text-success" : "text-danger"}>
                  {validarCorreo(correo) ? "✓ Correo válido" : "✗ Correo inválido"}
                </small>
              )}


            </div>

            <div className="mb-3">
              <label>Teléfono</label>

              <input
                type="text"
                className="form-control"
                value={telefono}
                onChange={(e) =>
                  setTelefono(
                    e.target.value
                  )
                }
              />

              {telefono !== "" && (

                <small
                  className={
                    validarTelefono(telefono)
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  {validarTelefono(telefono)
                    ? "✓ Teléfono válido"
                    : "✗ Teléfono inválido"}
                </small>

              )}

            </div>

            <div className="mb-3">

              <label>
                Fecha de nacimiento
              </label>

              <input
                type="date"
                className="form-control"
                value={fechaNacimiento}
                max={fechaMaxima}
                onChange={(e) =>
                  setFechaNacimiento(e.target.value)
                }
              />

            </div>

            {fechaNacimiento && (

              <div className="alert alert-info">

                Edad calculada:{" "}
                {calcularEdad(
                  fechaNacimiento
                )} años

              </div>

            )}

            <button
              className="btn btn-success"
              onClick={guardarCliente}
            >
              {editandoId !== null
                ? "Actualizar Cliente"
                : "Agregar Cliente"}
            </button>

          </div>

        )}

        <div className="mb-3">

          <input
            type="text"
            className="form-control"
            placeholder="Buscar cliente por nombre"
            value={busqueda}
            onChange={(e) =>
              setBusqueda(
                e.target.value
              )
            }
          />

        </div>

        <table className="table table-striped">

          <thead>

            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            {clientes
              .filter(cliente =>
                cliente.nombre
                  .toLowerCase()
                  .includes(
                    busqueda.toLowerCase()
                  )
              )
              .map(cliente => (

                <tr key={cliente.id}>

                  <td>
                    {cliente.nombre}
                  </td>

                  <td>
                    {cliente.edad}
                  </td>

                  <td>
                    {atob(
                      cliente.correo
                    )}
                  </td>

                  <td>
                    {atob(
                      cliente.telefono
                    )}
                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        editarCliente(
                          cliente
                        )
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        eliminarCliente(
                          cliente.id
                        )
                      }
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>

              ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
}

export default Clientes;