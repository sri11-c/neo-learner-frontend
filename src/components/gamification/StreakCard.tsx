'use client';

import React from 'react';
import { Flame } from 'lucide-react';

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
}

export default function StreakCard({ currentStreak, longestStreak }: StreakCardProps) {
  return (
    <div className="glass-panel p-5 rounded-3xl border border-orange-500/20 relative overflow-hidden flex items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-[10px] font-black uppercase tracking-wider text-orange-500 block">
          Daily Streak
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-black text-foreground">{currentStreak}</span>
          <span className="text-xs font-bold text-text-muted uppercase">Days Active</span>
        </div>
        <span className="text-[10px] font-medium text-text-muted block">
          Longest Streak: <span className="font-bold text-foreground">{longestStreak} days</span>
        </span>
      </div>

      <div className="h-12 w-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 shadow-md shadow-orange-500/10">
        <Flame className="w-7 h-7 fill-current" />
      </div>
    </div>
  );
}
