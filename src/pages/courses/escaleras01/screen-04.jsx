import React, { useState } from "react";
import { motion } from "framer-motion";

import fondoEscalera from "../../../assets/images/Reusable/Personaagarraescalera.png";
import opcion1 from "../../../assets/images/Reusable/escalera_corriendo.png";
import opcion2 from "../../../assets/images/Reusable/humaans_baja_escalera.png";
import opcion3 from "../../../assets/images/Reusable/uso_celular.png";

export default function Screen04({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const opciones = [
    { id: 1, img: opcion1, correct: false },
    { id: 2, img: opcion2, correct: true },
    { id: 3, img: opcion3, correct: false },
  ];

  const handleSelect = (id) => {
    if (answered) return;
    setSelected(id);
  };

  const handleEnviar = () => {
    if (selected === null) return;
    const isCorrect = opciones.find((o) => o.id === selected)?.correct;
    setAnswered(true);

    if (isCorrect) {
      setTimeout(() => onNext(), 1500);
    } else {
      setTimeout(() => {
        setAnswered(false);
        setSelected(null);
      }, 1500);
    }
  };

  return (
    <div
      className="relative w-full h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: `url(${fondoEscalera})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.2))",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2.5rem",
          width: "100%",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: "rgba(255,255,255,0.95)",
            padding: "1.2rem 2.5rem",
            borderRadius: "1.5rem",
            fontSize: "2.3rem",
            color: "#1e3a8a",
            fontWeight: 900,
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          }}
        >
          Marca la imagen que muestra el uso correcto de la escalera
        </motion.h1>

        <div
          style={{
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            flexWrap: "nowrap",
            overflowX: "auto",
            padding: "1rem",
            width: "100%",
          }}
        >
          {opciones.map((op) => {
            const isSelected = selected === op.id;
            return (
              <motion.div
                key={op.id}
                onClick={() => handleSelect(op.id)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  width: 300,
                  height: 220,
                  borderRadius: 20,
                  background: isSelected
                    ? "linear-gradient(135deg, #3b82f6, #1e40af)"
                    : "rgba(255,255,255,0.95)",
                  border: isSelected
                    ? "4px solid #2563eb"
                    : "2px solid rgba(0,0,0,0.1)",
                  boxShadow: isSelected
                    ? "0 10px 25px rgba(59,130,246,0.5)"
                    : "0 6px 18px rgba(0,0,0,0.15)",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                }}
              >
                <img
                  src={op.img}
                  alt="Opción"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "16px",
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* BOTONES MEJORADOS - Colores más profesionales */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "3rem",
            marginTop: "2rem",
          }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBack}
            style={{
              padding: "16px 50px",
              fontSize: "20px",
              fontWeight: 600,
              borderRadius: "12px",
              cursor: "pointer",
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              color: "#ffffff",
              boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.2)",
              textShadow: "0 1px 2px rgba(0,0,0,0.1)",
              transition: "all 0.2s ease",
            }}
          >
            ← Volver
          </motion.div>

          <motion.div
            animate={
              selected && !answered
                ? { scale: [1, 1.03, 1], y: [0, -2, 0] }
                : { scale: 1, y: 0 }
            }
            transition={{
              duration: 1.5,
              repeat: selected && !answered ? Infinity : 0,
            }}
            whileHover={{ scale: selected ? 1.05 : 1, y: selected ? -2 : 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={selected ? handleEnviar : undefined}
            style={{
              padding: "16px 50px",
              fontSize: "20px",
              fontWeight: 600,
              borderRadius: "12px",
              cursor: selected ? "pointer" : "not-allowed",
              background: selected
                ? "linear-gradient(135deg, #059669, #047857)"
                : "linear-gradient(135deg, #6b7280, #4b5563)",
              color: "#ffffff",
              boxShadow: selected
                ? "0 4px 15px rgba(5, 150, 105, 0.3)"
                : "0 2px 8px rgba(0,0,0,0.1)",
              opacity: selected ? 1 : 0.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.2)",
              textShadow: "0 1px 2px rgba(0,0,0,0.1)",
              transition: "all 0.2s ease",
            }}
          >
            Enviar →
          </motion.div>
        </div>

        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              marginTop: "2rem",
              padding: "1rem 2rem",
              background: "rgba(255,255,255,0.95)",
              borderRadius: "16px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
              fontWeight: 800,
              fontSize: "1.4rem",
              color: opciones.find((o) => o.id === selected)?.correct
                ? "#059669"
                : "#dc2626",
            }}
          >
            {opciones.find((o) => o.id === selected)?.correct
              ? "✅ ¡Correcto! Siempre usa la baranda."
              : "❌ Incorrecto. Inténtalo de nuevo."}
          </motion.div>
        )}
      </div>
    </div>
  );
}