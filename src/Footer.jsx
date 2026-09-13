import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative bg-[#080812] text-gray-300 pt-16 pb-8 border-t border-gray-800/80 overflow-hidden">
      
      {/* 🌌 Background Moving Neon Geometric & Circles Animations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-50">
        
        {/* Moving Neon Purple Circle 1 */}
        <motion.div 
          className="absolute w-56 h-56 rounded-full border border-purple-500/30 bg-purple-950/10"
          animate={{ 
            x: ['-10vw', '70vw', '20vw', '-10vw'],
            y: ['-10vh', '40vh', '70vh', '-10vh'],
            scale: [1, 1.2, 0.9, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Rotating & Moving Neon Blue Circle 2 */}
        <motion.div 
          className="absolute w-72 h-72 rounded-full border-2 border-indigo-500/40 shadow-[0_0_25px_rgba(99,102,241,0.25)]"
          animate={{ 
            x: ['80vw', '20vw', '60vw', '80vw'],
            y: ['50vh', '10vh', '60vh', '50vh'],
            rotate: [360, 0]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />

        {/* Small Floating Ring 1 */}
        <motion.div 
          className="absolute w-24 h-24 rounded-full border border-blue-500/30"
          animate={{ 
            x: ['40vw', '80vw', '10vw', '40vw'],
            y: ['20vh', '80vh', '40vh', '20vh']
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Small Floating Ring 2 */}
        <motion.div 
          className="absolute w-16 h-16 rounded-full border border-purple-400/40"
          animate={{ 
            x: ['10vw', '50vw', '30vw', '10vw'],
            y: ['60vh', '20vh', '80vh', '60vh']
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Moving Neon Blue Lines/Strokes */}
        <motion.div 
          className="absolute w-40 h-1 bg-gradient-to-r from-blue-500 to-transparent rotate-45"
          animate={{ 
            x: ['-20vw', '90vw', '-20vw'],
            y: ['10vh', '70vh', '10vh'],
            opacity: [0.2, 0.9, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div 
          className="absolute w-48 h-1 bg-gradient-to-r from-purple-500 to-transparent -rotate-12"
          animate={{ 
            x: ['90vw', '-10vw', '90vw'],
            y: ['80vh', '20vh', '80vh'],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating Dot Grid Pattern */}
        <motion.div 
          className="absolute grid grid-cols-8 gap-1.5 opacity-30"
          animate={{ 
            x: [0, 25, -25, 0],
            y: [0, -20, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: '15%', right: '10%' }}
        >
          {[...Array(24)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30">
                <span className="text-white text-xl font-black">B</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-white">
                B Food <span className="text-red-500">Nawabshah</span>
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your ultimate destination for fresh burgers, crispy pizzas, Biryani, and beverages delivered straight to your doorstep in Nawabshah.
            </p>
            <div className="flex items-center space-x-2 text-xs text-green-400 font-medium bg-green-950/60 border border-green-800/50 px-3 py-1.5 rounded-full w-max">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Open & Delivering Now (30 Mins)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-red-600 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition">Home Menu</a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">Special Deals</a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">Track Order</a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">Contact WhatsApp</a>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-red-600 pl-3">
              Top Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><span className="hover:text-red-500 transition cursor-pointer">Crispy Burgers</span></li>
              <li><span className="hover:text-red-500 transition cursor-pointer">Hot & Spicy Pizzas</span></li>
              <li><span className="hover:text-red-500 transition cursor-pointer">Sindhi Biryani & Pulao</span></li>
              <li><span className="hover:text-red-500 transition cursor-pointer">Cold Drinks & Beverages</span></li>
            </ul>
          </div>

          {/* Contact & Delivery Info */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide border-l-4 border-red-600 pl-3">
              Delivery Hub
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <span className="text-red-500">📍</span>
                <span>Main City Area, Nawabshah, Sindh, Pakistan</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-500">📞</span>
                <div>
                  <p className="font-semibold text-white">Kamran Ali</p>
                  <p className="text-xs">WhatsApp: 0305-3035304</p>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-red-500">⚡</span>
                <span>Flat Delivery Charges: Rs. 120</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-gray-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 B Food Nawabshah. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed & Developed with <span className="text-red-500">❤️</span> by <span className="text-gray-300 font-semibold">Kamran Ali</span>
          </p>
        </div>
      </div>
    </footer>
  );
}