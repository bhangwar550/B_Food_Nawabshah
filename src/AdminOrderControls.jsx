import React from 'react';

export default function AdminOrderControls({ order, onUpdateStatus }) {
  return (
    <div className="space-y-3 pt-2 border-t border-gray-200">
      {/* 🛒 Ordered Items List */}
      <div className="bg-white p-2.5 rounded-lg border border-gray-100 shadow-inner space-y-1">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Ordered Items:</p>
        {order.items && order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center text-xs text-gray-700">
            <span className="font-semibold">• {item.name}</span>
            <span className="font-bold text-gray-500">Qty: {item.quantity} (Rs. {item.price * item.quantity})</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        <button 
          onClick={() => onUpdateStatus(order.id, 'approved')}
          className="px-3 py-1 bg-blue-500 text-white text-xs rounded-lg font-bold hover:bg-blue-600 shadow-xs cursor-pointer"
        >
          ✅ Approve
        </button>
        <button 
          onClick={() => onUpdateStatus(order.id, 'on_the_way')}
          className="px-3 py-1 bg-orange-500 text-white text-xs rounded-lg font-bold hover:bg-orange-600 shadow-xs cursor-pointer"
        >
          🛵 On the Way
        </button>
        <button 
          onClick={() => onUpdateStatus(order.id, 'delivered')}
          className="px-3 py-1 bg-green-500 text-white text-xs rounded-lg font-bold hover:bg-green-600 shadow-xs cursor-pointer"
        >
          🎉 Delivered
        </button>
      </div>
    </div>
  );
}