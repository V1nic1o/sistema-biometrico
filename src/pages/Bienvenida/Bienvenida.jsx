import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import cuteBear from "../../assets/animaciones/Cute bear dancing.json";
import fondo from "../../assets/fondo.jpg";
import api from "../../api/axios";

const Bienvenida = () => {
  const navigate = useNavigate();
  const [nombreUsuario, setNombreUsuario] = useState("");

  useEffect(() => {
    const obtenerUsuario = async () => {
      try {
        const id = localStorage.getItem("usuarioId");
        if (!id) {
          setNombreUsuario("Usuario");
          return;
        }

        const response = await api.get(`/usuarios/${id}`);
        if (response.data?.nombre) {
          setNombreUsuario(response.data.nombre);
        } else {
          setNombreUsuario("Usuario");
        }
      } catch (error) {
        console.error("Error al obtener el nombre del usuario:", error);
        setNombreUsuario("Usuario");
      }
    };

    obtenerUsuario();
  }, []);

  const irAlInicio = () => {
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative brightness-[0.85]"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <section className="max-w-7xl w-full px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
        {/* Columna izquierda */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-snug text-gray-800 drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)]">
            <span className="bg-white/80 px-2 py-1 rounded">
              ¡Bienvenido, {nombreUsuario}!
            </span>
            <br />
            <span className="text-blue-700">Tu rostro ha sido reconocido</span>
          </h1>

          <p className="mt-6 text-lg text-gray-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            Has iniciado sesión exitosamente mediante autenticación facial.
            Puedes continuar con tus actividades dentro del sistema.
          </p>

          <p className="mt-3 text-sm text-gray-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
            ✦ Seguridad, rapidez y experiencia sin contraseñas.
          </p>

          <div className="mt-8">
            <button
              onClick={irAlInicio}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition shadow-lg"
            >
              Ir al Inicio
            </button>
          </div>
        </div>

        {/* Columna derecha: Animación */}
        <div className="w-full">
          <Lottie
            animationData={cuteBear}
            loop
            className="w-full max-w-md mx-auto rounded-2xl shadow-xl bg-white bg-opacity-20 backdrop-blur-md p-4"
          />
        </div>
      </section>
    </div>
  );
};

export default Bienvenida;