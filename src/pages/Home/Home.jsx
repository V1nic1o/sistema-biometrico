import React from "react";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import animacionAutenticacion from "../../assets/animaciones/Password Authentication.json";
import fondo from "../../assets/fondo.jpg";
import { useLoader } from "../../context/LoaderProvider";

const Home = () => {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const handleNavigation = async (path) => {
    showLoader();
    setTimeout(() => {
      hideLoader();
      navigate(path);
    }, 1000); // Simula tiempo de carga
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative brightness-[0.85]"
      style={{
        backgroundImage: `url(${fondo})`,
      }}
    >
      <section className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Columna izquierda: Información principal */}
        <div className="text-[#1e1e1e]">
          <h1 className="text-4xl md:text-5xl font-bold leading-snug">
            Autenticación segura con{" "}
            <span className="bg-white/90 px-2 py-1 rounded text-[#0d0d0d] font-semibold">
              reconocimiento facial
            </span>
          </h1>

          <p className="mt-6 text-lg">
            Este sistema permite registrar e identificar usuarios mediante
            tecnología biométrica en tiempo real, brindando una forma rápida y
            segura de autenticación.
          </p>

          <p className="mt-3 text-sm">
            ✦ Simple, rápido y sin necesidad de contraseñas. Seguridad en segundos.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => handleNavigation("/registro")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition"
            >
              Registrar Usuario
            </button>
            <button
              onClick={() => handleNavigation("/login")}
              className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-full transition"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => handleNavigation("/eventos")}
              className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium px-6 py-3 rounded-full transition bg-white/80"
            >
              Ver Logs
            </button>
          </div>
        </div>

        {/* Columna derecha: Animación Lottie */}
        <div className="w-full">
          <Lottie
            animationData={animacionAutenticacion}
            loop
            className="w-full max-w-md mx-auto rounded-2xl shadow-lg bg-white bg-opacity-20 backdrop-blur-md p-4"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;