import React, { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import buenaPractica from "../../../assets/images/Reusable/Personaagarraescalera.png";

export default function Screen06({ onBack, onNext }) {
  const [activeInfo, setActiveInfo] = useState(null);

  const puntos = [
    { id: 1, top: "65%", left: "60%", title: "Escalera no resbalosa", description: "La escalera debe tener peldaños antideslizantes y estar limpia y seca." },
    { id: 2, top: "75%", left: "45%", title: "Calzado adecuado", description: "Usa calzado cerrado y antideslizante que brinde estabilidad." },
    { id: 3, top: "48%", left: "53%", title: "Evita uso de celular", description: "Mantén la atención en los peldaños, no uses el celular al subir o bajar." },
    { id: 4, top: "35%", left: "28%", title: "Sujeción segura", description: "Agárrate siempre con firmeza de la baranda o estructura de apoyo." },
  ];

  const handleClickOutside = (e) => {
    if (e.target.id === "overlayScreen06") setActiveInfo(null);
  };

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      <div
        id="overlayScreen06"
        onClick={handleClickOutside}
        className="absolute inset-0 flex items-center justify-center"
      >
        <img
          src={buenaPractica}
          alt="Buenas prácticas"
          className="h-[90vh] w-auto object-contain rounded-lg shadow-lg"
        />

        {puntos.map((punto) => (
          <div
            key={punto.id}
            className="absolute z-40 cursor-pointer"
            style={{ top: punto.top, left: punto.left, transform: "translate(-50%, -50%)" }}
            onClick={() => setActiveInfo(punto)}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "#facc15",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 12px rgba(250,204,21,0.7)",
                animation: "pulseIcon 1.5s infinite ease-in-out",
              }}
            >
              <AlertTriangle style={{ width: "16px", height: "16px", color: "#fff" }} />
            </div>
          </div>
        ))}

        {activeInfo && (
          <div
            className="absolute z-50 rounded-xl p-5 shadow-2xl"
            style={{
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              backgroundColor: "#ffffff",
              color: "#111827",
              width: "18rem",
              border: "2px solid #e5e7eb",
            }}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-yellow-600 font-bold text-lg">{activeInfo.title}</h3>
              <button onClick={() => setActiveInfo(null)} className="text-gray-500 hover:text-red-600">
                <X style={{ width: "18px", height: "18px" }} />
              </button>
            </div>
            <p className="text-gray-800 text-sm leading-snug">{activeInfo.description}</p>
          </div>
        )}
      </div>

      <div className="mt-4 z-50 flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-shadow shadow-md"
        >
          ← Volver
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-shadow shadow-md"
        >
          Siguiente →
        </button>
      </div>

      <style>{`
        @keyframes pulseIcon {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(250,204,21,0.5); }
          50% { transform: scale(1.3); box-shadow: 0 0 16px rgba(250,204,21,0.9); }
        }
      `}</style>
    </div>
  );
}