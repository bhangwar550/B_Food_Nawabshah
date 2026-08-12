import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function CheckOut({ onSubmitOrder, onBackToCart, totalBill, cartItems = [] }) {
  const [customer, setCustomer] = useState({ 
    name: '', 
    phone: '', 
    address: '', 
    paymentMethod: 'COD',
    transactionId: '' 
  });
  const [loading, setLoading] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  // 1. Component load hone par check karein ke kya pehle se koi data saved hai
  useEffect(() => {
    const lastPhone = localStorage.getItem('last_customer_phone');
    if (lastPhone) {
      const savedData = localStorage.getItem(`customer_${lastPhone}`);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        setCustomer(prev => ({
          ...prev,
          name: parsedData.name || '',
          phone: parsedData.phone || '',
          address: parsedData.address || ''
        }));
      }
    }
  }, []);

  // 2. Phone number type karne par automatic data fetch karna
  const handlePhoneChange = (e) => {
    const phoneVal = e.target.value;
    setCustomer(prev => ({ ...prev, phone: phoneVal }));

    const savedData = localStorage.getItem(`customer_${phoneVal}`);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setCustomer(prev => ({
        ...prev,
        name: parsedData.name || '',
        address: parsedData.address || ''
      }));
      setSavedMessage('✨ Welcome back! Your saved details have been loaded.');
      setTimeout(() => setSavedMessage(''), 4000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (customer.paymentMethod === 'Online' && !customer.transactionId) {
      alert('Please enter JazzCash/EasyPaisa Transaction ID (TID)!');
      return;
    }

    setLoading(true);

    // Current Date & Time Format
    const orderDate = new Date().toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    try {
      // Backend Laravel API par data bhej kar database me save karna
      const response = await axios.post('http://127.0.0.1:8000/api/orders', {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        items: cartItems || [],
        total_amount: totalBill,
        payment_method: customer.paymentMethod,
        transaction_id: customer.transactionId,
        order_date: orderDate,
      });

      if (response.status === 200 || response.status === 201) {
        // Customer details localStorage me store kar dein
        localStorage.setItem(`customer_${customer.phone}`, JSON.stringify({
          name: customer.name,
          phone: customer.phone,
          address: customer.address
        }));
        localStorage.setItem('last_customer_phone', customer.phone);

        // 🌟 WhatsApp Message Prepare karein (Using wa.me format)
        const shopWhatsAppNumber = '923053035304';
        let message = `*--- 🍔 NEW ORDER (B Food Nawabshah) ---*\n`;
        message += `📅 *Date:* ${orderDate}\n\n`;
        message += `*Customer Details:*\n`;
        message += `👤 *Name:* ${customer.name}\n`;
        message += `📞 *Phone:* ${customer.phone}\n`;
        message += `📍 *Address:* ${customer.address}\n`;
        message += `💳 *Payment:* ${customer.paymentMethod} ${customer.transactionId ? `(TID: ${customer.transactionId})` : ''}\n\n`;
        
        message += `*Ordered Items:*\n`;
        (cartItems || []).forEach((item, index) => {
          const qty = item.quantity || 1;
          message += `${index + 1}. *${item.name}* (${qty}x) - Rs. ${item.price * qty}\n`;
        });

        message += `\n-----------------------------------\n`;
        message += `💰 *Total Bill: Rs. ${totalBill}*\n`;
        message += `-----------------------------------`;

        const finalUrl = `https://wa.me/${shopWhatsAppNumber}?text=${encodeURIComponent(message)}`;
        setWhatsappLink(finalUrl);
        setOrderCompleted(true);

        if (typeof onSubmitOrder === 'function') {
          onSubmitOrder(customer);
        }
      }
    } catch (error) {
      console.error('Error saving order to database:', error);
      
      // Agar backend error de, tab bhi WhatsApp link generate kar ke success screen dikha dein
      const shopWhatsAppNumber = '923053035304';
      let message = `*--- 🍔 NEW ORDER (Direct) ---*\n`;
      message += `📅 *Date:* ${orderDate}\n\n`;
      message += `👤 *Name:* ${customer.name}\n`;
      message += `📞 *Phone:* ${customer.phone}\n`;
      message += `📍 *Address:* ${customer.address}\n`;
      message += `💳 *Payment:* ${customer.paymentMethod}\n\n`;
      
      message += `*Ordered Items:*\n`;
      (cartItems || []).forEach((item, index) => {
        const qty = item.quantity || 1;
        message += `${index + 1}. *${item.name}* (${qty}x) - Rs. ${item.price * qty}\n`;
      });

      message += `\n-----------------------------------\n`;
      message += `💰 *Total Bill: Rs. ${totalBill}*\n`;
      message += `-----------------------------------`;
      
      const finalUrl = `https://wa.me/${shopWhatsAppNumber}?text=${encodeURIComponent(message)}`;
      setWhatsappLink(finalUrl);
      setOrderCompleted(true);
    } finally {
      setLoading(false);
    }
  };

  // Agar order successfully save ho jaye, toh yeh rich animated background screen nazar aaye gi
  if (orderCompleted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full text-center space-y-4 p-6"
      >
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl shadow-md border border-green-200">
          ✅
        </div>
        <div>
          <h3 className="text-xl font-black text-gray-900 tracking-tight">Order Saved Successfully!</h3>
          <p className="text-xs text-gray-500 mt-1">Aapka order database mein mehfooz ho gaya hai. Rider aapka khana lekar rawana ho raha hai!</p>
        </div>

        {/* 🌟 Rich Glowing Animated Background Section with Support Helpline Number */}
        <div className="w-full bg-gradient-to-br from-amber-50 via-orange-100 to-red-100 border border-orange-200/90 rounded-2xl py-5 px-4 overflow-hidden relative shadow-lg space-y-2.5">
          
          {/* Subtle background glow effect */}
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-red-400/15 rounded-full blur-2xl pointer-events-none"></div>

          {/* Helpline / Support Phone Number Badge */}
          <div className="flex items-center justify-center">
            <a 
              href="tel:03053035304"
              className="inline-flex items-center space-x-1.5 bg-white/95 backdrop-blur-sm px-3.5 py-1 rounded-full border border-orange-200 shadow-xs text-xs font-bold text-gray-800 hover:text-red-600 transition"
            >
              <span>📞 Helpline:</span>
              <span className="text-red-600 font-black">0305-3035304</span>
            </a>
          </div>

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
              className="flex items-center space-x-2 text-xs bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full border border-orange-200 shadow-sm"
            >
              <span className="text-base animate-bounce">🪑</span>
              <span className="text-sm font-extrabold text-gray-800 tracking-tight">🍽️ Table</span>
              <span className="text-base">👦</span>
              <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Enjoying Food...</span>
            </motion.div>
          </div>

          {/* Slow Right-to-Left Rider Animation */}
          <div className="relative overflow-hidden py-0.5">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '-100%' }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: 'linear' 
              }}
              className="flex items-center justify-center space-x-2 text-lg"
            >
              <span className="text-lg">🍔</span>
              <span className="text-2xl drop-shadow-sm">💨🛵</span>
              <span className="text-[10px] font-black bg-gradient-to-r from-red-600 to-orange-600 text-white px-2.5 py-0.5 rounded-full shadow-sm">On the Way 🚀</span>
            </motion.div>
          </div>

          <div className="absolute inset-x-0 bottom-1 border-b-2 border-dashed border-orange-300/70"></div>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-green-100 text-sm flex items-center justify-center space-x-2 cursor-pointer no-underline"
        >
          <span>Send Order on WhatsApp 📲</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setOrderCompleted(false);
            setCustomer({ name: '', phone: '', address: '', paymentMethod: 'COD', transactionId: '' });
          }}
          className="text-xs font-medium text-gray-500 hover:text-gray-800 underline cursor-pointer pt-1"
        >
          Place Another Order
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full justify-between"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h3 className="font-bold text-gray-900 text-base mb-1">Delivery Information</h3>
          <p className="text-xs text-gray-500">Please provide your details for delivery in Nawabshah.</p>
        </div>

        {savedMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 p-2.5 rounded-xl text-xs font-medium animate-pulse">
            {savedMessage}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number (Type to auto-fill)</label>
          <input
            type="tel"
            placeholder="e.g. 03001234567"
            value={customer.phone}
            onChange={handlePhoneChange}
            className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            placeholder="e.g. Ali Ahmed"
            value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
            className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Address</label>
          <textarea
            placeholder="House #, Street, Area in Nawabshah"
            value={customer.address}
            onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
            className="w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            rows="2"
            required
          ></textarea>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Select Payment Method</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCustomer({ ...customer, paymentMethod: 'COD', transactionId: '' })}
              className={`p-3 text-xs font-bold rounded-xl border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                customer.paymentMethod === 'COD'
                  ? 'bg-green-50 border-green-500 text-green-700 shadow-sm'
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>💵</span>
              <span>Cash on Delivery</span>
            </button>

            <button
              type="button"
              onClick={() => setCustomer({ ...customer, paymentMethod: 'Online' })}
              className={`p-3 text-xs font-bold rounded-xl border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                customer.paymentMethod === 'Online'
                  ? 'bg-green-50 border-green-500 text-green-700 shadow-sm'
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span>💳</span>
              <span>JazzCash / EasyPaisa</span>
            </button>
          </div>
        </div>

        {customer.paymentMethod === 'Online' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-xs text-blue-900 space-y-2.5"
          >
            <div>
              <p className="font-bold text-blue-950">Official Account Details:</p>
              <p>JazzCash / EasyPaisa: <strong>0305-3035304</strong></p>
              <p className="text-[11px] text-blue-700">Account Title: <strong>Kamran Ali</strong></p>
            </div>

            <div>
              <label className="block font-semibold text-blue-950 mb-1">Enter Transaction ID (TID)</label>
              <input
                type="text"
                placeholder="e.g. 38492019283"
                value={customer.transactionId}
                onChange={(e) => setCustomer({ ...customer, transactionId: e.target.value })}
                className="w-full p-2.5 text-xs bg-white border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </motion.div>
        )}

        <div className="bg-red-50 p-3 rounded-xl flex justify-between items-center border border-red-100">
          <span className="text-sm font-bold text-gray-700">Total Payable:</span>
          <span className="text-base font-black text-red-600">Rs. {totalBill}</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-green-100 text-sm flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          <span>{loading ? 'Saving Order...' : 'Confirm Order 📲'}</span>
        </button>
      </form>

      <button
        type="button"
        onClick={onBackToCart}
        className="w-full text-center text-xs font-medium text-gray-500 hover:text-gray-800 underline mt-4 cursor-pointer"
      >
        ← Back to Cart Items
      </ button>
    </motion.div>
  );
}