import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-emerald-400 mb-4"
      >
        Un paso en falso puede cambiarlo todo.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-gray-300 mb-8 max-w-lg"
      >
        Aprende buenas prácticas de seguridad en cursos breves, interactivos y profesionales.
      </motion.p>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to="/course/1"
          className="bg-emerald-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-emerald-600"
        >
          Iniciar Curso
        </Link>
      </motion.div>
    </section>
  );
};

export default Home;