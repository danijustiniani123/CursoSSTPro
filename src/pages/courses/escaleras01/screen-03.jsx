import React, { useState } from "react";

// Importa tus imágenes
import imagenResbalosa from "../../../assets/images/Reusable/escalera_resbalosa.png";
import imagenCelular from "../../../assets/images/Reusable/escalera_celular.png"; 
import imagenPrisa from "../../../assets/images/Reusable/escalera_prisa.png";
import imagenSinBarandal from "../../../assets/images/Reusable/no_baranda.png";
import imagenMantenimiento from "../../../assets/images/Reusable/escalera_faltamantenimiento.png";
import imagenCalzado from "../../../assets/images/Reusable/calzado_inadecuado.png";

const Screen03 = ({ onNext, onBack }) => {
  const [cartasVolteadas, setCartasVolteadas] = useState([]);

  const causas = [
    {
      id: 1,
      titulo: "Superficie Resbalosa",
      imagen: imagenResbalosa,
      quePasa: "Peldaños con agua, aceite o sin antideslizante",
      porqueOcurre: "40% de caídas por superficies resbaladizas"
    },
    {
      id: 2, 
      titulo: "Uso del Celular",
      imagen: imagenCelular,
      quePasa: "Distraído con el teléfono al bajar",
      porqueOcurre: "Reduce 70% de la conciencia del entorno"
    },
    {
      id: 3,
      titulo: "Prisa al Bajar", 
      imagen: imagenPrisa,
      quePasa: "Descenso rápido o saltando peldaños",
      porqueOcurre: "Cada segundo ahorrado aumenta 5x el riesgo"
    },
    {
      id: 4,
      titulo: "Sin Barandal",
      imagen: imagenSinBarandal, 
      quePasa: "Mano libre sin usar el barandal",
      porqueOcurre: "Pierdes 3 puntos de contacto críticos"
    },
    {
      id: 5,
      titulo: "Falta Mantenimiento",
      imagen: imagenMantenimiento,
      quePasa: "Peldaños rotos o iluminación deficiente",
      porqueOcurre: "25% de accidentes por fallas estructurales"
    },
    {
      id: 6,
      titulo: "Calzado Inadecuado",
      imagen: imagenCalzado,
      quePasa: "Zapatos sin tracción o tacones altos",
      porqueOcurre: "Reduce estabilidad en 60%"
    }
  ];

  const toggleCarta = (id) => {
    setCartasVolteadas(prev => 
      prev.includes(id) 
        ? prev.filter(cartaId => cartaId !== id)
        : [...prev, id]
    );
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      overflow: 'hidden',
      fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 100%)',
      color: 'white'
    }}>
      
      {/* Contenido Principal */}
      <div style={{
        padding: '1rem 2rem',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>

        {/* Título */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '1rem',
          flexShrink: 0
        }}>
          <h1 style={{ 
            fontSize: '2.2rem',
            margin: '0 0 0.5rem 0',
            textShadow: '0 4px 12px rgba(0,0,0,0.8)'
          }}>
            Causas de Caídas en Escaleras
          </h1>
          <p style={{
            fontSize: '1.1rem',
            opacity: 0.9,
            margin: 0
          }}>
            Gira cada tarjeta para descubrir las causas
          </p>
        </div>

        {/* Grid de Flip Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
          width: '100%',
          height: 'calc(100vh - 180px)',
          marginBottom: '1rem',
          flex: 1,
          padding: '0 1rem'
        }}>
{causas.map((causa) => {
  const isVolteada = cartasVolteadas.includes(causa.id);
  
  return (
    <div
      key={causa.id}
      style={{
        perspective: '1000px',
        position: 'relative',
        cursor: 'pointer',
        height: '100%',
      }}
      onClick={() => toggleCarta(causa.id)}
    >
      {/* Contenedor con rotación */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          transformStyle: 'preserve-3d',
          transform: isVolteada ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRENTE */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            borderRadius: '1rem',
            overflow: 'hidden',
            border: '3px solid rgba(255,255,255,0.4)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}
        >
          <img
            src={causa.imagen}
            alt={causa.titulo}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
              padding: '1.2rem 1rem',
              color: 'white',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '1.3rem',
                textAlign: 'center',
                fontWeight: 'bold',
                textShadow: '0 2px 4px rgba(0,0,0,0.8)',
              }}
            >
              {causa.titulo}
            </h3>
          </div>
        </div>

