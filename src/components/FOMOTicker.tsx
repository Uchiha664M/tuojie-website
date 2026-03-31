"use client";
import { FOMO_EVENTS } from "@/lib/data";

export default function FOMOTicker() {
  const tickerItems = [...FOMO_EVENTS, ...FOMO_EVENTS];

  return (
    <div className="w-full bg-tuojie-teal/5 border-b border-tuojie-teal/10 py-3 overflow-hidden">
      <div className="flex gap-12 animate-slide-left w-max px-6">
        {tickerItems.map((item, i) => (
          <div key={i} className="flex items-center gap-2 whitespace-nowrap text-sm">
            <span className="w-6 h-6 rounded-full bg-tuojie-teal/15 text-xs flex items-center justify-center font-bold text-tuojie-teal">
              {item.name[0]}
            </span>
            <span className="font-semibold text-foreground/80">{item.name}</span>
            <span className="text-foreground/50">{item.event}</span>
            <span className="text-tuojie-teal">🎉</span>
          </div>
        ))}
      </div>
    </div>
  );
}
