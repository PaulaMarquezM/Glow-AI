'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Shield, Zap, Search } from 'lucide-react';
import ChatBot from '@/src/components/ChatBot';
import SkinQuiz from '@/src/components/SkinQuiz';
import ProductCard from '@/src/components/ProductCard';
import { Product } from '../types'; 

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizResults, setQuizResults] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const handleQuizComplete = async (results: any) => {
    setQuizResults(results);
    setShowQuiz(false);
    
    // Cargar productos recomendados
    setLoading(true);
    try {
      const response = await fetch(
        `/api/products?skinType=${results.skinType}&concerns=${results.concerns.join(',')}`
      );
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <Sparkles className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  GlowIA
                </h1>
                <p className="text-xs text-gray-600">Tu experta en skincare</p>
              </div>
            </div>

            {quizResults && (
              <div className="hidden md:flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full">
                <span className="text-sm font-medium text-purple-900">
                  Piel {quizResults.skinType}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {!showQuiz && !quizResults && (
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Hero content */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="mb-8 inline-block"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-purple-500/50">
                <Sparkles size={40} className="text-white" />
              </div>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Descubre tu
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                {' '}rutina perfecta
              </span>
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Análisis personalizado con IA para encontrar los productos ideales para tu tipo de piel
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowQuiz(true)}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-shadow flex items-center justify-center gap-2"
              >
                <Sparkles size={24} />
                Analizar mi piel
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-purple-200"
              >
                Explorar productos
              </motion.button>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/60 backdrop-blur p-6 rounded-2xl shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Personalizado</h3>
                <p className="text-gray-600 text-sm">
                  Productos específicos para tu tipo de piel y necesidades
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/60 backdrop-blur p-6 rounded-2xl shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Seguro</h3>
                <p className="text-gray-600 text-sm">
                  Recomendaciones basadas en ingredientes probados
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/60 backdrop-blur p-6 rounded-2xl shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">IA Experta</h3>
                <p className="text-gray-600 text-sm">
                  Asistente inteligente disponible 24/7 para tus dudas
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Quiz Section */}
      {showQuiz && (
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto"
          >
            <SkinQuiz onComplete={handleQuizComplete} />
          </motion.div>
        </div>
      )}

      {/* Results Section */}
      {quizResults && !showQuiz && (
        <div className="container mx-auto px-4 py-12">
          {/* Resultados del análisis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl shadow-2xl p-8 mb-12 text-white"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles size={32} />
              <h2 className="text-3xl font-bold">Tu Análisis de Piel</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold mb-2 opacity-90">Tipo de piel:</h3>
                <p className="text-2xl font-bold capitalize">{quizResults.skinType}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2 opacity-90">Preocupaciones principales:</h3>
                <div className="flex flex-wrap gap-2">
                  {quizResults.concerns.map((concern: string, idx: number) => (
                    <span
                      key={idx}
                      className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm"
                    >
                      {concern}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <h3 className="font-semibold mb-2">Recomendaciones:</h3>
              <p className="opacity-90">{quizResults.recommendations}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Prioridad:</h3>
              <p className="text-lg opacity-90">{quizResults.priority}</p>
            </div>
          </motion.div>

          {/* Productos recomendados */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Productos Recomendados para Ti
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full"
              />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {products.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No se encontraron productos. Intenta ajustar tus preferencias.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ChatBot */}
      <ChatBot userProfile={quizResults} />

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur mt-20 py-8 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            Hecho con{' '}
            <Heart className="inline text-pink-500 fill-pink-500" size={16} />{' '}
            por GlowIA
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Las recomendaciones son generadas por IA y no sustituyen el consejo médico profesional.
          </p>
        </div>
      </footer>
    </div>
  );
}