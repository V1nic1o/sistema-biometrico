import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import fondo from "../../assets/fondo.jpg";
import { useLoader } from "../../context/LoaderProvider";

const RegistroUsuario = () => {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();

  const iniciarCamara = async () => {
    setMensaje("");
    showLoader();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error al acceder a la cámara", error);
      setMensaje("❌ No se pudo acceder a la cámara");
    } finally {
      hideLoader();
    }
  };

  const detenerCamara = () => {
    showLoader();
    try {
      const video = videoRef.current;
      const stream = video?.srcObject;
      if (stream) {
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
        video.srcObject = null;
      }
      setMensaje("📷 Cámara desactivada");
    } catch (error) {
      console.error("Error al detener la cámara", error);
      setMensaje("❌ No se pudo detener la cámara");
    } finally {
      hideLoader();
    }
  };

  const capturarFotoYRegistrar = async (e) => {
    e.preventDefault();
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
        formData.append("nombre", nombre);
        formData.append("imagen", blob);

        try {
          const response = await api.post("/usuarios/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

          setMensaje(`✅ Usuario "${response.data.nombre}" registrado correctamente`);
          setNombre("");

          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } catch (err) {
          console.error(err);
          if (err.response?.data?.detail) {
            setMensaje(`❌ ${err.response.data.detail}`);
          } else {
            setMensaje("❌ Error al registrar el usuario");
          }
        } finally {
          hideLoader();
        }
      }, "image/jpeg");
    } catch (error) {
      console.error("Error al capturar foto", error);
      setMensaje("❌ Error al capturar imagen");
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
      {/* Overlay oscuro con transparencia */}
      <div className="absolute inset-0 bg-black bg-opacity-70 z-0" />

      {/* Contenido principal */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center max-w-md text-white">
        <h1 className="text-4xl font-bold mb-3">Registro Facial</h1>
        <p className="text-lg text-gray-200 mb-5">
          Ingresa tu nombre y captura tu rostro para registrarte.
        </p>

        <form onSubmit={capturarFotoYRegistrar} className="flex flex-col gap-3">
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre del usuario"
            className="bg-white/10 border border-gray-300 px-3 py-2 rounded-lg text-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={iniciarCamara}
              className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded-lg w-full"
            >
              Activar Cámara
            </button>
            <button
              type="button"
              onClick={detenerCamara}
              className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg w-full"
            >
              Desactivar Cámara
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg w-full"
            >
              Capturar Rostro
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
        </form>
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

export default RegistroUsuario;