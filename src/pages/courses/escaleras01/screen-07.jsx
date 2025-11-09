import React, { useState, useEffect } from "react";
import { sp } from "../../../config/pnpConfig";


// Función para parsear opciones del JSON
function parsearOpciones(opcionesJson) {
  console.log("🔹 Parseando opciones:", opcionesJson);
  
  try {
    if (typeof opcionesJson === 'string') {
      const opcionesArray = JSON.parse(opcionesJson);
      // Extraer solo el texto de cada opción
      return opcionesArray.map(opcion => opcion.texto);
    }
    
    // Si ya es un array, devolverlo directamente
    if (Array.isArray(opcionesJson)) {
      return opcionesJson;
    }
    
    return [];
  } catch (error) {
    console.error("❌ Error parseando opciones:", error);
    return [];
  }
}

// Función para encontrar respuesta correcta
function encontrarRespuestaCorrecta(opcionesJson) {
  try {
    if (typeof opcionesJson === 'string') {
      const opcionesArray = JSON.parse(opcionesJson);
      const opcionCorrecta = opcionesArray.find(opcion => opcion.correct === true);
      return opcionCorrecta ? opcionCorrecta.texto : null;
    }
    
    // Si ya es un array, buscar directamente
    if (Array.isArray(opcionesJson)) {
      const opcionCorrecta = opcionesJson.find(opcion => opcion.correct === true);
      return opcionCorrecta ? opcionCorrecta.texto : null;
    }
    
    return null;
  } catch (error) {
    console.error("❌ Error encontrando respuesta correcta:", error);
    return null;
  }
}

