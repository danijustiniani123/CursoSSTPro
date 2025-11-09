import React, { useState } from "react"; 
import imagenPersona from "../../../assets/images/Reusable/Personaagarraescalera.png"; 

const Screen01 = ({ onStart }) => { 
  const [isHovered, setIsHovered] = useState(false);

  // Colores corporativos
  const colors = {
    azul: '#005d9d',
    verde: '#76ab00', // Verde más oscuro
    gris: '#47555e',
    blanco: '#ffffff',
    naranja: '#f97316' // Color adicional para contraste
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
      position: 'relative'
    }}>
      
      {/* Imagen de fondo NUEVA */} 
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0
      }}>
<img 
  src={imagenPersona} 
  alt="Persona agarrando escalera correctamente" 
  style={{
    width: '100%',
    height: '100%',
    objectFit: 'cover',
objectPosition: 'center 30%',
    filter: 'brightness(0.8) contrast(1.1)'
  }}
/>
        {/* Overlay más oscuro para mejor legibilidad */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(0, 93, 157, 0.4) 0%, rgba(71, 85, 94, 0.5) 50%, rgba(0, 0, 0, 0.3) 100%)'
        }}></div>
      </div> 
      
      {/* Contenido principal */} 
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        textAlign: 'center',
        color: colors.blanco // Texto blanco para contraste con fondo oscuro
      }}>
        
        {/* Título principal - Blanco para máximo contraste */}
        <h1 style={{ 
          fontSize: '4rem',
          fontWeight: 'bold',
          marginBottom: '2rem',
          lineHeight: '1.1',
          textShadow: '0 4px 12px rgba(0,0,0,0.8)',
          maxWidth: '900px'
        }}>
          Seguridad en 
          <span style={{
  color: colors.blanco,
  display: 'block',
  textShadow: '0 4px 12px rgba(0,0,0,0.8)',
  fontSize: '4.5rem'
}}>
  Escaleras Fijas
</span>
        </h1>

        {/* Frase impactante - Con fondo oscuro */}
        <div style={{
          fontSize: '2rem',
          fontWeight: '300',
          marginBottom: '4rem',
          fontStyle: 'italic',
          maxWidth: '700px',
          lineHeight: '1.4',
          color: colors.blanco,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '2rem 3rem',
          borderRadius: '1.5rem',
          border: `3px solid ${colors.naranja}`,
          boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
          position: 'relative',
          backdropFilter: 'blur(10px)'
        }}>
          "Un paso en falso puede ser el último...
          <span style={{
            display: 'block',
            fontWeight: '600',
            fontSize: '1.8rem',
            marginTop: '1rem',
            color: colors.naranja
          }}>
            Tu seguridad es primero"
          </span>
          {/* Elemento decorativo */}
          <div style={{
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: colors.naranja,
            color: 'white',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: '0 4px 15px rgba(249, 115, 22, 0.5)'
          }}>
            ⚠️
          </div>
        </div>

        {/* Botón principal - NARANJA INTENSO para máximo contraste */}
        <button 
          onClick={onStart}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            backgroundColor: isHovered ? '#ea580c' : colors.naranja,
            color: colors.blanco,
            padding: '1.8rem 5rem',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '1rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: isHovered 
              ? '0 25px 50px rgba(249, 115, 22, 0.6), 0 0 0 4px rgba(255,255,255,0.9)' 
              : '0 20px 40px rgba(249, 115, 22, 0.5), 0 0 0 3px rgba(255,255,255,0.8)',
            transform: isHovered ? 'translateY(-4px) scale(1.05)' : 'translateY(0) scale(1)',
            position: 'relative',
            overflow: 'hidden',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          <span style={{ 
            position: 'relative', 
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            🎯 Iniciemos la Experiencia
            <span style={{
              fontSize: '1.3rem',
              transition: 'transform 0.3s ease',
              transform: isHovered ? 'translateX(8px) scale(1.2)' : 'translateX(0) scale(1)'
            }}>→</span>
          </span>
          
          {/* Efecto de brillo más intenso */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
            transition: 'left 0.6s ease',
            left: isHovered ? '100%' : '-100%'
          }}></div>
        </button>

      </div> 
    </div> 
  ); 
}; 

export default Screen01;