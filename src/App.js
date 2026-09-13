import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Hero_section from './Hero_section';
import FoodCard from './FoodCard';
import { foodItems } from './Food_Data';
import CartDrawer from './CartDrawer';
import AdminOrderControls from './AdminOrderControls';
import Footer from './Footer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // States for Active Orders & Admin Security
  const [activeOrders, setActiveOrders] = useState([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  // Add to Cart (Allows adding more items even if active orders exist)
  const handleAddToCartAndOpen = (item) => {
    const existing = cart.find((i) => i.id === item.id);
    if (existing) {
      setCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    setIsCheckoutOpen(false); // Ensure checkout is closed when adding new items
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

  const deliveryFee = 120;
  const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalBill = subTotal > 0 ? subTotal + deliveryFee : 0;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = ['All', 'Burgers', 'Pizzas', 'Biryani', 'Fast Food', 'Beverages', 'Mart'];

  const filteredFoods = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Order Submit Handler 
  const handleOrderSubmitted = (customerDetails) => {
    if (cart.length === 0) {
      alert("Your cart is empty! Please add items first.");
      return;
    }

    const currentTotalBill = totalBill; 

    const newOrder = {
      id: Math.floor(1000 + Math.random() * 9000),
      items: [...cart],
      total: currentTotalBill,
      customer: customerDetails,
      status: 'pending', 
      time: new Date().toLocaleTimeString()
    };

    setActiveOrders([newOrder, ...activeOrders]); 
    setCart([]); 
    setIsCheckoutOpen(false); // Reset checkout state so cart items list/browse button appears again
    setIsCartOpen(true);
  };

  // User Cancel Order Handler
  const handleCancelOrder = (orderId) => {
    setActiveOrders(
      activeOrders.map(ord => 
        ord.id === orderId ? { ...ord, status: 'cancelled_by_user' } : ord
      )
    );
  };

  // Admin status update handler
  const handleUpdateStatus = (orderId, newStatus) => {
    setActiveOrders(
      activeOrders.map(ord => ord.id === orderId ? { ...ord, status: newStatus } : ord)
    );
  };

  // Admin Login Check
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setIsAdminLoggedIn(true);
    } else {
      alert('Wrong Admin Password! Try "admin123"');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div>
        <Navbar
          cartCount={totalItemsCount}
          onOpenCart={() => setIsCartOpen(true)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeOrder={activeOrders[0]}
          onOpenTracker={() => setIsCartOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <Hero_section 
          onExploreMenu={() => {
            window.scrollTo({ top: 600, behavior: 'smooth' });
          }} 
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-red-100 pb-6 gap-6">
            <motion.div className="text-center md:text-left">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-2 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>Hot & Fresh Collection</span>
              </div>
              <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Menu & Mart</span>
              </h3>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all duration-300 cursor-pointer shadow-sm ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg shadow-red-500/30 ring-2 ring-red-300'
                        : 'bg-white text-gray-600 border border-gray-200/80 hover:bg-red-50 hover:text-red-600'
                    }`}
                  >
                    {cat === 'Mart' ? '🛒 Mart & Grocery' : cat}
                  </button>
                );
              })}
            </div>
          </div>
          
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

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        totalBill={totalBill}
        totalItemsCount={totalItemsCount}
        isCheckoutOpen={isCheckoutOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
        onSubmitOrder={handleOrderSubmitted}
        activeOrders={activeOrders}
        onCancelOrder={handleCancelOrder}
      />

      {/* Admin Panel Modal */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col p-6 space-y-4 max-h-[85vh]"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-lg font-black text-gray-900">⚙️ Admin Control Panel</h3>
              <button 
                onClick={() => { setIsAdminOpen(false); setIsAdminLoggedIn(false); setAdminPassword(''); }}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {!isAdminLoggedIn ? (
              <form onSubmit={handleAdminLogin} className="space-y-4 py-4">
                <p className="text-xs text-gray-600 font-medium">Please enter admin password to manage orders (Default: <code className="bg-gray-100 px-1 py-0.5 rounded text-red-600 font-bold">admin123</code>)</p>
                <div>
                  <input
                    type="password"
                    required
                    placeholder="Enter Password..."
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full border rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-900 hover:bg-black text-white font-bold py-2.5 rounded-xl text-xs shadow-md cursor-pointer"
                >
                  Login as Admin 🔓
                </button>
              </form>
            ) : (
              <div className="py-2 space-y-3 overflow-y-auto flex-1">
                {activeOrders.length === 0 ? (
                  <div className="text-center py-8 text-gray-400 font-medium text-sm">
                    📭 No active orders placed by users yet.
                  </div>
                ) : (
                  activeOrders.map((ord) => (
                    <div key={ord.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3 mb-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-gray-700">Order ID: #{ord.id}</span>
                        <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-full uppercase">
                          {ord.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="text-xs text-gray-600 space-y-0.5">
                        <p><strong>Customer:</strong> {ord.customer?.name} ({ord.customer?.phone})</p>
                        <p><strong>Address:</strong> {ord.customer?.address}</p>
                        <p><strong>Items:</strong> {ord.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}</p>
                        <p><strong>Payment:</strong> {ord.customer?.paymentMethod} {ord.customer?.paymentMethod !== 'COD' ? `(Ref: ${ord.customer?.paymentProof})` : ''}</p>
                        <p><strong>Total Bill:</strong> Rs. {ord.total}</p>
                      </div>

                      <AdminOrderControls 
                        order={ord} 
                        onUpdateStatus={handleUpdateStatus} 
                      />
                    </div>
                  ))
                )}
                
                <button
                  onClick={() => setIsAdminLoggedIn(false)}
                  className="text-xs text-red-600 font-bold hover:underline block pt-2"
                >
                  Lock Admin Panel 🔒
                </button>
              </div>
            )}

            <button
              onClick={() => { setIsAdminOpen(false); setIsAdminLoggedIn(false); setAdminPassword(''); }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Close Panel
            </button>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;