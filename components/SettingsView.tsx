"use client";

import { useState } from "react";
import { SlidersHorizontal, Heart, Store, Sliders, Bell, Shield, Info, Plus } from "lucide-react";
import { SAMPLE_DISHES } from "../app/data/dishes";

export default function SettingsView() {
  const [activeSubTab, setActiveSubTab] = useState("products-management");
  const [activeCategory, setActiveCategory] = useState("hot-dishes");

  const subNavItems = [
    { id: "appearance", label: "Appearance", desc: "Dark and Light mode, Font size", icon: Heart },
    { id: "your-restaurant", label: "Your Restaurant", desc: "Dark and Light mode, Font size", icon: Store },
    { id: "products-management", label: "Products Management", desc: "Manage your product, pricing, etc", icon: Sliders },
    { id: "notifications", label: "Notifications", desc: "Customize your notifications", icon: Bell },
    { id: "security-1", label: "Security", desc: "Configure Password, PIN, etc", icon: Shield },
    { id: "about-us", label: "About Us", desc: "Find out more about Posly", icon: Info },
  ];

  const categories = [
    { id: "hot-dishes", label: "Hot Dishes" },
    { id: "cold-dishes", label: "Cold Dishes" },
    { id: "soup", label: "Soup" },
    { id: "grill", label: "Grill" },
    { id: "appetizer", label: "Appetizer" },
    { id: "dessert", label: "Dessert" },
  ];

  const filteredDishes = SAMPLE_DISHES.filter(dish => dish.category === activeCategory);

  return (
    <div className="flex-1 flex h-full text-[#E0E6E9] bg-[#1F1D2B] overflow-hidden">
      
      {/* INTERNAL SETTINGS SUB-SIDEBAR (Exact width from your spec sheets: 275px) */}
      <div className="w-[275px] border-r border-[#393C49]/40 p-6 flex flex-col gap-2 shrink-0 h-full bg-[#1F1D2B]">
        {subNavItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSubTab === item.id;
          return (
            <button
              key={index}
              onClick={() => setActiveSubTab(item.id)}
              className={`w-full flex gap-3 p-4 rounded-xl items-start text-left transition-all duration-200 relative group
                ${isActive ? "bg-[#EA7C69]/10 text-[#EA7C69] font-semibold" : "hover:bg-[#252836]/50 text-[#ABBBC2]"}`}
            >
              {isActive && <div className="absolute right-0 top-4 bottom-4 w-1 bg-[#EA7C69] rounded-l-full" />}
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${isActive ? "text-[#EA7C69]" : "text-[#ABBBC2] group-hover:text-white"}`} />
              <div className="flex flex-col min-w-0">
                <span className={`text-xs ${isActive ? "text-[#EA7C69]" : "text-white"}`}>{item.label}</span>
                <span className="text-[10px] text-[#ABBBC2] mt-0.5 truncate">{item.desc}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* SETTINGS WORKSPACE CANVAS PANEL */}
      <div className="flex-1 bg-[#1F1D2B] p-6 flex flex-col h-full min-w-0 relative">
        
        <div className="flex items-center justify-between mb-6 shrink-0">
          <h1 className="text-xl font-bold tracking-tight text-white">Products Management</h1>
          <button className="bg-transparent border border-[#393C49] rounded-lg px-3 py-2 text-xs font-semibold flex items-center gap-2 text-white hover:bg-[#252836] transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-[#ABBBC2]" /> Manage Categories
          </button>
        </div>

        {/* Tab Selection */}
        <div className="border-b border-[#393C49]/40 flex items-center gap-6 overflow-x-auto scrollbar-none shrink-0 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs font-bold pb-3 relative transition-colors whitespace-nowrap ${
                activeCategory === cat.id ? "text-[#EA7C69]" : "text-[#ABBBC2] hover:text-white"
              }`}
            >
              {cat.label}
              {activeCategory === cat.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EA7C69] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Inner Grid */}
        <div className="flex-1 overflow-y-auto scrollbar-none pr-1 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Add New Dish Element */}
            <div className="border border-dashed border-[#EA7C69]/40 rounded-xl flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:bg-[#EA7C69]/5 hover:border-[#EA7C69] transition-all h-[240px] group">
              <Plus className="w-6 h-6 stroke-[2.5] text-[#EA7C69] mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-[#EA7C69]">Add new dish</span>
            </div>

            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-[#1F1D2B] border border-[#393C49]/40 rounded-xl p-4 flex flex-col items-center text-center h-[240px] relative bg-[#252836]/20"
              >
                <img src={dish.image} alt={dish.name} className="w-24 h-24 rounded-full object-cover mb-3 shadow-md" />
                <div className="flex flex-col gap-1 px-1 flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-white line-clamp-2 leading-tight">{dish.name}</h3>
                  <p className="text-[11px] text-[#ABBBC2] mt-1">${dish.price.toFixed(2)} • {dish.availableItems} Bowls</p>
                </div>
                <button className="w-full bg-[#EA7C69]/15 border border-[#EA7C69]/25 hover:bg-[#EA7C69]/25 text-[#EA7C69] text-xs font-bold py-2.5 rounded-lg transition-colors mt-auto">
                  ✏️ Edit dish
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Absolute Sticky Action strip at bottom edge */}
        <div className="absolute bottom-0 right-0 left-0 h-20 bg-[#1F1D2B] border-t border-[#393C49]/40 flex items-center gap-4 px-6 justify-start">
          <button className="px-6 py-3 border border-[#393C49] hover:bg-[#252836] rounded-lg text-xs font-bold text-[#EA7C69] transition-colors">
            Discard Changes
          </button>
          <button className="px-8 py-3 bg-[#EA7C69] text-white rounded-lg text-xs font-bold shadow-lg shadow-[#EA7C69]/20 hover:bg-[#EA7C69]/90 transition-all">
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}