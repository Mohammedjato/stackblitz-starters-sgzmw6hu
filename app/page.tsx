"use client";

import { useState } from "react";
import { Search, ChevronDown, Home, Percent, BarChart2, Mail, Bell, Settings, X } from "lucide-react";
import { SAMPLE_DISHES } from "./data/dishes";
import FoodCard from "../components/FoodCard";
import CartPanel from "../components/CartPanel";
import PaymentModal from "../components/PaymentModal";
import DashboardView from "../components/DashboardView";
import SettingsView from "../components/SettingsView";
import MessagesView from "../components/MessagesView";
import { useCartStore } from "../store/useCartStore";

type ViewMode = "home" | "dashboard" | "settings" | "messages";

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>("home");
  const [activeTab, setActiveTab] = useState("hot-dishes");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const isPaymentModalOpen = useCartStore((state) => state.isPaymentModalOpen);

  const tabs = [
    { id: "hot-dishes", label: "Hot Dishes" },
    { id: "cold-dishes", label: "Cold Dishes" },
    { id: "soup", label: "Soup" },
    { id: "grill", label: "Grill" },
    { id: "appetizer", label: "Appetizer" },
    { id: "dessert", label: "Dessert" },
  ];

  const filteredDishes = SAMPLE_DISHES.filter((dish) => {
    const matchesCategory = dish.category === activeTab;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogoutConfirm = () => {
    setIsLogoutOpen(false);
    // Add temporary window notification for session exit confirmation
    alert("Logged out successfully! Resetting workspace environment session...");
  };

  return (
    <main className="min-h-screen w-full bg-[#1F1D2B] flex overflow-hidden relative">
      
      {isPaymentModalOpen && <PaymentModal />}

      {/* GLOBAL SESSION LOGOUT CONFIRMATION MODAL OVERLAY */}
      {isLogoutOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-[#252836] border border-[#393C49] rounded-2xl w-full max-w-sm p-6 shadow-2xl relative animate-in scale-in duration-150">
            <button 
              onClick={() => setIsLogoutOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-lg text-[#ABBBC2] hover:bg-[#1F1D2B] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="flex flex-col items-center text-center mt-2">
              <div className="w-12 h-12 rounded-xl bg-[#EA7C69]/10 text-[#EA7C69] flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 11 12 16 7" />
                  <line x1="21" y1="12" x2="11" y2="12" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Log Out of Workspace?</h3>
              <p className="text-xs text-[#ABBBC2] mt-2 max-w-[250px] leading-relaxed">
                Are you sure you want to end your terminal system session? Any active order values will be cleared.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button 
                onClick={() => setIsLogoutOpen(false)}
                className="w-full py-3 border border-[#393C49] hover:bg-[#1F1D2B] text-white rounded-xl text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogoutConfirm}
                className="w-full py-3 bg-[#EA7C69] hover:bg-[#EA7C69]/90 text-white rounded-xl text-xs font-bold shadow-lg shadow-[#EA7C69]/20 transition-all active:scale-95"
              >
                Confirm Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. UNIFIED DESIGN SYSTEM NAVIGATION SIDEBAR (Exact Width: 104px) */}
      <div className="w-[104px] bg-[#1F1D2B] flex flex-col items-center py-6 justify-between border-r border-[#393C49] shrink-0 h-full select-none">
        <div className="flex flex-col items-center gap-2 w-full">
          {/* Brand Vector Top Icon Header Frame */}
          <div className="p-3 bg-[#EA7C69]/10 rounded-xl text-[#EA7C69] mb-4 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-9 h-9 bg-[#252836] rounded-xl flex items-center justify-center font-bold text-lg text-[#EA7C69] shadow-md">
              <span className="text-[#EA7C69]">⚡</span>
            </div>
          </div>
          
          {/* Menu Home View Controller Trigger */}
          <div className="w-full flex justify-center relative py-2.5">
            {viewMode === "home" && <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#EA7C69] rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("home")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "home" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Home className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Analytics Dashboard View Controller Trigger */}
          <div className="w-full flex justify-center relative py-2">
            {viewMode === "dashboard" && <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#EA7C69] rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("dashboard")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "dashboard" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <BarChart2 className="w-5 h-5 stroke-[2]" />
            </button>
          </div>

          {/* Customer Messages Channel View Controller Trigger */}
          <div className="w-full flex justify-center relative py-2">
            {viewMode === "messages" && <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#EA7C69] rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("messages")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "messages" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Mail className="w-5 h-5 stroke-[2]" />
            </button>
          </div>

          {/* Inactive Structural Static Side Links */}
          {[
            { icon: Percent, label: "Discounts" },
            { icon: Bell, label: "Notifications" }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div key={idx} className="w-full flex justify-center py-2 group">
                <button className="p-3 text-[#EA7C69] bg-transparent rounded-xl group-hover:bg-[#252836] group-hover:text-white transition-all duration-200 active:scale-95">
                  <IconComponent className="w-5 h-5 stroke-[2] opacity-80 group-hover:opacity-100" />
                </button>
              </div>
            );
          })}

          {/* Settings Suite Workspace View Controller Trigger */}
          <div className="w-full flex justify-center relative py-2">
            {viewMode === "settings" && <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#EA7C69] rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("settings")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "settings" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Settings className="w-5 h-5 stroke-[2]" />
            </button>
          </div>
        </div>

        {/* Global Exit Target Operational Action Button (Exact Vector Blueprint Replicated) */}
        <div className="w-full flex justify-center pb-2">
          <button 
            onClick={() => setIsLogoutOpen(true)}
            className="p-3 text-[#EA7C69] bg-transparent hover:bg-red-500/10 rounded-xl transition-all duration-200 active:scale-95 group flex items-center justify-center"
            title="Log Out"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 11 12 16 7" />
              <line x1="21" y1="12" x2="11" y2="12" />
            </svg>
          </button>
        </div>
      </div>

      {/* 2. DYNAMIC WORKSPACE PORT VIEWPORTS LAYER */}
      <div className="flex-1 h-full overflow-hidden flex">
        {viewMode === "home" ? (
          <>
            {/* MAIN CENTRAL FOOD CARD DISPLAY PORTAL */}
            <div className="flex-1 px-8 py-6 flex flex-col gap-6 bg-[#1F1D2B] h-full overflow-y-auto scrollbar-none">
              <div className="flex items-center justify-between mt-2 shrink-0">
                <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">Jaegar Resto</h1>
                  <p className="text-xs text-[#ABBBC2] mt-1">Tuesday, 2 Feb 2021</p>
                </div>
                <div className="relative w-72">
                  <Search className="w-4 h-4 text-[#ABBBC2] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for food, coffee, etc..."
                    className="w-full bg-[#252836] border border-[#393C49] rounded-lg py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-[#ABBBC2] focus:outline-none focus:border-[#EA7C69] transition-colors"
                  />
                </div>
              </div>

              {/* Sub-Category Filtering Navigation Slider Bar Strip */}
              <div className="border-b border-[#393C49]/40 flex items-center gap-8 overflow-x-auto scrollbar-none shrink-0">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearchQuery("");
                    }}
                    className={`text-xs font-semibold pb-3 relative transition-colors whitespace-nowrap ${
                      activeTab === tab.id ? "text-[#EA7C69]" : "text-[#ABBBC2] hover:text-white"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EA7C69] rounded-full" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between shrink-0">
                <h2 className="text-base font-bold text-white">Choose Dishes</h2>
                <button className="bg-[#252836] border border-[#393C49] rounded-lg px-3 py-2 text-xs font-medium flex items-center gap-2 text-white hover:bg-[#1F1D2B] transition-colors">
                  Dine In <ChevronDown className="w-4 h-4 text-[#ABBBC2]" />
                </button>
              </div>

              {/* SCROLLABLE FOOD MERCHANDISE DISPLAY GRID BLOCK */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16 pt-8 pb-24 overflow-y-auto scrollbar-none">
                {filteredDishes.map((dish) => (
                  <FoodCard key={dish.id} dish={dish} />
                ))}
                {filteredDishes.length === 0 && (
                  <div className="col-span-full text-center text-xs text-[#ABBBC2] py-16">No dishes match your parameters.</div>
                )}
              </div>
            </div>

            {/* RIGHT CHECKOUT SIDEBAR ORDER SUMMARY PANEL */}
            <div className="w-[409px] bg-[#1F1D2B] border-l border-[#393C49] p-6 flex flex-col h-full shrink-0">
              <CartPanel />
            </div>
          </>
        ) : viewMode === "dashboard" ? (
          <DashboardView />
        ) : viewMode === "messages" ? (
          <MessagesView />
        ) : (
          <SettingsView />
        )}
      </div>

    </main>
  );
}