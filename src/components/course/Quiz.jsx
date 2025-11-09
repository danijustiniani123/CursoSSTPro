import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Quiz({ question, options, correctAnswer, onNext }) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleSelect = (option) => {
    setSelected(option);
    if (option === correctAnswer) {
      setFeedback("✅ ¡Correcto!");
      setTimeout(() => {
        setFeedback(null);
        onNext();
      }, 1000);
    } else {
      setFeedback("❌ Incorrecto, intenta de nuevo.");
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  return (
    <motion.div
      className="p-6 bg-white rounded-2xl shadow-lg text-gray-800 w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-center">{question}</h2>

      <div className="flex flex-col gap-3">
        {options.map((option, i) => (
          <Button
            key={i}
            variant={selected === option ? "secondary" : "outline"}
            className={`w-full text-left text-base transition-all ${
              selected === option
                ? "bg-blue-500 text-white shadow-md"
                : "hover:bg-blue-100"
            }`}
            onClick={() => handleSelect(option)}
          >
            {option}
          </Button>
        ))}
      </div>

      {feedback && (
        <motion.div
          className="mt-4 text-center text-lg font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {feedback}
        </motion.div>
      )}
    </motion.div>
  );
}