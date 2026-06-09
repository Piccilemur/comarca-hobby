import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductoCard from "../components/ProductoCard";

function Home() {

  const [carrito, setCarrito] = useState(() => {
    const datos = localStorage.getItem("carrito");
    return datos ? JSON.parse(datos) : [];
  });

  const [uf, setUf] = useState(0);
  const [utm, setUtm] = useState(0);
  const [euro, setEuro] = useState(0);

  const productos = [
    {
      id: 1,
      nombre: "Jujutsu Kaisen",
      precio: 10000,
      imagen: "/img/jujutsu.jpg"
    },
    {
      id: 2,
      nombre: "Chainsaw Man",
      precio: 10000,
      imagen: "/img/chainsaw.jfif"
    },
    {
      id: 3,
      nombre: "Tokyo Revengers",
      precio: 10000,
      imagen: "/img/tokyo.jfif"
    },
    {
      id: 4,
      nombre: "Attack on Titan",
      precio: 10000,
      imagen: "/img/atack.jfif"
    },
    {
      id: 5,
      nombre: "Demon Slayer",
      precio: 10000,
      imagen: "/img/demonslayer01.jpg"
    },
    {
      id: 6,
      nombre: "Spy x Family",
      precio: 10000,
      imagen: "/img/spyxfamily01.jpg"
    },
    {
      id: 7,
      nombre: "Blue Lock",
      precio: 10000,
      imagen: "/img/bluelock01.jpg"
    },
    {
      id: 8,
      nombre: "One Punch Man",
      precio: 10000,
      imagen: "/img/onepunchman.jpg"
    }
  ];

  function agregarAlCarrito(producto) {
    setCarrito([...carrito, producto]);
  }

  function eliminarProducto(index) {
    const nuevoCarrito = carrito.filter(
      (_, i) => i !== index
    );

    setCarrito(nuevoCarrito);
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  useEffect(() => {

    localStorage.setItem(
      "carrito",
      JSON.stringify(carrito)
    );

  }, [carrito]);

  useEffect(() => {

    async function cargarIndicadores() {

      try {

        const respuesta = await fetch(
          "https://mindicador.cl/api"
        );

        const data = await respuesta.json();

        setUf(data.uf.valor);
        setUtm(data.utm.valor);
        setEuro(data.euro.valor);

      } catch (error) {

        console.error(
          "Error obteniendo indicadores",
          error
        );

      }

    }

    cargarIndicadores();

  }, []);

  const total = carrito.reduce(
    (suma, item) => suma + item.precio,
    0
  );

  return (
    <>
      <Navbar />

      <header
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: "url('/img/banner.png')",
          height: "350px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <h1
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "15px 25px",
            borderRadius: "10px"
          }}
        >
          Mangas y Figuras Coleccionables
        </h1>
      </header>

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Mangas Destacados
        </h2>

        <div className="row g-4">

          {productos.map(producto => (

            <div
              className="col-md-3"
              key={producto.id}
            >

              <ProductoCard
                producto={producto}
                agregarAlCarrito={agregarAlCarrito}
              />

            </div>

          ))}

        </div>

      </div>

      <div className="container mt-5">

        <h2 className="mb-4">
          Carrito de Compras
        </h2>

        {carrito.length === 0 ? (
          <div className="alert alert-secondary">
            El carrito está vacío.
          </div>
        ) : (
          <ul className="list-group mb-3">

            {carrito.map((item, index) => (

              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >

                <span>
                  {item.nombre} - $
                  {item.precio.toLocaleString("es-CL")}
                </span>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    eliminarProducto(index)
                  }
                >
                  X
                </button>

              </li>

            ))}

          </ul>
        )}

        <h4>
          Total: ${total.toLocaleString("es-CL")} CLP
        </h4>

        <div className="d-flex gap-2 mt-3">

          <button
            className="btn btn-danger"
            onClick={vaciarCarrito}
          >
            Vaciar carrito
          </button>

        </div>

        <div className="card mt-4">

          <div className="card-body">

            <h4>
              Indicadores Económicos
            </h4>

            <p>
              UF: $
              {uf.toLocaleString("es-CL")}
            </p>

            <p>
              UTM: $
              {utm.toLocaleString("es-CL")}
            </p>

            <p>
              Euro: $
              {euro.toLocaleString("es-CL")}
            </p>

            {total > 0 && uf > 0 && (

              <div className="mt-3">

                <h5>
                  Total del carrito convertido
                </h5>

                <p>
                  UF: {(total / uf).toFixed(4)}
                </p>

                <p>
                  UTM: {(total / utm).toFixed(4)}
                </p>

                <p>
                  Euro: {(total / euro).toFixed(2)}
                </p>

              </div>

            )}

          </div>

        </div>

      </div>

      <div className="container mt-5">

        <h2 className="mb-4">
          Productos Destacados
        </h2>

        <div className="row g-4">

          <div className="col-md-4">

            <div className="card">

              <img
                src="/img/figuras.png"
                className="card-img-top"
                alt="Figura Anime"
              />

              <div className="card-body">

                <h5 className="card-title">
                  Figura Anime
                </h5>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card">

              <img
                src="/img/mangas.png"
                className="card-img-top"
                alt="Manga Popular"
              />

              <div className="card-body">

                <h5 className="card-title">
                  Manga Popular
                </h5>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Home;