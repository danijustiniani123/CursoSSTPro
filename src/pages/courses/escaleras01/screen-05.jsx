import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import fondoEscalera from "../../../assets/images/Reusable/Personaagarraescalera.png";

export default function Screen05({ onNext, onBack }) {
  const opciones = [
    { id: 1, texto: "Agarrarse siempre de la baranda", correct: true },
    { id: 2, texto: "No hacer uso del celular al subir o bajar de las escaleras", correct: true },
    { id: 3, texto: "Mantener una pisada firme y segura", correct: true },
    { id: 4, texto: "Si estamos apurados, podemos correr en la escalera", correct: false },
    { id: 5, texto: "Evitar subir o bajar las escaleras con ambas manos ocupadas", correct: true },
  ];

  const [seleccionadas, setSeleccionadas] = useState([]);
  const [feedback, setFeedback] = useState(null);

  const handleSelect = (id) => {
    setFeedback(null);
    setSeleccionadas((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleEnviar = () => {
    const correctas = opciones.filter((o) => o.correct).map((o) => o.id);
    const incorrectas = opciones.filter((o) => !o.correct).map((o) => o.id);

    const todasCorrectas = correctas.every((id) => seleccionadas.includes(id));
    const sinIncorrectas = !seleccionadas.some((id) => incorrectas.includes(id));

    if (todasCorrectas && sinIncorrectas) {
      setFeedback({ tipo: "correcto", mensaje: "✨ ¡Excelente! Identificaste todas las acciones seguras." });
      setTimeout(() => onNext(), 1800);
    } else {
      setFeedback({ tipo: "incorrecto", mensaje: "❌ Revisa tus respuestas e inténtalo nuevamente." });
    }
  };

  return (
    <div
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${fondoEscalera})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay de color sólido con transparencia */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(0,30,80,0.8), rgba(0,80,150,0.6))",
          backdropFilter: "blur(4px)",
          zIndex: 0,
        }}
      />

      <div className="relative z-10 w-[90%] max-w-[1000px] flex flex-col items-center text-center text-white">
<motion.h1
  initial={{ opacity: 0, y: -25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  style={{
    fontSize: "2.4rem",
    fontWeight: 900,
    color: "#1e3a8a", // azul sólido, institucional
    textShadow: "0 1px 3px rgba(255,255,255,0.6)", // sutil para legibilidad
    marginBottom: "2rem",
    textAlign: "center",
    lineHeight: "1.3",
  }}
>
  Marca qué acciones son correctas para evitar lesiones al usar las escaleras fijas:
</motion.h1>

        {/* Tarjetas de opciones */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            width: "100%",
            maxWidth: "800px",
          }}
        >
          {opciones.map((op) => {
            const seleccionada = seleccionadas.includes(op.id);
            return (
              <motion.div
                key={op.id}
                onClick={() => handleSelect(op.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  cursor: "pointer",
                  padding: "1.2rem",
                  borderRadius: "1rem",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  textAlign: "center",
                  background: seleccionada
                    ? "linear-gradient(135deg, #2563eb, #1e3a8a)"
                    : "rgba(255,255,255,0.15)",
                  color: "#fff",
                  border: seleccionada
                    ? "2px solid rgba(255,255,255,0.8)"
                    : "2px solid rgba(255,255,255,0.3)",
                  boxShadow: seleccionada
                    ? "0 0 20px rgba(59,130,246,0.7)"
                    : "0 0 10px rgba(0,0,0,0.2)",
                  transition: "all 0.3s ease",
                }}
              >
                {op.texto}
              </motion.div>
            );
          })}
        </div>

        {/* Botones */}
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "2.5rem" }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            style={{
              padding: "0.9rem 2.2rem",
              borderRadius: "9999px",
              border: "2px solid white",
              color: "white",
              fontWeight: "700",
              background: "transparent",
              boxShadow: "0 0 15px rgba(255,255,255,0.5)",
              transition: "0.3s",
            }}
          >
            ← Volver
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEnviar}
            style={{
              padding: "0.9rem 2.5rem",
              borderRadius: "9999px",
              border: "none",
              color: "white",
              fontWeight: "700",
              background: "linear-gradient(90deg, #10b981, #059669)",
              boxShadow: "0 0 20px rgba(16,185,129,0.8)",
              transition: "0.3s",
            }}
          >
            Enviar →
          </motion.button>
        </div>

        {/* Feedback */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                marginTop: "1.5rem",
                fontSize: "1.4rem",
                fontWeight: "700",
                color: feedback.tipo === "correcto" ? "#4ade80" : "#f87171",
              }}
            >
              {feedback.mensaje}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}