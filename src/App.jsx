import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Contacto from "./pages/Contacto";
import Nosotros from "./pages/Nosotros";
import Clientes from "./pages/Clientes";
import Requerimientos from "./pages/Requerimientos";
import Terminos from "./pages/Terminos";
import Privacidad from "./pages/Privacidad";
import Reembolso from "./pages/Reembolso";
import Envios from "./pages/Envios";
import NotFound from "./pages/NotFound";
import Diagramas from "./pages/Diagrama";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/contacto" element={<Contacto />} />

        <Route path="/nosotros" element={<Nosotros />} />

        <Route path="/clientes" element={<Clientes />} />

        <Route path="/requerimientos" element={<Requerimientos />} />

        <Route path="/terminos" element={<Terminos />} />

        <Route path="/privacidad" element={<Privacidad />} />

        <Route path="/reembolso" element={<Reembolso />} />

        <Route path="/envios" element={<Envios />} />

        <Route path="/Diagramas" element={<Diagramas />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;