"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error details safely to your server logging terminal
    console.error("Application runtime error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen w-full bg-[#1F1D2B] flex flex-col items-center justify-center p-6 text-text-light">
      <div className="bg-[#252836] border border-red-500/10 max-w-[440px] w-full rounded-2xl p-8 flex flex-col items-center text-center shadow-2xl">
        
        <div className="w-14 h-14 bg-red-500/10 text-red-400 rounded-full flex items-center justify-center mb-4 shadow-inner">
          <AlertTriangle className="w-8 h-8 stroke-[2]" />
        </div>

        <h2 className="text-lg font-bold tracking-tight">Something went wrong!</h2>
        <p className="text-xs text-text-muted mt-1 mb-6 leading-relaxed">
          The kitchen encountered an unexpected processing issue. Please refresh or reset your application layout memory.
        </p>

        {/* Optional error debug drawer for dev environment staging tracking */}
        {error.message && (
          <div className="w-full bg-[#1F1D2B] rounded-lg p-3 text-left font-mono text-[10px] text-red-400/80 mb-6 max-h-[80px] overflow-y-auto border border-border-line/10 scrollbar-none">
            {error.message}
          </div>
        )}

        <div className="flex gap-3 w-full">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 py-3 border border-border-line/30 hover:bg-[#1F1D2B] rounded-lg text-xs font-bold text-text-light flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Home className="w-4 h-4" /> Home
          </button>
          
          <button
            onClick={() => reset()} // Next.js native callback to attempt re-rendering the route segment
            className="flex-1 py-3 bg-brand-orange text-white rounded-lg text-xs font-bold shadow-lg shadow-brand-orange/20 hover:bg-brand-orange/90 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        </div>
      </div>
    </div>
  );
}