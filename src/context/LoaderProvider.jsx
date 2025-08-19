import React, { createContext, useContext, useState } from "react";
import Lottie from "lottie-react";
import faceScanAnimation from "../assets/animaciones/Face scan.json";

const LoaderContext = createContext();

export const useLoader = () => useContext(LoaderContext);

export const LoaderProvider = ({ children }) => {
  const [visible, setVisible] = useState(false);

  const showLoader = () => setVisible(true);
  const hideLoader = () => setVisible(false);

  return (
    <LoaderContext.Provider value={{ showLoader, hideLoader }}>
      {children}
      {visible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center">
          <div className="w-52 md:w-64">
            <Lottie animationData={faceScanAnimation} loop />
          </div>
        </div>
      )}
    </LoaderContext.Provider>
  );
};