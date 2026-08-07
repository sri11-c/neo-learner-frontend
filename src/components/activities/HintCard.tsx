'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';

interface HintCardProps {
  hint: string;
}

export default function HintCard({ hint }: HintCardProps) {
  const [open, setOpen] = useState(false);

  if (!hint) return null;

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(!open)}
        className="text-[11px] font-bold text-indigo-500 hover:text-indigo-600 flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        <Lightbulb className="w-3.5 h-3.5" />
        <span>{open ? 'Hide Hint' : 'Need a hint?'}</span>
        {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-xs text-text-muted leading-relaxed"
          >
            <span className="font-bold text-indigo-500 block text-[10px] uppercase tracking-wider mb-0.5">
              Hint Cues:
            </span>
            {hint}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
