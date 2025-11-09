import React, { useState } from "react";
import imagenFondo from "../../../assets/images/Reusable/Caida_de_escalera_fija.png";

const Screen02 = ({ onNext, onBack }) => {
  const [activeEvent, setActiveEvent] = useState(0);
  const [eventosVistos, setEventosVistos] = useState(new Set([0]));

  const eventos = [
    {
      fecha: "Enero 2023",
      titulo: "Primera Caída - Oficina Principal",
      descripcion: "Colaborador resbaló en el peldaño superior de la escalera fija del área de archivos. Resultado: Esguince de tobillo y moretones graves.",
      consecuencia: "3 días de incapacidad médica",
      aprendido: "Se identificó falta de superficie antideslizante en los peldaños"
    },
    {
      fecha: "Marzo 2023", 
      titulo: "Fractura de Pie - Oficina Norte",
      descripcion: "Supervisor cayó desde el tercer peldaño debido a barandal suelto. Fractura del metatarsiano del pie derecho.",
      consecuencia: "45 días de incapacidad, cirugía requerida",
      aprendido: "Necesidad de inspección mensual de barandales"
    },
    {
      fecha: "Junio 2023",
      titulo: "Caída en Obra - Proyecto Centro",
      descripcion: "Colaboradora bajaba escalera fija de acceso y resbaló en el último peldaño. Fractura del pie izquierdo.",
      consecuencia: "60 días de recuperación, terapia física",
      aprendido: "Importancia del calzado de seguridad y mantenimiento de peldaños"
    },
    {
      fecha: "Septiembre 2023",
      titulo: "Casi Accidente - Oficina Central", 
      descripcion: "Peldaño se soltó durante el uso regular. El colaborador logró agarrarse del barandal a tiempo.",
      consecuencia: "Incidente reportado, sin lesiones",
      aprendido: "Implementación de checklist de inspección semanal"
    }
  ];

  const eventoActual = eventos[activeEvent];
  const todosEventosVistos = eventosVistos.size === eventos.length;

  const handleSiguienteEvento = () => {
    const nuevoEvento = Math.min(eventos.length - 1, activeEvent + 1);
    setActiveEvent(nuevoEvento);
    
    const nuevosEventosVistos = new Set(eventosVistos);
    nuevosEventosVistos.add(nuevoEvento);
    setEventosVistos(nuevosEventosVistos);
  };

  const handleAnteriorEvento = () => {
    setActiveEvent(prev => Math.max(0, prev - 1));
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
      color: 'white'
    }}>
      
      {/* Imagen de fondo */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0
      }}>
        <img 
          src={imagenFondo} 
          alt="Caída de escalera fija" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.7) contrast(1.1)'
          }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.7) 0%, rgba(55, 48, 163, 0.6) 100%)'
        }}></div>
      </div>

      {/* Contenido Principal */}
      <div style={{
        padding: '2rem',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1
      }}>

        {/* Título */}
        <h2 style={{ 
          margin: '0 0 3rem 0', 
          fontSize: '2.5rem',
          textAlign: 'center',
          textShadow: '0 4px 12px rgba(0,0,0,0.8)'
        }}>
          📈 Línea de Tiempo - Eventos Reales
        </h2>

        {/* Indicador de Progreso */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '3rem'
        }}>
          {eventos.map((_, index) => (
            <div
              key={index}
              onClick={() => setActiveEvent(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: eventosVistos.has(index) ? '#10b981' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: eventosVistos.has(index) ? '2px solid white' : 'none'
              }}
            />
          ))}
        </div>

        {/* Tarjeta del Evento */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '1rem',
          padding: '2.5rem',
          maxWidth: '800px',
          width: '100%',
          color: '#1e3a8a',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          position: 'relative',
          backdropFilter: 'blur(10px)',
          marginBottom: '2rem'
        }}>
          
          {/* Fecha */}
          <div style={{
            position: 'absolute',
            top: '-15px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#ef4444',
            color: 'white',
            padding: '0.5rem 1.5rem',
            borderRadius: '2rem',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }}>
            {eventoActual.fecha}
          </div>

          <h3 style={{
            fontSize: '1.8rem',
            marginBottom: '1.5rem',
            color: '#1e3a8a',
            textAlign: 'center'
          }}>
            {eventoActual.titulo}
          </h3>

          <div style={{
            fontSize: '1.1rem',
            lineHeight: '1.6',
            marginBottom: '2rem',
            color: '#475569'
          }}>
            {eventoActual.descripcion}
          </div>

          <div style={{
            background: '#fef2f2',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem',
            borderLeft: '4px solid #ef4444'
          }}>
            <strong>🚨 Consecuencia:</strong> {eventoActual.consecuencia}
          </div>

          <div style={{
            background: '#f0fdf4',
            padding: '1rem',
            borderRadius: '0.5rem',
            borderLeft: '4px solid #10b981'
          }}>
            <strong>📚 Lección Aprendida:</strong> {eventoActual.aprendido}
          </div>

        </div>

        {/* Navegación entre Eventos */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem' // Espacio para los botones de navegación
        }}>
          <button
            onClick={handleAnteriorEvento}
            disabled={activeEvent === 0}
            style={{
              padding: '0.8rem 1.5rem',
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '0.5rem',
              cursor: activeEvent === 0 ? 'not-allowed' : 'pointer',
              opacity: activeEvent === 0 ? 0.5 : 1,
              backdropFilter: 'blur(10px)'
            }}
          >
            ← Anterior Evento
          </button>
          
          <button
            onClick={handleSiguienteEvento}
            disabled={activeEvent === eventos.length - 1}
            style={{
              padding: '0.8rem 1.5rem',
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '0.5rem',
              cursor: activeEvent === eventos.length - 1 ? 'not-allowed' : 'pointer',
              opacity: activeEvent === eventos.length - 1 ? 0.5 : 1,
              backdropFilter: 'blur(10px)'
            }}
          >
            Siguiente Evento →
          </button>
        </div>

        {/* Botones de Navegación (Volver/Continuar) - EN LA PARTE INFERIOR */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '800px',
          marginTop: 'auto', // Empuja los botones hacia abajo
          paddingTop: '2rem'
        }}>
          <button
            onClick={onBack}
            style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              padding: '0.7rem 1.5rem',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 'bold',
              backdropFilter: 'blur(10px)'
            }}
          >
            ← Volver
          </button>
          
          <button
            onClick={onNext}
            disabled={!todosEventosVistos}
            style={{
              backgroundColor: todosEventosVistos ? '#10b981' : 'rgba(255,255,255,0.2)',
              color: todosEventosVistos ? 'white' : 'rgba(255,255,255,0.5)',
              padding: '0.7rem 2rem',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: todosEventosVistos ? 'pointer' : 'not-allowed',
              fontWeight: 'bold',
              backdropFilter: 'blur(10px)'
            }}
          >
            {todosEventosVistos ? 'Continuar →' : 'Ver todos los eventos'}
          </button>
        </div>

      </div>

    </div>
  );
};

export default Screen02;