'use client';

import React, { useState } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export interface GridItem {
  symbol: string;
  pronunciation: string;
  audio_url?: string;
}

interface InteractiveGridProps {
  items: GridItem[];
  onPlayAudio: (url: string) => void;
}

export default function InteractiveGrid({ items, onPlayAudio }: InteractiveGridProps) {
  // Store visited set
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleClickItem = (item: GridItem, index: number) => {
    setVisited(prev => ({ ...prev, [index]: true }));
    onPlayAudio(item.audio_url || '');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-lg font-black text-foreground">Interactive Activity Board</h2>
        <p className="text-xs text-text-muted">Tap each item to listen, repeat, and mark as read.</p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3.5 pt-2">
        {items.map((item, index) => {
          const isVisited = visited[index];
          const isHovered = hoveredIdx === index;

          return (
            <div 
              key={index}
              className="relative"
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Pronunciation hover label */}
              {isHovered && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-slate-800 text-white text-[8px] font-black uppercase tracking-wider z-20 shadow-md"
                >
                  {item.pronunciation}
                </motion.div>
              )}

              <button
                onClick={() => handleClickItem(item, index)}
                className={`w-full aspect-square rounded-2xl border flex flex-col items-center justify-center p-3 transition-all relative cursor-pointer active:scale-95 ${
                  isVisited
                    ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                    : 'bg-slate-500/[0.02] border-card-border/40 hover:border-indigo-500/20 text-foreground'
                }`}
              >
                {/* Large letter symbol */}
                <span className="text-xl md:text-2xl font-black select-none">
                  {item.symbol}
                </span>

                {/* Visited status checkmark */}
                {isVisited && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 absolute top-2 right-2" />
                )}

                {/* Speaker indicator at bottom */}
                <Volume2 className={`w-3.5 h-3.5 mt-1.5 opacity-65 ${isVisited ? 'text-indigo-500' : 'text-text-muted'}`} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