{/* REVERSO */}
<div
  style={{
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    transform: 'rotateY(180deg)',
    borderRadius: '1rem',
    overflow: 'hidden',
    border: '3px solid #10b981',
    boxShadow: '0 8px 32px rgba(16,185,129,0.3)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  }}
>
  {/* Imagen de fondo nítida */}
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${causa.imagen})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'brightness(1.05) saturate(0.95)',
      zIndex: 0,
    }}
  ></div>

  {/* Velo oscuro sutil sobre toda la imagen */}
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', // 🔥 el toque que faltaba
      zIndex: 1,
    }}
  ></div>

  {/* Degradado inferior para reforzar lectura */}
  <div
    style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '70%',
      background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.8) 100%)',
      zIndex: 2,
    }}
  ></div>

  {/* Contenido */}
  <div
    style={{
      position: 'relative',
      zIndex: 2,
      padding: '1.5rem',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
    }}
  >
    <h3
      style={{
        margin: '0 0 1.2rem 0',
        fontSize: '1.4rem',
        color: '#ffffff',
        textAlign: 'center',
        borderBottom: '3px solid #10b981',
        paddingBottom: '0.8rem',
        fontWeight: 'bold',
        textShadow: '0 3px 6px rgba(0,0,0,0.8)', // 💡 mejora contraste
      }}
    >
      {causa.titulo}
    </h3>

    <div style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div
          style={{
            background: '#ef4444',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '0.8rem',
            flexShrink: 0,
            boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
          }}
        >
          <span style={{ color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>!</span>
        </div>
        <div>
          <strong style={{ textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>Qué pasa:</strong>
          <p style={{
            margin: 0,
            fontSize: '0.9rem',
            color: '#f3f4f6',
            textShadow: '0 2px 5px rgba(0,0,0,0.7)', // 💡 realza legibilidad
          }}>
            {causa.quePasa}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        <div
          style={{
            background: '#f59e0b',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '0.8rem',
            flexShrink: 0,
            boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
          }}
        >
          <span style={{ color: 'white', fontSize: '1rem' }}>🔍</span>
        </div>
        <div>
          <strong style={{ textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>Por qué ocurre:</strong>
          <p style={{
            margin: 0,
            fontSize: '0.9rem',
            color: '#f3f4f6',
            textShadow: '0 2px 5px rgba(0,0,0,0.7)', // 💡 claridad total
          }}>
            {causa.porqueOcurre}
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
      </div>

      {/* Botón fijo encima (visible siempre) */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          toggleCarta(causa.id);
        }}
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          border: '3px solid white',
          boxShadow: '0 4px 20px rgba(16,185,129,0.6)',
          fontSize: '1.4rem',
          zIndex: 5, // 🔥 Mantiene el botón por encima
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 25px rgba(16,185,129,0.8)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(16,185,129,0.6)';
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M1 4v6h6" />
          <path d="M23 20v-6h-6" />
          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
        </svg>
      </div>
    </div>
  );
})}
        </div>

        {/* Botones de Navegación */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '800px',
          margin: '0 auto',
          paddingTop: '1rem'
        }}>
          <button
            onClick={onBack}
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              padding: '0.8rem 2rem',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '0.8rem',
              cursor: 'pointer',
              fontWeight: 'bold',
              backdropFilter: 'blur(10px)',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
            }}
          >
            ← Volver
          </button>
          
          <button
            onClick={onNext}
            style={{
              backgroundColor: '#10b981',
              color: 'white',
              padding: '0.8rem 2.5rem',
              border: 'none',
              borderRadius: '0.8rem',
              cursor: 'pointer',
              fontWeight: 'bold',
              backdropFilter: 'blur(10px)',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#059669';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 25px rgba(16, 185, 129, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#10b981';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.4)';
            }}
          >
            Aprender Prevención →
          </button>
        </div>

      </div>

      {/* Animaciones CSS */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }
        `}
      </style>

    </div>
  );
};

export default Screen03;