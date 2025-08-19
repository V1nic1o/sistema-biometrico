import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [autenticado, setAutenticado] = useState(false);

  useEffect(() => {
    const usuarioId = localStorage.getItem("usuarioId");
    if (usuarioId) {
      setAutenticado(true); // ✅ mantiene el login al recargar si hay un ID guardado
    }
  }, []);

  const login = () => setAutenticado(true);

  const logout = () => {
    localStorage.removeItem("usuarioId"); // ✅ limpia el ID guardado
    setAutenticado(false);
  };

  return (
    <AuthContext.Provider value={{ autenticado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);