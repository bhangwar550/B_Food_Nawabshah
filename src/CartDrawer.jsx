import React, { useState } from 'react';
import { motion } from 'framer-motion';

function CartDrawer({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  totalBill,
  totalItemsCount,
  isCheckoutOpen,
  setIsCheckoutOpen,
  onSubmitOrder,
  activeOrders = [],
  onCancelOrder
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [paymentProof, setPaymentProof] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitOrder({
      name,
      phone,
      address,
      paymentMethod,
      paymentProof
    });
  };

  if (!isOpen) return null;

  const activeOrdersItemsCount = activeOrders.reduce(
    (sum, ord) =>
      sum + ord.items.reduce((iSum, i) => iSum + i.quantity, 0),
    0
  );

  const totalEverythingCount = totalItemsCount + activeOrdersItemsCount;

  const grandActiveOrdersTotal = activeOrders.reduce(
    (sum, ord) => sum + ord.total,
    0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="p-4 bg-gray-900 text-white flex justify-between items-center">
            <h2 className="text-base font-black">
              Your Cart & Live Orders ({totalEverythingCount})
            </h2>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white font-bold text-lg cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Active Live Orders Section */}
            {activeOrders && activeOrders.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-red-100/70 p-3 rounded-2xl border border-red-200">
                  <div>
                    <h3 className="text-xs font-black uppercase text-red-700 tracking-wider">
                      📦 Live Order Tracker ({activeOrders.length})
                    </h3>

                    <p className="text-[11px] text-gray-600 font-medium">
                      All active orders combined
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-gray-500 block uppercase font-bold">
                      Grand Total
                    </span>

                    <span className="text-sm font-black text-red-600">
                      Rs. {grandActiveOrdersTotal}
                    </span>
                  </div>
                </div>

                {activeOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2 shadow-sm"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-black text-xs text-red-700">
                        Order #{ord.id}
                      </span>

                      <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-full uppercase">
                        {ord.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="text-xs text-gray-700 space-y-1">
                      <p className="font-bold text-gray-900">
                        Items Ordered:
                      </p>

                      {ord.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between text-gray-600"
                        >
                          <span>
                            • {item.name} (x{item.quantity})
                          </span>

                          <span>
                            Rs. {item.price * item.quantity}
                          </span>
                        </div>
                      ))}

                      <div className="pt-2 border-t border-red-200 flex justify-between font-black text-gray-900">
                        <span>Total Payment (incl. delivery):</span>

                        <span className="text-red-600">
                          Rs. {ord.total}
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-500 pt-1">
                        Payment Method:{' '}
                        {ord.customer?.paymentMethod || 'COD'}
                      </p>

                      {/* Cancel Order Button */}
                      <button
                        onClick={() => {
                          if (window.confirm("Kya aap waqai yeh order cancel karna chahte hain?")) {
                            onCancelOrder(ord.id);
                          }
                        }}
                        className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-xl text-xs cursor-pointer transition-colors"
                      >
                        Cancel Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Cart Items Section */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">
                  🛒 New Cart Items ({totalItemsCount})
                </h3>

                {cart.length > 0 && (
                  <button
                    onClick={onClose}
                    className="text-[11px] text-red-600 font-bold hover:underline cursor-pointer"
                  >
                    + Add More Items
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                  <p className="text-sm font-medium">
                    Your cart is empty 🛒
                  </p>

                  <button
                    onClick={onClose}
                    className="mt-2 text-xs font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    Browse Menu & Add Items 🍔
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-gray-800">
                          {item.name}
                        </h4>

                        <p className="text-xs text-red-600 font-bold">
                          Rs. {item.price}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 bg-white border rounded-md text-xs font-bold cursor-pointer"
                        >
                          -
                        </button>

                        <span className="text-xs font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 bg-white border rounded-md text-xs font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout Form or Summary */}
            {cart.length > 0 && !isCheckoutOpen && (
              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between text-sm font-black text-gray-900">
                  <span>Total Bill (incl. delivery):</span>

                  <span className="text-red-600">
                    Rs. {totalBill}
                  </span>
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-3 rounded-2xl text-xs shadow-lg cursor-pointer flex items-center justify-center space-x-2 group"
                >
                  <span>Proceed to Checkout</span>

                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 animate-pulse">
                    ➔
                  </span>
                </button>
              </div>
            )}

            {cart.length > 0 && isCheckoutOpen && (
              <form
                onSubmit={handleSubmit}
                className="border-t pt-4 space-y-3"
              >
                <h3 className="text-xs font-black uppercase text-gray-700">
                  Customer Details
                </h3>

                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-xl p-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border rounded-xl p-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500"
                />

                <textarea
                  required
                  placeholder="Delivery Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border rounded-xl p-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500 resize-none h-16"
                />

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">
                    Payment Method
                  </label>

                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full border rounded-xl p-2.5 text-xs outline-none bg-white"
                  >
                    <option value="COD">
                      Cash on Delivery (COD)
                    </option>

                    <option value="JazzCash">JazzCash</option>
                    <option value="EasyPaisa">EasyPaisa</option>
                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>
                  </select>
                </div>

                {paymentMethod !== 'COD' && (
                  <input
                    type="text"
                    required
                    placeholder="Enter Transaction ID / Reference No."
                    value={paymentProof}
                    onChange={(e) => setPaymentProof(e.target.value)}
                    className="w-full border rounded-xl p-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500"
                  />
                )}

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-1/2 bg-gray-100 font-bold py-2.5 rounded-xl text-xs cursor-pointer"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="w-1/2 bg-red-600 text-white font-bold py-2.5 rounded-xl text-xs shadow-md cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <span>Confirm Order</span>

                    <span className="animate-pulse">➔</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default CartDrawer;