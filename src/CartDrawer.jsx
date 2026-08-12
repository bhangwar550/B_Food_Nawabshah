import React from 'react';
import { motion } from 'framer-motion';
import CheckOut from './CheckOut';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  totalBill,
  totalItemsCount,
  isCheckoutOpen,
  setIsCheckoutOpen,
  onSubmitOrder
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col p-6 overflow-y-auto"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {isCheckoutOpen ? 'Checkout & Payment' : `Your Cart (${totalItemsCount})`}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-grow py-4 overflow-y-auto">
          {!isCheckoutOpen ? (
            // Cart Items List
            cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <span className="text-5xl mb-2">🛒</span>
                <p className="text-gray-500 font-medium">Your cart is empty.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center border-b pb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-xs text-gray-500">Rs. {item.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 bg-gray-100 rounded-lg font-bold text-gray-600 hover:bg-gray-200 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 bg-gray-100 rounded-lg font-bold text-gray-600 hover:bg-gray-200 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // Checkout Form with cartItems passed properly
            <CheckOut
              totalBill={totalBill}
              cartItems={cart}
              onSubmitOrder={onSubmitOrder}
              onBackToCart={() => setIsCheckoutOpen(false)}
            />
          )}
        </div>

        {/* Footer / Proceed & Continue Shopping Buttons (Visible only on Cart View) */}
        {!isCheckoutOpen && cart.length > 0 && (
          <div className="border-t pt-4 mt-auto space-y-3">
            
            {/* 🌟 Rich Glowing Animated Background Section for Boy & Rider */}
            <div className="w-full bg-gradient-to-br from-amber-50 via-orange-100 to-red-100 border border-orange-200/80 rounded-2xl py-3.5 px-3 overflow-hidden relative shadow-md space-y-2.5">
              
              {/* Subtle background glow effect */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-400/10 rounded-full blur-xl pointer-events-none"></div>

              {/* Boy Eating Animation */}
              <div className="flex items-center justify-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1],
                    y: [0, -2, 0] 
                  }}
                  transition={{ 
                    duration: 1.8, 
                    repeat: Infinity, 
                    ease: 'easeInOut' 
                  }}
                  className="flex items-center space-x-2 text-xs bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-orange-200 shadow-sm"
                >
                  <span className="text-base animate-bounce">🪑</span>
                  <span className="text-sm font-extrabold text-gray-800 tracking-tight">🍽️ Table</span>
                  <span className="text-base">👦</span>
                  <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Enjoying Food...</span>
                </motion.div>
              </div>

              {/* Slow Right-to-Left Rider Animation */}
              <div className="relative overflow-hidden py-1">
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: '-100%' }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: 'linear' 
                  }}
                  className="flex items-center justify-center space-x-2 text-lg"
                >
                  <span className="text-lg">🍔</span>
                  <span className="text-2xl drop-shadow-sm">💨🛵</span>
                  <span className="text-[10px] font-black bg-gradient-to-r from-red-600 to-orange-600 text-white px-2.5 py-0.5 rounded-full shadow-sm">Fast Delivery 🚀</span>
                </motion.div>
              </div>

              <div className="absolute inset-x-0 bottom-1 border-b-2 border-dashed border-orange-300/60"></div>
            </div>

            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total Bill:</span>
              <span className="text-red-600">Rs. {totalBill}</span>
            </div>

            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-green-100 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <span>→</span>
            </button>

            {/* Continue Shopping / Add More Items Button */}
            <button
              onClick={onClose}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 rounded-xl transition text-sm cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>+ Add More Items (Continue Shopping)</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}