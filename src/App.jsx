import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import RegistroUsuario from "./components/RegistroUsuario/RegistroUsuario";
import LoginFacial from "./components/LoginFacial/LoginFacial";
import Eventos from "./components/Eventos/Eventos";
import Bienvenida from "./pages/Bienvenida/Bienvenida";
import { LoaderProvider } from "./context/LoaderProvider";
import { AuthProvider } from "./context/AuthContext";
import RutaProtegida from "./routes/RutaProtegida";

const App = () => {
  return (
    <AuthProvider>
      <LoaderProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registro" element={<RegistroUsuario />} />
            <Route path="/login" element={<LoginFacial />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route
              path="/bienvenida"
              element={
                <RutaProtegida>
                  <Bienvenida />
                </RutaProtegida>
              }
            />
          </Routes>
        </Router>
      </LoaderProvider>
    </AuthProvider>
  );
};

export default App;