import React from 'react';

export default function OrderTracker({ order, onDeleteOrder }) {
  if (!order) return null;

  const steps = [
    { key: 'pending', label: 'Order Placed', icon: '📝' },
    { key: 'approved', label: 'Approved', icon: '✅' },
    { key: 'on_the_way', label: 'On the Way', icon: '🛵' },
    { key: 'delivered', label: 'Delivered', icon: '🎉' },
  ];

  const getCurrentStepIndex = (status) => {
    switch (status) {
      case 'pending': return 0;
      case 'approved': return 1;
      case 'on_the_way': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const currentIndex = getCurrentStepIndex(order.status);

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4 relative">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-sm">Order Status Tracker (#{order.id})</h3>
        {onDeleteOrder && (
          <button
            onClick={() => onDeleteOrder(order.id)}
            className="text-xs bg-red-100 hover:bg-red-200 text-red-600 font-bold px-2.5 py-1 rounded-lg transition cursor-pointer flex items-center gap-1"
          >
            🗑️ Delete Order
          </button>
        )}
      </div>

      <div className="flex justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          return (
            <div key={step.key} className="flex flex-col items-center z-10">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                isCompleted ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step.icon}
              </div>
              <span className={`text-[10px] mt-1 font-semibold ${isCompleted ? 'text-green-600' : 'text-gray-400'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}