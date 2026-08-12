import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Hero_section from './Hero_section';
import FoodCard from './FoodCard';
import { foodItems } from './Food_Data';
import CartDrawer from './CartDrawer';
import Footer from './Footer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Add to Cart and Auto-open Cart Drawer
  const handleAddToCartAndOpen = (item) => {
    const existing = cart.find((i) => i.id === item.id);
    if (existing) {
      setCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    // Item add hote hi cart drawer khud open ho jayega
    setIsCartOpen(true);
  };

  // Update Quantity in Cart
  const updateQuantity = (id, delta) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  // Delivery Charges & Bill Calculation
  const deliveryFee = 120;
  const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalBill = subTotal > 0 ? subTotal + deliveryFee : 0;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Categories list
  const categories = ['All', 'Burgers', 'Pizzas', 'Biryani', 'Fast Food', 'Beverages', 'Mart'];

  // Filter food based on search AND selected category
  const filteredFoods = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Order Submit Handler (Called from CheckOut component when order is placed successfully)
  const handleOrderSubmitted = (customer) => {
    // Order successful hone ke baad cart khali kar sakte hain (optional)
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div>
        {/* Navbar Component */}
        <Navbar
          cartCount={totalItemsCount}
          onOpenCart={() => setIsCartOpen(true)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Hero Section Component */}
        <Hero_section 
          onExploreMenu={() => {
            window.scrollTo({ top: 600, behavior: 'smooth' });
          }} 
        />

        {/* Main Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {/* Food & Mart Menu Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-red-100 pb-6 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-2 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>Hot & Fresh Collection</span>
              </div>
              <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Menu & Mart</span>
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Freshly made meals & daily grocery items delivered to your doorstep in Nawabshah
              </p>
            </motion.div>

            {/* Category Filter Buttons with Glowing Hover Animation */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center md:justify-end gap-2"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all duration-300 cursor-pointer shadow-sm ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg shadow-red-500/30 ring-2 ring-red-300'
                        : 'bg-white text-gray-600 border border-gray-200/80 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
                    }`}
                  >
                    {cat === 'Mart' ? '🛒 Mart & Grocery' : cat}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* Dynamic Items Counter Badge with Pulse Effect */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between items-center mb-8 bg-white/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-gray-100 shadow-xs"
          >
            <span className="text-xs sm:text-sm font-bold text-gray-700 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
              Showing <span className="text-red-600 font-black">{filteredFoods.length}</span> items in <span className="underline decoration-red-500 decoration-2 font-black">{selectedCategory}</span>
            </span>
            <span className="text-xs text-gray-400 font-medium hidden sm:inline">⚡ Fast Delivery in 30 Mins</span>
          </motion.div>
          
          {/* Food Cards Grid */}
          {filteredFoods.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-xs">
              <span className="text-4xl mb-2 block">🍽️</span>
              <p className="text-gray-500 font-medium text-base">No food items found matching your filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredFoods.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCartAndOpen}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Cart Drawer Component */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        subTotal={subTotal}
        deliveryFee={deliveryFee}
        totalBill={totalBill}
        totalItemsCount={totalItemsCount}
        isCheckoutOpen={isCheckoutOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
        cartItems={cart}
        onSubmitOrder={handleOrderSubmitted}
      />

      {/* Footer Component */}
      <Footer />
    </div>
  );
}

export default App;