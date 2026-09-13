import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ 
  cartCount, 
  onOpenCart, 
  searchTerm, 
  setSearchTerm, 
  activeOrder, 
  onOpenTracker, 
  onOpenAdmin 
}) {
  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl overflow-hidden text-white"
    >
      {/* Ambient Glowing Background Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 -right-20 w-[120%] h-[200%] bg-gradient-to-l from-red-600/10 via-transparent to-transparent transform -rotate-12 pointer-events-none"></div>
        <div className="absolute top-20 -right-20 w-[120%] h-[200%] bg-gradient-to-l from-blue-600/10 via-transparent to-transparent transform -rotate-12 pointer-events-none"></div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-1 sm:gap-4 relative z-10">
        
        {/* Brand Logo */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center space-x-2 cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30 border border-red-500/30">
            <span className="text-white text-base sm:text-xl font-black">B</span>
          </div>
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-xs sm:text-xl font-black tracking-tight text-white leading-none min-h-[16px] sm:min-h-[24px] flex items-center space-x-1"
            >
              <span>B Food</span>
              <span className="text-red-500">Nawabshah</span>
            </motion.h1>

            <div className="mt-1 flex items-center">
              <span className="bg-red-950/80 text-red-400 border border-red-800/50 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-inner tracking-wider">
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
              className="w-full bg-slate-900/90 border border-slate-700/80 rounded-full py-1.5 sm:py-2 pl-7 pr-2 sm:pl-9 sm:pr-4 text-[10px] sm:text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-inner backdrop-blur-md transition-all"
            />
            <span className="absolute left-2.5 top-2 sm:top-2.5 text-slate-400 text-xs sm:text-sm">🔍</span>
          </div>
        </div>

        {/* Right Actions: Admin Dashboard, My Orders, Call, & Cart */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
          
          {/* ⚙️ Admin Dashboard Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onOpenAdmin}
            className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 rounded-full font-bold flex items-center space-x-1 text-[10px] sm:text-xs shadow-md cursor-pointer transition"
          >
            <span>⚙️</span>
            <span className="hidden md:inline">Admin Panel</span>
          </motion.button>

          {/* 📦 My Orders Tracking Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onOpenTracker}
            className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 rounded-full font-bold flex items-center space-x-1 text-[10px] sm:text-xs shadow-md cursor-pointer transition border ${
              activeOrder 
                ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-500 animate-pulse' 
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700/80'
            }`}
          >
            <span>📦</span>
            <span className="hidden sm:inline">My Orders</span>
            {activeOrder && (
              <span className="w-2 h-2 rounded-full bg-white animate-ping ml-0.5"></span>
            )}
          </motion.button>

          {/* Direct Phone Call Button */}
          <motion.a
            href="tel:03053035304"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden lg:flex items-center space-x-1 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-800/50 px-3 py-1.5 rounded-full font-bold text-xs transition shadow-xs cursor-pointer backdrop-blur-md"
          >
            <span className="text-sm animate-bounce">📞</span>
            <div className="text-left leading-tight">
              <p className="text-[9px] text-emerald-500 font-semibold">Order on Call</p>
              <p className="font-black text-xs tracking-wide">0305-3035304</p>
            </div>
          </motion.a>

          {/* Cart Button */}
          <motion.div whileTap={{ scale: 0.95 }}>
            <button
              onClick={onOpenCart}
              className="relative bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full font-semibold flex items-center space-x-1 sm:space-x-2 transition shadow-lg shadow-red-900/40 cursor-pointer text-xs sm:text-sm border border-red-500/30"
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