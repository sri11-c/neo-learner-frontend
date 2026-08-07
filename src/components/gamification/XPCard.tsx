'use client';

import React from 'react';
import { Zap } from 'lucide-react';

interface XPCardProps {
  xp: number;
}

export default function XPCard({ xp }: XPCardProps) {
  return (
    <div className="glass-panel p-5 rounded-3xl border border-amber-500/20 flex items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-[10px] font-black uppercase tracking-wider text-amber-500 block">
          Total Experience
        </span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl md:text-3xl font-black text-foreground">{xp}</span>
          <span className="text-xs font-bold text-text-muted uppercase">XP</span>
        </div>
      </div>

      <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 shadow-md shadow-amber-500/10">
        <Zap className="w-6 h-6 fill-current" />
      </div>
    </div>
  );
}
