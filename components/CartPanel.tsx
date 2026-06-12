"use client";

import { Trash2 } from "lucide-react";
import { useCartStore } from "../store/useCartStore";

export default function CartPanel() {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    updateNote, 
    orderType, 
    setOrderType,
    setPaymentModalOpen
  } = useCartStore();

  const subTotal = cartItems.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const discount = 0.00;

  return (
    <div className="h-full flex flex-col justify-between text-text-light">
      <div className="flex flex-col flex-1 min-h-0">
        <h2 className="text-lg font-bold tracking-wide">Orders #34562</h2>
        
        {/* Toggle Pills */}
        <div className="flex gap-2 mt-4">
          {(["dine-in", "to-go", "delivery"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setOrderType(type)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg capitalize border transition-all ${
                orderType === type
                  ? "bg-brand-orange border-brand-orange text-white"
                  : "bg-transparent border-border-line text-brand-orange hover:bg-bg-base"
              }`}
            >
              {type.replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Table Column Titles */}
        <div className="grid grid-cols-5 text-xs font-semibold text-text-light border-b border-border-line/30 pb-3 mt-6">
          <span className="col-span-3">Item</span>
          <span className="text-center">Qty</span>
          <span className="text-right">Price</span>
        </div>

        {/* Scrolling Items List */}
        <div className="flex-1 overflow-y-auto scrollbar-none mt-4 flex flex-col gap-4 pr-1">
          {cartItems.map((item) => (
            <div key={item.dish.id} className="flex flex-col gap-2.5">
              <div className="grid grid-cols-5 items-center">
                <div className="col-span-3 flex items-center gap-2">
                  <img src={item.dish.image} alt={item.dish.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-medium truncate pr-2">{item.dish.name}</span>
                    <span className="text-[10px] text-text-muted">${item.dish.price.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.dish.id, parseInt(e.target.value) || 1)}
                    className="w-11 bg-bg-base border border-border-line rounded-lg py-1.5 text-center text-xs focus:outline-none focus:border-brand-orange font-medium"
                    min="1"
                  />
                </div>
                
                <span className="text-right text-xs font-semibold">
                  ${(item.dish.price * item.quantity).toFixed(2)}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 items-center">
                <input
                  type="text"
                  placeholder="Order Note..."
                  value={item.orderNote}
                  onChange={(e) => updateNote(item.dish.id, e.target.value)}
                  className="col-span-4 bg-bg-base border border-border-line rounded-lg px-3 py-2 text-xs placeholder:text-text-muted focus:outline-none focus:border-brand-orange"
                />
                <button
                  onClick={() => removeFromCart(item.dish.id)}
                  className="flex justify-center items-center p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors h-full"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {cartItems.length === 0 && (
            <div className="text-center py-12 text-xs text-text-muted mt-8">
              Cart is currently empty.<br />Click items on the left to add them!
            </div>
          )}
        </div>
      </div>

      {/* Bottom Subtotal Block */}
      <div className="border-t border-border-line/30 pt-4 mt-auto flex flex-col gap-3 bg-bg-surface">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted">Discount</span>
          <span className="font-semibold">${discount.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted">Sub total</span>
          <span className="font-semibold">${subTotal.toFixed(2)}</span>
        </div>
        
        <button 
          onClick={() => cartItems.length > 0 && setPaymentModalOpen(true)}
          disabled={cartItems.length === 0}
          className="w-full bg-brand-orange hover:bg-brand-orange/90 disabled:opacity-5 disabled:hover:bg-brand-orange text-white font-semibold py-3 rounded-lg text-xs mt-2 transition-all shadow-lg shadow-brand-orange/20 active:scale-[0.99]"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}