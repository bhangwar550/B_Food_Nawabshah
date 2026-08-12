import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero_section({ onExploreMenu }) {
  // Typewriter Words List
  const words = ["At Your Doorstep", "In Minutes", "Hot & Crispy"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // 20 Menu Items List for the Flipping Book
  const menuPages = [
    { title: "🔥 Special Zinger Deal", desc: "Double Zinger Burger + Large Fries + Cold Drink", price: "Rs. 550", bg: "from-red-600 to-orange-600", badge: "Best Seller 🍔" },
    { title: "🍕 Crispy Chicken Pizza", desc: "Loaded with extra cheese, chicken chunks & jalapeños", price: "Rs. 990", bg: "from-amber-600 to-red-600", badge: "Chef Choice 🌟" },
    { title: "🍟 Crunchy Loaded Fries", desc: "Fries topped with hot melted cheese and special sauce", price: "Rs. 350", bg: "from-orange-600 to-amber-600", badge: "Must Try ✨" },
    { title: "🍔 Classic Zinger Burger", desc: "Crispy chicken fillet with fresh lettuce and mayo", price: "Rs. 350", bg: "from-red-700 to-pink-600", badge: "Hot 🚀" },
    { title: "🍔 Spicy Jalapeno Burger", desc: "Extra spicy chicken burger with jalapeño peppers", price: "Rs. 420", bg: "from-rose-700 to-orange-600", badge: "Spicy 🔥" },
    { title: "🍔 Double Decker Zinger", desc: "Two massive crispy fillets with double cheese slices", price: "Rs. 550", bg: "from-amber-700 to-red-800", badge: "Heavy 👑" },
    { title: "🧀 Melted Cheese Tower", desc: "Burger drenched in liquid cheddar cheese", price: "Rs. 480", bg: "from-yellow-700 to-orange-700", badge: "Cheesy 🧀" },
    { title: "🐟 Crispy Fish Burger", desc: "Golden fried fish fillet with tartar sauce", price: "Rs. 450", bg: "from-blue-700 to-indigo-700", badge: "Seafood 🌊" },
    { title: "🍕 Fajita Pizza (Medium)", desc: "Spicy chicken fajita, capsicum, onions and olives", price: "Rs. 850", bg: "from-red-600 to-amber-700", badge: "Popular ⭐" },
    { title: "🍕 Crown Crust Pizza", desc: "Stuffed crust pizza with special creamy sauce", price: "Rs. 1150", bg: "from-orange-700 to-red-700", badge: "Special 👑" },
    { title: "🍗 Hot Wings (8 Pcs)", desc: "Crispy spicy fried chicken wings with dip", price: "Rs. 400", bg: "from-red-700 to-orange-600", badge: "Snack 🍗" },
    { title: "🍗 Chicken Broast", desc: "Juicy pressure-fried broast piece with bun & fries", price: "Rs. 380", bg: "from-amber-600 to-orange-700", badge: "Crispy 🍗" },
    { title: "🌯 Chicken Shawarma", desc: "Traditional middle eastern roll with garlic mayo", price: "Rs. 250", bg: "from-yellow-600 to-amber-700", badge: "Fast 🌯" },
    { title: "🌯 Zinger Shawarma Roll", desc: "Zinger strips wrapped in soft Arabian bread", price: "Rs. 320", bg: "from-orange-600 to-red-600", badge: "Tasty ✨" },
    { title: "🍝 Creamy Pasta", desc: "Fettuccine pasta in rich white mushroom sauce", price: "Rs. 580", bg: "from-purple-700 to-indigo-700", badge: "Italian 🍝" },
    { title: "🌭 Jumbo Hot Dog", desc: "Grilled sausage with mustard and ketchup in bun", price: "Rs. 300", bg: "from-red-600 to-pink-600", badge: "Quick 🌭" },
    { title: "🥤 Mint Margarita", desc: "Refreshing chilled mint and lemon drink", price: "Rs. 200", bg: "from-emerald-600 to-teal-700", badge: "Cool 🍹" },
    { title: "🥤 Special Pina Colada", desc: "Pineapple and coconut creamy cocktail", price: "Rs. 280", bg: "from-teal-600 to-blue-700", badge: "Fresh 🍍" },
    { title: "🍫 Chocolate Lava Cake", desc: "Warm chocolate cake with molten liquid center", price: "Rs. 350", bg: "from-stone-900 to-amber-950", badge: "Dessert 🍰" },
    { title: "🍨 Ice Cream Sundae", desc: "Three scoops with chocolate syrup and nuts", price: "Rs. 300", bg: "from-pink-600 to-rose-700", badge: "Sweet 🍨" }
  ];

  const [currentPage, setCurrentPage] = useState(0);

  // Auto-flipping menu book pages every 3 seconds
  useEffect(() => {
    const bookTimer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % menuPages.length);
    }, 3000);
    return () => clearInterval(bookTimer);
  }, [menuPages.length]);

  useEffect(() => {
    const fullText = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section className="relative bg-gradient-to-br from-red-50 via-white to-orange-50 py-16 md:py-24 overflow-hidden border-b border-gray-100">
      
      {/* Prominent Slanted Diagonal Background Lines & Glowing Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-orange-400/15 rounded-full blur-2xl"></div>

        {/* Diagonal Stripes / Lines */}
        <div className="absolute -top-10 -right-20 w-[120%] h-96 bg-gradient-to-l from-red-500/10 via-transparent to-transparent transform -rotate-12 pointer-events-none border-t border-red-500/20"></div>
        <div className="absolute top-20 -right-20 w-[120%] h-96 bg-gradient-to-l from-orange-500/10 via-transparent to-transparent transform -rotate-12 pointer-events-none border-t border-orange-500/15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-red-100/80 text-red-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              <span>Fastest Delivery in Nawabshah</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight">
              Hot & Delicious Food 
              <span className="text-red-600 block mt-1 min-h-[1.2em]">
                {currentText}
                <span className="animate-blink font-light text-red-500">|</span>
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
              Satisfy your cravings with B Food Nawabshah. Fresh burgers, crispy pizzas, and traditional meals delivered instantly via WhatsApp.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onExploreMenu}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg shadow-red-200 transition text-base cursor-pointer"
              >
                Order Now 🍔
              </motion.button>
              
              <div className="flex items-center space-x-3 text-gray-500 font-medium text-sm px-4 py-2">
                <span className="text-2xl">🛵</span>
                <span>Super Fast Delivery within 30 Mins</span>
              </div>
            </div>
          </motion.div>

          {/* Right Floating & Sliding Menu Book Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{ 
              opacity: { duration: 0.6 },
              scale: { duration: 0.6 },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" } 
            }}
            className="relative flex justify-center perspective-1000"
          >
            <div className="relative w-full max-w-md h-80 sm:h-96 rounded-3xl shadow-2xl border-4 border-white p-6 flex flex-col justify-between overflow-hidden group bg-gradient-to-tr from-amber-950 via-red-950 to-neutral-900">
              
              {/* Glowing Ambient Light Effect behind the Book */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/30 to-orange-500/30 blur-xl pointer-events-none"></div>

              {/* Book Spine Effect */}
              <div className="absolute left-0 inset-y-0 w-5 bg-gradient-to-r from-black/60 to-black/20 border-r border-white/10 shadow-inner z-10"></div>

              {/* Book Header */}
              <div className="relative z-20 flex items-center justify-between pl-4 border-b border-white/10 pb-3">
                <span className="text-xs font-black uppercase tracking-wider text-white bg-red-600/80 px-3 py-1 rounded-full shadow-md">
                  📖 B Food Interactive Menu
                </span>
                <span className="text-xs font-bold text-amber-300">
                  {currentPage + 1} / {menuPages.length}
                </span>
              </div>

              {/* Flipping Page Content with Rich BG */}
              <div className="relative z-20 flex-1 flex flex-col justify-center items-center text-center px-4 py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, rotateY: 90, scale: 0.95 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateY: -90, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className={`w-full h-full rounded-2xl bg-gradient-to-br ${menuPages[currentPage].bg} text-white p-6 flex flex-col justify-center items-center shadow-xl relative border border-white/20`}
                  >
                    <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-white/10 shadow-sm">
                      {menuPages[currentPage].badge}
                    </div>

                    <h3 className="text-2xl font-black tracking-tight mb-2 drop-shadow-md">
                      {menuPages[currentPage].title}
                    </h3>
                    <p className="text-sm text-gray-100 mb-6 px-2 font-medium drop-shadow-sm">
                      {menuPages[currentPage].desc}
                    </p>

                    <div className="bg-white text-gray-900 font-black px-6 py-2.5 rounded-full shadow-lg text-base tracking-wide transform hover:scale-105 transition">
                      {menuPages[currentPage].price}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Book Footer / Page Counter */}
              <div className="relative z-20 flex justify-between items-center pt-2 border-t border-white/10 text-xs font-bold text-gray-300 pl-3">
                <span>⚡ Fresh & Hot Delivery</span>
                <span className="text-amber-400 font-black">Item {currentPage + 1} of 20</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-red-200 to-transparent"></div>
    </section>
  );
}