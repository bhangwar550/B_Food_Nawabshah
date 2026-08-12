import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30">
                <span className="text-white text-xl font-black">B</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-white">
                B Food <span className="text-red-500">Nawabshah</span>
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your ultimate destination for fresh burgers, crispy pizzas, Biryani, and beverages delivered straight to your doorstep in Nawabshah.
            </p>
            <div className="flex items-center space-x-2 text-xs text-green-400 font-medium bg-green-950/50 border border-green-800/50 px-3 py-1.5 rounded-full w-max">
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
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 B Food Nawabshah. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed & Developed with <span className="text-red-500">❤️</span> by <span className="text-gray-300 font-semibold">Kamran Ali</span>
          </p>
        </div>
      </div>
    </footer>
  );
}