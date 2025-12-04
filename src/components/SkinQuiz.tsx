'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';

const QUESTIONS = [
  {
    id: 'shine',
    question: '¿Cómo describirías el brillo de tu piel durante el día?',
    options: [
      { value: 'mucho', label: 'Muy brillante, especialmente en zona T' },
      { value: 'normal', label: 'Brillo leve o equilibrado' },
      { value: 'poco', label: 'Opaca o sin brillo' },
      { value: 'zona-t', label: 'Solo brilla en zona T' },
    ],
  },
  {
    id: 'texture',
    question: '¿Cómo se siente tu piel al tacto?',
    options: [
      { value: 'suave', label: 'Suave y flexible' },
      { value: 'aspera', label: 'Áspera o con textura irregular' },
      { value: 'tirante', label: 'Tirante o seca' },
      { value: 'grasa', label: 'Grasosa o con exceso de sebo' },
    ],
  },
  {
    id: 'pores',
    question: '¿Cómo son tus poros?',
    options: [
      { value: 'grandes', label: 'Visibles y dilatados' },
      { value: 'normales', label: 'Apenas visibles' },
      { value: 'pequenos', label: 'Muy pequeños o imperceptibles' },
    ],
  },
  {
    id: 'concerns',
    question: '¿Cuáles son tus principales preocupaciones? (selecciona todas las que apliquen)',
    multiple: true,
    options: [
      { value: 'acne', label: 'Acné o granitos' },
      { value: 'manchas', label: 'Manchas o hiperpigmentación' },
      { value: 'arrugas', label: 'Líneas de expresión o arrugas' },
      { value: 'poros-abiertos', label: 'Poros abiertos' },
      { value: 'deshidratacion', label: 'Deshidratación' },
      { value: 'rojeces', label: 'Rojeces o rosácea' },
      { value: 'opacidad', label: 'Falta de luminosidad' },
    ],
  },
  {
    id: 'sensitivity',
    question: '¿Tu piel reacciona fácilmente a productos nuevos?',
    options: [
      { value: 'si', label: 'Sí, se irrita con facilidad' },
      { value: 'aveces', label: 'A veces, depende del producto' },
      { value: 'no', label: 'No, tolera bien la mayoría de productos' },
    ],
  },
  {
    id: 'age',
    question: '¿Cuál es tu rango de edad?',
    options: [
      { value: '15-20', label: '15-20 años' },
      { value: '21-30', label: '21-30 años' },
      { value: '31-40', label: '31-40 años' },
      { value: '41+', label: '41+ años' },
    ],
  },
];

export default function SkinQuiz({ onComplete }: { onComplete: (results: any) => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [analyzing, setAnalyzing] = useState(false);

  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (value: string) => {
    if (question.multiple) {
      const current = answers[question.id] || [];
      const newValue = current.includes(value)
        ? current.filter((v: string) => v !== value)
        : [...current, value];
      setAnswers({ ...answers, [question.id]: newValue });
    } else {
      setAnswers({ ...answers, [question.id]: value });
      
      // Auto-avanzar si no es pregunta múltiple
      setTimeout(() => {
        if (currentQuestion < QUESTIONS.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        }
      }, 300);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      analyzeResults();
    }
  };

  const analyzeResults = async () => {
    setAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-skin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      const results = await response.json();
      onComplete(results);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const canProceed = question.multiple 
    ? answers[question.id]?.length > 0 
    : answers[question.id];

  if (analyzing) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full mb-4"
        />
        <p className="text-gray-600">Analizando tu piel...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Pregunta {currentQuestion + 1} de {QUESTIONS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
          />
        </div>
      </div>

      {/* Pregunta */}
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = question.multiple
              ? answers[question.id]?.includes(option.value)
              : answers[question.id] === option.value;

            return (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className={isSelected ? 'text-purple-900 font-medium' : 'text-gray-700'}>
                    {option.label}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Botón siguiente para preguntas múltiples */}
        {question.multiple && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            disabled={!canProceed}
            className="mt-6 w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-shadow"
          >
            {currentQuestion === QUESTIONS.length - 1 ? (
              <>
                <Sparkles size={20} />
                Analizar mi piel
              </>
            ) : (
              <>
                Siguiente
                <ChevronRight size={20} />
              </>
            )}
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}