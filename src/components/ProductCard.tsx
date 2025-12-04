'use client';

import { Product } from '../types';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
    >
      {/* Imagen del producto */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Badge de rating */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-sm">{product.rating}</span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-5">
        {/* Marca y categoría */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
            {product.brand}
          </span>
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        {/* Nombre del producto */}
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Descripción */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Ingredientes destacados */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.ingredients.slice(0, 3).map((ingredient, idx) => (
            <span
              key={idx}
              className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded-full"
            >
              {ingredient}
            </span>
          ))}
          {product.ingredients.length > 3 && (
            <span className="text-xs text-gray-500 px-2 py-1">
              +{product.ingredients.length - 3}
            </span>
          )}
        </div>

        {/* Precio y botón */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-shadow text-sm font-medium"
          >
            <ShoppingCart size={16} />
            Ver más
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}