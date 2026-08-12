import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ cartCount, onOpenCart, searchTerm, setSearchTerm }) {
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-gradient-to-r from-white/95 via-red-50/60 to-orange-50/60 backdrop-blur-xl border-b border-red-100 shadow-sm overflow-hidden"
    >
      {/* Perfectly Aligned Diagonal Lines matching Hero Section coordinates */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 -right-20 w-[120%] h-[200%] bg-gradient-to-l from-red-500/10 via-transparent to-transparent transform -rotate-12 pointer-events-none border-t border-red-500/20"></div>
        <div className="absolute top-20 -right-20 w-[120%] h-[200%] bg-gradient-to-l from-orange-500/10 via-transparent to-transparent transform -rotate-12 pointer-events-none border-t border-orange-500/15"></div>
      </div>

      {/* Navbar Bottom Divider Line */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-red-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-1 sm:gap-4 relative z-10">
        
        {/* Brand Logo & Fade/Slide Animation Title */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center space-x-1.5 sm:space-x-2 cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-red-500/30">
            <span className="text-white text-base sm:text-xl font-black">B</span>
          </div>
          <div>
            {/* Smooth Entrance Animation Title */}
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-xs sm:text-xl font-black tracking-tight text-gray-900 leading-none min-h-[16px] sm:min-h-[24px] flex items-center space-x-1"
            >
              <span>B Food</span>
              <span className="text-red-600">Nawabshah</span>
            </motion.h1>

            {/* "📍 ONLY NAWABSHAH" Badge right below the title */}
            <div className="mt-1 flex items-center">
              <span className="bg-red-100 text-red-700 border border-red-200 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-inner tracking-wider">
                📍 ONLY NAWABSHAH
              </span>
            </div>
          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="flex-1 max-w-[100px] xs:max-w-[130px] sm:max-w-xs md:max-w-md mx-1 sm:mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search in Nawabshah..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-1.5 sm:py-2 pl-7 pr-2 sm:pl-9 sm:pr-4 text-[10px] sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-inner"
            />
            <span className="absolute left-2.5 top-2 sm:top-2.5 text-gray-400 text-xs sm:text-sm">🔍</span>
          </div>
        </div>

        {/* Right Actions: Direct Call Button & Cart */}
        <div className="flex items-center space-x-1 sm:space-x-3 shrink-0">
          
          {/* Direct Phone Call Button */}
          <motion.a
            href="tel:03053035304"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-full font-bold text-[10px] sm:text-xs transition shadow-xs cursor-pointer"
            title="Click to Call & Order"
          >
            <span className="text-xs sm:text-sm animate-bounce">📞</span>
            <div className="text-left leading-tight">
              <p className="text-[8px] sm:text-[9px] text-emerald-600 font-semibold">Order on Call</p>
              <p className="font-black text-[9px] sm:text-xs tracking-wide">0305-3035304</p>
            </div>
          </motion.a>

          {/* Cart Button */}
          <motion.div whileTap={{ scale: 0.95 }}>
            <button
              onClick={onOpenCart}
              className="relative bg-red-600 hover:bg-red-700 text-white px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full font-semibold flex items-center space-x-1 sm:space-x-2 transition shadow-md shadow-red-500/20 cursor-pointer text-xs sm:text-sm"
            >
              <span>🛒</span>
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute -top-1.5 -right-1.5 bg-white text-red-600 text-[10px] sm:text-xs font-black w-4 h-4 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shadow-md ring-2 ring-red-600"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </motion.div>

        </div>

      </div>
    </motion.header>
  );
}