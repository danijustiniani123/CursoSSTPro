import { useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "@/assets/images/Reusable/azul.png";

export default function CourseLayout({ children }) {
  const [isFull, setIsFull] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFull(true);
    } else {
      document.exitFullscreen();
      setIsFull(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* 🔷 Logo fijo */}
      <header className="absolute top-4 left-6 z-20">
        <img
          src={Logo}
          alt="Logo"
          className="w-16 md:w-20 h-auto drop-shadow-lg select-none"
        />
      </header>

      {/* 🔘 Botón pantalla completa */}
      <button
        onClick={toggleFullScreen}
        className="absolute top-4 right-6 z-20 bg-white/80 hover:bg-white p-2 rounded-full shadow-md backdrop-blur-md transition"
        title={isFull ? "Salir de pantalla completa" : "Pantalla completa"}
      >
        {isFull ? (
          <Minimize2 className="w-4 h-4 md:w-5 md:h-5 text-blue-700" />
        ) : (
          <Maximize2 className="w-4 h-4 md:w-5 md:h-5 text-blue-700" />
        )}
      </button>

      {/* 🌆 Contenido */}
      <motion.main
        className="w-full h-full flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {children}
      </motion.main>

      {/* ⚫ Footer */}
      <footer className="absolute bottom-2 w-full text-center text-gray-400 text-xs select-none">
        © {new Date().getFullYear()} Abril Grupo Inmobiliario — Formación SST
      </footer>
    </div>
  );
}