export default function Screen07({ cursoID, onBack, onNext }) {
  const [preguntas, setPreguntas] = useState([]);
  const [cursoInfo, setCursoInfo] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCursoYPreguntas = async () => {
      try {
        setLoading(true);
        console.log("🔹 Buscando curso con ID:", cursoID);

        // 1. Obtener información del curso
        const cursos = await sp.web.lists.getByTitle("Cursos")
          .items.filter(`ID eq ${cursoID}`)
          .get();

        if (cursos.results && cursos.results.length > 0) {
          const curso = cursos.results[0];
          console.log("✅ Curso encontrado:", curso.Titulo);
          setCursoInfo(curso);
        } else {
          throw new Error("Curso no encontrado");
        }

        // 2. Buscar preguntas por Microcurso (TEXTO) en lugar de CursoId
        const tituloCurso = "Escaleras Fijas";
        const preguntasResult = await sp.web.lists.getByTitle("PreguntaQuizz")
          .items.filter(`Microcurso eq '${tituloCurso}'`)
          .get();

        const preguntasEncontradas = preguntasResult.results || preguntasResult;
        console.log("✅ Preguntas encontradas:", preguntasEncontradas.length);
        
        // Debug: ver la estructura de las preguntas
        if (preguntasEncontradas.length > 0) {
          console.log("🔍 Primera pregunta completa:", preguntasEncontradas[0]);
          console.log("📝 Opciones de la primera pregunta:", preguntasEncontradas[0].Opciones);
          console.log("📝 Tipo de opciones:", typeof preguntasEncontradas[0].Opciones);
        }
        
        // Procesar preguntas para agregar respuesta correcta
        const preguntasProcesadas = preguntasEncontradas.map(pregunta => ({
          ...pregunta,
          RespuestaCorrecta: encontrarRespuestaCorrecta(pregunta.Opciones),
          OpcionesParseadas: parsearOpciones(pregunta.Opciones) // Pre-parsear las opciones
        }));

        setPreguntas(preguntasProcesadas);

      } catch (err) {
        console.error("❌ Error cargando datos:", err);
        setError("Error al cargar el contenido del curso: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCursoYPreguntas();
  }, [cursoID]);

  const handleSelect = async (opcion) => {
  setSeleccion(opcion);

  try {
    const respuestaCorrecta = preguntas[currentIndex].RespuestaCorrecta;
    
    // Asegurar que todos los valores sean strings
    const respuestaData = {
      Microcurso: cursoInfo?.Titulo || "Escaleras Fijas", // Convertir a string
      Usuario: "usuario1",
      Pregunta: preguntas[currentIndex].Preguntas,
      Respuesta: opcion,
      Correcta: (opcion === respuestaCorrecta).toString(), // Convertir boolean a string
      Fecha: new Date().toISOString(),
      CursoId: cursoID.toString() // Convertir a string
    };

    console.log("🔹 Enviando respuesta:", respuestaData);

    await sp.web.lists.getByTitle("QuizzRespuestas").items.add(respuestaData);
    console.log("✅ Respuesta guardada");

  } catch (err) {
    console.error("❌ Error guardando respuesta:", err);
  }

  setTimeout(() => {
    setSeleccion(null);
    if (currentIndex < preguntas.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleFinishQuiz();
    }
  }, 1000);
};

const handleFinishQuiz = async () => {
  try {
    // Obtener el usuario actual (debes tener esto en tu contexto de autenticación)
    const usuarioActual = user?.displayName || "Usuario";
    const usuarioEmail = user?.mail || user?.userPrincipalName;

    // Calcular nota
    const respuestasResult = await sp.web.lists.getByTitle("QuizzRespuestas")
      .items.filter(`Microcurso eq ${cursoID} and Usuario eq '${usuarioActual}'`)
      .get();

    const respuestas = respuestasResult.results || respuestasResult;
    const correctas = respuestas.filter(r => r.Correcta).length;
    const notaFinal = preguntas.length > 0 ? Math.round((correctas / preguntas.length) * 100) : 0;

    // Guardar nota final
    await sp.web.lists.getByTitle("QuizzNotasFinales").items.add({
      MicroCurso: cursoInfo?.Titulo || "Escaleras Fijas",
      Usuario: usuarioActual,
      Email: usuarioEmail, // Guardar email también
      NotaFinal: notaFinal,
      Fecha: new Date().toISOString(),
      CursoId: cursoID
    });

    console.log("✅ Quiz finalizado. Nota:", notaFinal);
    
    // Pasar el email al siguiente screen
    onNext(usuarioEmail);

  } catch (err) {
    console.error("❌ Error finalizando quiz:", err);
  }
};

  if (loading) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center px-4 bg-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg">Cargando preguntas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center px-4 bg-slate-100">
        <div className="text-center text-red-600">
          <h2 className="text-xl font-bold mb-2">Error</h2>
          <p>{error}</p>
          <button
            onClick={onBack}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
          >
            ← Volver
          </button>
        </div>
      </div>
    );
  }

  if (!preguntas.length) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center px-4 bg-slate-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{cursoInfo?.Titulo}</h2>
          <p className="text-gray-600 mb-4">{cursoInfo?.Descripcion}</p>
          <p className="mb-4 text-red-500">No hay preguntas disponibles para este curso.</p>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
          >
            ← Volver al menú
          </button>
        </div>
      </div>
    );
  }

  const currentPregunta = preguntas[currentIndex];
  
  // Usar las opciones ya parseadas
  const opciones = currentPregunta.OpcionesParseadas || [];

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center px-4 bg-slate-100">
      {/* Header con info del curso */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{cursoInfo?.Titulo}</h1>
        <p className="text-gray-600">{cursoInfo?.Descripcion}</p>
      </div>

      {/* Progress */}
      <div className="w-full max-w-md mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Pregunta {currentIndex + 1} de {preguntas.length}</span>
          <span>{Math.round(((currentIndex + 1) / preguntas.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / preguntas.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Pregunta */}
      <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl w-full mb-6">
        <h2 className="text-xl font-bold text-center mb-4">
          {currentPregunta.Preguntas}
        </h2>

        {/* Opciones - AHORA usando las opciones ya parseadas */}
        <div className="flex flex-col gap-3">
          {opciones.map((op, index) => (
            <button
              key={index}
              onClick={() => handleSelect(op)}
              disabled={seleccion !== null}
              className={`px-6 py-3 rounded-lg border-2 font-medium transition-all ${
                seleccion === op 
                  ? op === currentPregunta.RespuestaCorrecta
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-red-500 text-white border-red-500"
                  : "bg-white text-black border-gray-300 hover:bg-blue-50 hover:border-blue-300"
              }`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>

      {/* Navegación */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition"
        >
          ← Salir del curso
        </button>
      </div>

      {/* Feedback */}
      {seleccion && (
        <div className={`mt-4 p-3 rounded-lg text-white ${
          seleccion === currentPregunta.RespuestaCorrecta ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {seleccion === currentPregunta.RespuestaCorrecta 
            ? '✅ ¡Respuesta correcta!' 
            : '❌ Respuesta incorrecta'
          }
        </div>
      )}
    </div>
  );
}