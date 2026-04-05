"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Bot } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function InteractiveBubbles() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show bubbles after a short delay for entry animation effect
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={cn(
      "fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end transition-all duration-700 transform",
      isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
    )}>
      {/* WhatsApp Bubble */}
      <a 
        href="https://wa.me/your-number" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group relative flex items-center"
      >
        <span className="mr-3 px-3 py-1.5 rounded-lg bg-white/90 glass text-slate-800 text-sm font-semibold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us!
        </span>
        <div className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:-translate-y-1 transition-all group-hover:rotate-6">
          <MessageCircle className="w-7 h-7" />
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 pointer-events-none"></span>
        </div>
      </a>

      {/* AI Assistant Bubble */}
      <button className="group relative flex items-center">
        <span className="mr-3 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-sm font-semibold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Ask Botty!
        </span>
        <div className="w-14 h-14 bg-gradient-to-tr from-teal-500 to-peach-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-teal transition-all hover:-translate-y-1">
          <Bot className="w-7 h-7" />
        </div>
      </button>
    </div>
  );
}
