import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RutaProtegida = ({ children }) => {
  const { autenticado, login } = useAuth();

  useEffect(() => {
    const usuarioId = localStorage.getItem("usuarioId");
    if (usuarioId && !autenticado) {
      login(); // Restaura la sesión si ya estaba autenticado
    }
  }, [autenticado, login]);

  if (!localStorage.getItem("usuarioId") && !autenticado) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RutaProtegida;