"use client";

import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen w-full bg-[#1F1D2B] flex flex-col items-center justify-center gap-4 text-text-light">
      <div className="relative flex items-center justify-center">
        {/* Animated outer glowing ring */}
        <div className="absolute w-16 h-16 rounded-full border-4 border-brand-orange/10 border-t-brand-orange animate-spin duration-700" />
        
        {/* Central Brand Emblem Icon background */}
        <div className="w-10 h-10 bg-[#252836] rounded-xl flex items-center justify-center font-bold text-lg text-brand-orange shadow-md">
          <span className="text-[#EA736D] animate-pulse">⚡</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-2">
        <h3 className="text-sm font-bold tracking-wide">Loading Jaegar Resto...</h3>
        <p className="text-xs text-text-muted">Setting up tables and kitchen lines</p>
      </div>
    </div>
  );
}