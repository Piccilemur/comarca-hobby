function Footer() {

  return (

    <footer className="bg-dark text-white mt-5 p-4">

      <div className="container text-center">

        <div className="d-flex justify-content-center align-items-center gap-2 mb-2">

          <img
            src="/img/logo"
            alt="Logo"
            width="35"
            height="35"
            className="rounded"
          />

          <h5 className="mb-0">
            La Comarca del Hobby
          </h5>

        </div>

        <div className="mb-3">

          <a
            href="https://www.facebook.com/comarcadelhobby"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white me-3"
          >
            Facebook
          </a>

          <a
            href="https://www.instagram.com/comarcadelhobby/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white"
          >
            Instagram
          </a>

        </div>

        <div className="mb-3">

          <a
            href="#"
            className="text-white me-3"
          >
            Política de Privacidad
          </a>

          <a
            href="#"
            className="text-white me-3"
          >
            Política de Reembolso
          </a>

          <a
            href="#"
            className="text-white"
          >
            Política de Envíos
          </a>

        </div>

        <p className="mb-0">
          &copy; 2026 La Comarca del Hobby
        </p>

      </div>

    </footer>

  );
}

export default Footer;