import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Requerimientos() {

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">
          Requerimientos del Proyecto
        </h2>

        <div
          style={{
            textAlign: "justify",
            lineHeight: "1.8"
          }}
        >

          <h4>1. Descripción General</h4>

          <p>
            La Comarca del Hobby es una tienda dedicada a
            la venta de mangas y figuras coleccionables.
            El objetivo del sistema es ofrecer una
            plataforma web que permita a los usuarios
            visualizar productos, simular compras y
            obtener información relevante sobre la tienda.
          </p>

          <h4>2. Objetivo del Sistema</h4>

          <p>
            Desarrollar un sitio web funcional que permita
            mejorar la experiencia de compra del cliente,
            facilitando la navegación, selección de
            productos y simulación de compra mediante un
            carrito.
          </p>

          <h4>3. Problema a Resolver</h4>

          <p>
            Actualmente, muchos clientes no cuentan con una
            plataforma digital clara para visualizar el
            catálogo de productos disponibles. Este sistema
            busca centralizar la información y ofrecer una
            experiencia más cómoda y accesible.
          </p>

          <h4>4. Requerimientos Funcionales</h4>

          <ul>
            <li>Visualización de productos.</li>
            <li>Simulación de carrito de compras.</li>
            <li>Formulario de contacto.</li>
            <li>Registro de clientes.</li>
            <li>Navegación entre páginas.</li>
            <li>Visualización de políticas y términos.</li>
          </ul>

          <h4>5. Requerimientos No Funcionales</h4>

          <ul>
            <li>Interfaz amigable.</li>
            <li>Diseño responsivo con Bootstrap.</li>
            <li>Tiempo de carga rápido.</li>
            <li>Compatibilidad con navegadores modernos.</li>
          </ul>

          <h4>6. Alcance del Proyecto</h4>

          <p>
            Este proyecto corresponde a una simulación de
            ventas online, sin procesamiento real de pagos,
            permitiendo representar el flujo completo de
            compra mediante React.
          </p>

          <h4>7. Usuarios del Sistema</h4>

          <ul>
            <li>
              Clientes: navegan, agregan productos y
              realizan compras simuladas.
            </li>

            <li>
              Administrador: gestiona la información del
              sitio.
            </li>
          </ul>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Requerimientos;