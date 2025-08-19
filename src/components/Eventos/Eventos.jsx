import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import fondo from "../../assets/fondo.jpg";

const Eventos = () => {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerEventos = async () => {
      try {
        const response = await api.get("/eventos/");
        setEventos(response.data);
      } catch (error) {
        console.error("Error al cargar los eventos:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerEventos();
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative brightness-[0.85]"
      style={{
        backgroundImage: `url(${fondo})`,
      }}
    >
      <section className="max-w-6xl w-full bg-white/90 backdrop-blur-md p-8 rounded-xl shadow-xl relative z-10 mt-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
          Historial de Eventos
        </h2>

        {cargando ? (
          <p className="text-center text-gray-600 text-lg">Cargando eventos...</p>
        ) : eventos.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No hay eventos registrados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse rounded-lg overflow-hidden shadow">
              <thead className="bg-blue-100 text-gray-700">
                <tr>
                  <th className="p-3 border text-left">Usuario</th>
                  <th className="p-3 border text-left">Tipo</th>
                  <th className="p-3 border text-left">Fecha</th>
                  <th className="p-3 border text-left">Hora</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map((evento, index) => (
                  <tr key={index} className="hover:bg-blue-50 transition">
                    <td className="p-3 border">{evento.nombre_usuario || `ID ${evento.usuario_id}`}</td>
                    <td className="p-3 border capitalize">{evento.tipo.replace("_", " ")}</td>
                    <td className="p-3 border">{evento.fecha}</td>
                    <td className="p-3 border">{evento.hora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Eventos;