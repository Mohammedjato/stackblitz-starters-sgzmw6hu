"use client";

import { useState } from "react";
import { CreditCard, Wallet, Landmark, Plus, ChevronDown, CheckCircle, Printer } from "lucide-react";
import { useCartStore } from "../store/useCartStore";

type PaymentMethod = "card" | "paypal" | "cash";

export default function PaymentModal() {
  const { cartItems, setPaymentModalOpen, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card"); // FEATURE 1: Payment Method State
  const [isSuccess, setIsSuccess] = useState(false); // FEATURE 3: Success View Flag State

  const subTotal = cartItems.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);

  // FEATURE 3: Render complete receipt block state if true
  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-[#1F1D2B] w-full max-w-[420px] rounded-3xl p-8 border border-border-line/10 shadow-2xl flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-400 mb-4">
            <CheckCircle className="w-10 h-10 stroke-[2]" />
          </div>
          <h2 className="text-xl font-bold text-text-light">Payment Successful!</h2>
          <p className="text-xs text-text-muted mt-1 mb-6">Order #34562 has been sent to the kitchen.</p>

          {/* Mini Printable Receipt Block representation */}
          <div className="w-full bg-[#252836] border border-border-line/10 rounded-2xl p-4 flex flex-col gap-3 mb-6 text-left">
            <span className="text-[10px] font-bold tracking-wider uppercase text-text-muted border-b border-border-line/10 pb-2">Receipt Summary</span>
            <div className="max-h-[160px] overflow-y-auto pr-1 flex flex-col gap-2.5 scrollbar-none">
              {cartItems.map(item => (
                <div key={item.dish.id} className="flex justify-between text-xs font-medium text-text-light">
                  <span className="truncate max-w-[200px]">{item.dish.name} <span className="text-text-muted font-bold text-[10px]">x{item.quantity}</span></span>
                  <span>${(item.dish.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-dashed border-border-line/20 pt-2 mt-1 flex justify-between text-xs font-bold text-brand-orange">
              <span>Total Paid</span>
              <span>${subTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <button 
              onClick={() => alert("Simulating native printer output driver...")}
              className="flex-1 py-3 border border-brand-orange text-brand-orange rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-brand-orange/10 transition-all"
            >
              <Printer className="w-4 h-4" /> Print
            </button>
            <button 
              onClick={() => clearCart()} // Wipes order cache clear and closes down modal structure
              className="flex-1 py-3 bg-brand-orange text-white rounded-lg text-xs font-bold shadow-lg shadow-brand-orange/20 hover:bg-brand-orange/90 transition-all"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#1F1D2B] w-full max-w-[850px] h-[650px] rounded-3xl flex overflow-hidden border border-border-line/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* LEFT COLUMN: Confirmation */}
        <div className="w-[350px] border-r border-border-line/10 p-8 flex flex-col justify-between h-full">
          <div className="flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-text-light">Confirmation</h2>
              <button onClick={() => setPaymentModalOpen(false)} className="text-text-muted hover:text-white transition-colors">
                <Plus className="rotate-45 w-6 h-6" />
              </button>
            </div>
            <p className="text-xs text-text-muted mb-6 font-medium tracking-wide">Orders #34562</p>

            <div className="flex-1 overflow-y-auto max-h-[380px] scrollbar-none pr-2 flex flex-col gap-6">
              {cartItems.map((item) => (
                <div key={item.dish.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={item.dish.image} alt={item.dish.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-text-light truncate w-32">{item.dish.name}</span>
                      <span className="text-[10px] text-text-muted mt-0.5">${item.dish.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="px-2 py-0.5 bg-[#252836] border border-border-line/10 rounded-md text-xs font-bold text-text-light">{item.quantity}</span>
                    <span className="text-xs font-bold text-text-light">${(item.dish.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border-line/10 pt-6 bg-[#1F1D2B]">
             <div className="flex justify-between items-center mb-4 text-text-muted text-xs">
                <span>Discount</span>
                <span className="text-text-light font-bold">$0.00</span>
             </div>
             <div className="flex justify-between items-center text-text-muted text-xs">
                <span>Sub total</span>
                <span className="text-brand-orange font-bold text-xl">${subTotal.toFixed(2)}</span>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Payment Inputs & Method Selector */}
        <div className="flex-1 p-8 bg-[#1F1D2B] flex flex-col justify-between h-full">
          <div>
            <h2 className="text-2xl font-bold text-text-light">Payment</h2>
            <p className="text-xs text-text-muted mt-1 mb-6 font-medium">3 Payment methods available</p>

            {/* FEATURE 1: Selection Toggles with active conditional classes */}
            <div className="flex gap-3 mb-6">
              <button 
                onClick={() => setPaymentMethod("card")}
                className={`flex-1 p-4 rounded-xl flex flex-col items-center gap-1 border active:scale-95 transition-all ${paymentMethod === "card" ? "bg-[#252836] border-brand-orange text-white" : "bg-transparent border-border-line/20 text-text-muted"}`}
              >
                <CreditCard className={`w-6 h-6 mb-1 ${paymentMethod === "card" ? "text-brand-orange" : ""}`} />
                <span className="text-[11px] font-bold">Credit Card</span>
              </button>
              
              <button 
                onClick={() => setPaymentMethod("paypal")}
                className={`flex-1 p-4 rounded-xl flex flex-col items-center gap-1 border active:scale-95 transition-all ${paymentMethod === "paypal" ? "bg-[#252836] border-brand-orange text-white" : "bg-transparent border-border-line/20 text-text-muted"}`}
              >
                <Wallet className={`w-6 h-6 mb-1 ${paymentMethod === "paypal" ? "text-brand-orange" : ""}`} />
                <span className="text-[11px] font-bold">Paypal</span>
              </button>
              
              <button 
                onClick={() => setPaymentMethod("cash")}
                className={`flex-1 p-4 rounded-xl flex flex-col items-center gap-1 border active:scale-95 transition-all ${paymentMethod === "cash" ? "bg-[#252836] border-brand-orange text-white" : "bg-transparent border-border-line/20 text-text-muted"}`}
              >
                <Landmark className={`w-6 h-6 mb-1 ${paymentMethod === "cash" ? "text-brand-orange" : ""}`} />
                <span className="text-[11px] font-bold">Cash On Delivery</span>
              </button>
            </div>

            {/* FEATURE 1: Conditional Inputs Render Matrix depending on selected paymentMethod state values */}
            <div className="flex flex-col gap-4">
              {paymentMethod === "card" && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-light">Cardholder Name</label>
                    <input type="text" placeholder="Levi Ackerman" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-light">Card Number</label>
                    <input type="text" placeholder="2564 1421 0897 1244" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-text-light">Expiration Date</label>
                      <input type="text" placeholder="02/2026" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-text-light">CVV</label>
                      <input type="password" placeholder="***" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "paypal" && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200 py-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-light">Paypal Email Address</label>
                    <input type="email" placeholder="levi.ackerman@surveycorps.com" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                  </div>
                  <p className="text-xs text-text-muted">You will be redirected safely to sign in to your Paypal vault profile to authorize this instance link once you confirm processing.</p>
                </div>
              )}

              {paymentMethod === "cash" && (
                <div className="flex flex-col gap-4 animate-in fade-in duration-200 py-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-text-light">Cash Amount Tendered</label>
                    <input type="text" placeholder={`$${subTotal.toFixed(2)}`} className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                  </div>
                  <p className="text-xs text-text-muted">Ensure restaurant floor captains match correct cash values directly upon layout delivery actions to tables.</p>
                </div>
              )}

              <div className="h-[1px] bg-border-line/10 my-1" />

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-light">Order Type</label>
                  <div className="relative">
                    <select className="w-full bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none appearance-none pr-8 cursor-pointer">
                      <option>Dine In</option>
                      <option>To Go</option>
                      <option>Delivery</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-text-light">Table No.</label>
                  <input type="text" placeholder="140" className="bg-[#252836] border border-border-line/20 rounded-lg p-3 text-xs text-text-light outline-none focus:border-brand-orange transition-colors" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex gap-4 mt-4">
            <button 
              onClick={() => setPaymentModalOpen(false)} 
              className="flex-1 py-3.5 border border-brand-orange text-brand-orange rounded-lg text-xs font-bold hover:bg-brand-orange/10 transition-all active:scale-[0.98]"
            >
              Cancel
            </button>
            <button 
              onClick={() => setIsSuccess(true)} // FEATURE 3: Triggers Success View Screen State Change
              className="flex-1 py-3.5 bg-brand-orange text-white rounded-lg text-xs font-bold shadow-lg shadow-brand-orange/20 hover:bg-brand-orange/90 transition-all active:scale-[0.98]"
            >
              Confirm Payment
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}