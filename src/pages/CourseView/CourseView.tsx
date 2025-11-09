import { useParams } from "react-router-dom";

const CourseView = () => {
  const { id } = useParams();

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-emerald-400 mb-4">
        Curso #{id}: Escaleras Fijas
      </h2>
      <p className="text-gray-300">
        Este es un ejemplo de microcurso. Aquí irán tus pantallas (Presentación, Lección, Evaluación, etc.).
      </p>
    </div>
  );
};

export default CourseView;