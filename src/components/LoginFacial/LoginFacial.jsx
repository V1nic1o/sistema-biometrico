import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import fondo from "../../assets/fondo.jpg";
import { useLoader } from "../../context/LoaderProvider";
import { useAuth } from "../../context/AuthContext"; // 👈 nuevo import

const LoginFacial = () => {
  const [mensaje, setMensaje] = useState("");
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const { loading, showLoader, hideLoader } = useLoader();
  const { login } = useAuth(); // 👈 usamos la función login del contexto

  const iniciarCamara = async () => {
    setMensaje("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error al acceder a la cámara", error);
      setMensaje("❌ No se pudo acceder a la cámara");
    }
  };

  const manejarLoginFacial = async () => {
    setMensaje("");
    showLoader();

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      if (!video || video.readyState !== 4) {
        setMensaje("❌ Espera a que la cámara se active completamente");
        hideLoader();
        return;
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(async (blob) => {
        const formData = new FormData();
        formData.append("imagen", blob);

        try {
          const response = await api.post("/usuarios/login_facial", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

          // ✅ Corregido: guardamos el ID del usuario correctamente
          localStorage.setItem("usuarioId", response.data.usuario.id);

          // ✅ Mostramos el nombre del usuario
          setMensaje(`✅ Bienvenido, ${response.data.usuario.nombre}`);
          login(); // 👈 marcamos al usuario como autenticado

          setTimeout(() => {
            navigate("/bienvenida");
          }, 2000);
        } catch (err) {
          console.error(err);
          if (err.response?.data?.detail) {
            setMensaje(`❌ ${err.response.data.detail}`);
          } else {
            setMensaje("❌ Usuario no reconocido. Intente nuevamente.");
          }
        } finally {
          hideLoader();
        }
      }, "image/jpeg");
    } catch (error) {
      console.error("Error al capturar imagen", error);
      setMensaje("❌ Error en el reconocimiento facial");
      hideLoader();
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative px-4 py-10 flex flex-col md:flex-row items-center justify-center gap-8"
      style={{
        backgroundImage: `url(${fondo})`,
      }}
    >
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black bg-opacity-70 z-0" />

      {/* Formulario */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center max-w-md text-white">
        <h1 className="text-4xl font-extrabold mb-3">Inicio de Sesión Facial</h1>
        <p className="text-lg text-gray-200 mb-5">
          Posiciona tu rostro frente a la cámara y presiona escanear para acceder.
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={iniciarCamara}
            className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded-lg w-full"
          >
            Activar Cámara
          </button>
          <button
            onClick={manejarLoginFacial}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-lg w-full disabled:opacity-60"
          >
            {loading ? "Escaneando..." : "Escanear Rostro"}
          </button>
        </div>

        {mensaje && (
          <div
            className={`mt-4 text-center text-sm font-medium rounded-lg px-4 py-3 transition-all duration-300 ${
              mensaje.startsWith("✅")
                ? "bg-green-100 text-green-800 border border-green-300"
                : mensaje.startsWith("❌")
                ? "bg-red-100 text-red-800 border border-red-300"
                : "bg-yellow-100 text-yellow-800 border border-yellow-300"
            }`}
          >
            {mensaje}
          </div>
        )}
      </div>

      {/* Vista de cámara */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="rounded-lg border shadow-xl w-full max-w-sm"
        ></video>
        <canvas ref={canvasRef} width="320" height="240" className="hidden" />
      </div>
    </div>
  );
};

export default LoginFacial;