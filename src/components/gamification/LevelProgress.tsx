'use client';

import React from 'react';
import { Award, Zap } from 'lucide-react';

interface LevelProgressProps {
  currentLevel: number;
  levelName: string;
  xp: number;
  xpNextLevel: number;
}

export default function LevelProgress({
  currentLevel,
  levelName,
  xp,
  xpNextLevel
}: LevelProgressProps) {
  const percent = Math.min(100, Math.round((xp / (xpNextLevel || 100)) * 100));

  return (
    <div className="glass-panel p-5 rounded-3xl border border-indigo-500/20 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-indigo-600/20 shrink-0">
            L{currentLevel}
          </div>
          <div>
            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider block">
              Level {currentLevel}
            </span>
            <h3 className="text-sm font-extrabold text-foreground truncate max-w-[180px] md:max-w-xs">
              {levelName}
            </h3>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-xs font-black text-foreground flex items-center gap-1 justify-end">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>{xp} XP</span>
          </div>
          <span className="text-[9px] font-medium text-text-muted">Next at {xpNextLevel} XP</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-card-border/40 overflow-hidden relative">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
