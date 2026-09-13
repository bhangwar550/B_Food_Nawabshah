import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function FoodCard({ item, onAddToCart }) {
  const [added, setAdded] = useState(false);

  if (!item) return null;

  const isMart = item.category === 'Mart';

  const handleAdd = () => {
    onAddToCart(item);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1500); // 1.5 seconds ke baad button wapas normal ho jayega
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden flex flex-col justify-between group transition-all"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className={`backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-md ${
            isMart ? 'bg-emerald-600/90' : 'bg-red-600/90'
          }`}>
            {item.category}
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <h4 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors line-clamp-1">
            {item.name}
          </h4>
          <p className={`font-extrabold text-base mt-1 ${isMart ? 'text-emerald-600' : 'text-red-600'}`}>
            Rs. {item.price}
          </p>
        </div>

        {/* Order Now Button - Item add karega aur animated arrow/feedback dega */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className={`mt-4 w-full text-white font-bold py-2.5 rounded-xl transition shadow-md text-sm flex items-center justify-center space-x-2 cursor-pointer ${
            added 
              ? 'bg-green-600 shadow-green-100' 
              : isMart 
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100' 
                : 'bg-red-600 hover:bg-red-700 shadow-red-100'
          }`}
        >
          <span>{added ? 'Added to Cart!' : 'Order Now'}</span>
          {!added && (
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 animate-pulse">
              ➔
            </span>
          )}
          <span>{added ? '✅' : '🛒'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
}