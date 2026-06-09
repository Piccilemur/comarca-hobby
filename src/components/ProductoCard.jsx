function ProductoCard({
  producto,
  agregarAlCarrito
}) {

  return (

    <div className="card h-100">

      <img
        src={producto.imagen}
        className="card-img-top"
        alt={producto.nombre}
      />

      <div className="card-body text-center">

        <h5>
          {producto.nombre}
        </h5>

        <p>
            <p>
                ${producto.precio.toLocaleString("es-CL")} CLP
            </p>
        </p>

        <button
          className="btn btn-dark"
          onClick={() =>
            agregarAlCarrito(producto)
          }
        >
          Agregar al carrito
        </button>

      </div>

    </div>

  );
}

export default ProductoCard;