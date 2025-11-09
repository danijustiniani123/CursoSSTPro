import React from "react";
import logoAzul from "../../assets/images/Reusable/blanco.png";

export default function CourseShell({ children }) {
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: 'transparent',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Logo */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        zIndex: 1000
      }}>
        <div style={{ 
          width: '140px',
          height: 'auto'
        }}>
          <img 
            src={logoAzul} 
            alt="Logo" 
            style={{ 
              width: '100%',
              height: 'auto',
              maxHeight: '80px',
              objectFit: 'contain'
            }} 
          />
        </div>
      </div>

      {/* Botón de pantalla completa - VERDE MÁS OSCURO */}
      <div 
        onClick={toggleFullscreen}
        role="button"
        tabIndex={0}
        onKeyPress={(e) => e.key === 'Enter' && toggleFullscreen()}
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          backgroundColor: '#5a8c00', // Verde más oscuro
          color: 'white',
          padding: '0.7rem 1.5rem',
          borderRadius: '0.5rem',
          border: '2px solid rgba(255,255,255,0.8)',
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.3s ease',
          zIndex: 1000,
          fontSize: '0.9rem',
          boxShadow: '0 4px 15px rgba(90, 140, 0, 0.4)',
          userSelect: 'none',
          backdropFilter: 'blur(10px)'
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = '#4a7500'; // Verde aún más oscuro
          e.target.style.transform = 'scale(1.05)';
          e.target.style.boxShadow = '0 6px 20px rgba(90, 140, 0, 0.6)';
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = '#5a8c00';
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 4px 15px rgba(90, 140, 0, 0.4)';
        }}
      >
        ⛶ Pantalla Completa
      </div>
      
      {/* Contenido */}
      <div style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        zIndex: 1
      }}>
        {children}
      </div>
    </div>
  );
}