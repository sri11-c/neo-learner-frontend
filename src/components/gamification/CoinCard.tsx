'use client';

import React from 'react';
import { Coins } from 'lucide-react';

interface CoinCardProps {
  coins: number;
}

export default function CoinCard({ coins }: CoinCardProps) {
  return (
    <div className="glass-panel p-5 rounded-3xl border border-yellow-500/20 flex items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-[10px] font-black uppercase tracking-wider text-yellow-500 block">
          NeoLearner Coins
        </span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl md:text-3xl font-black text-foreground">{coins}</span>
          <span className="text-xs font-bold text-text-muted uppercase">Coins</span>
        </div>
      </div>

      <div className="h-12 w-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0 shadow-md shadow-yellow-500/10">
        <Coins className="w-6 h-6" />
      </div>
    </div>
  );
}
