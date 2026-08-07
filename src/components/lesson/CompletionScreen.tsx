'use client';

import React from 'react';
import { Sparkles, Trophy, Award, Coins, Flame, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CompletionScreenProps {
  xp: number;
  coins: number;
  accuracy: number;
  timeSpentSeconds: number;
  achievementsUnlocked?: { title: string; icon: string }[];
  onContinue: () => void;
}

export default function CompletionScreen({
  xp,
  coins,
  accuracy,
  timeSpentSeconds,
  achievementsUnlocked = [],
  onContinue
}: CompletionScreenProps) {
  const durationMinutes = Math.max(1, Math.round(timeSpentSeconds / 60));

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 py-8">
      {/* Sparkles / Celebration icon animation */}
      <div className="relative">
        <motion.div 
          animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="h-20 w-20 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mx-auto border border-amber-500/20"
        >
          <Trophy className="w-10 h-10" />
        </motion.div>
        <Sparkles className="w-6 h-6 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-black text-foreground">Lesson Completed!</h2>
        <p className="text-xs text-text-muted">You did an amazing job today! Keep practicing to stay sharp.</p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-3">
          <Award className="w-5 h-5 text-amber-500 shrink-0" />
          <div className="text-left">
            <span className="text-[9px] text-text-muted uppercase tracking-wider block">XP Gained</span>
            <span className="text-sm font-black text-foreground">{xp} XP</span>
          </div>
        </div>

        <div className="p-4 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl flex items-center gap-3">
          <Coins className="w-5 h-5 text-yellow-500 shrink-0" />
          <div className="text-left">
            <span className="text-[9px] text-text-muted uppercase tracking-wider block">Coins Gained</span>
            <span className="text-sm font-black text-foreground">+{coins}</span>
          </div>
        </div>

        <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-3">
          <Flame className="w-5 h-5 text-emerald-500 shrink-0" />
          <div className="text-left">
            <span className="text-[9px] text-text-muted uppercase tracking-wider block">Accuracy</span>
            <span className="text-sm font-black text-foreground">{accuracy}%</span>
          </div>
        </div>

        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center gap-3">
          <Flame className="w-5 h-5 text-indigo-500 shrink-0" />
          <div className="text-left">
            <span className="text-[9px] text-text-muted uppercase tracking-wider block">Time Spent</span>
            <span className="text-sm font-black text-foreground">{durationMinutes} min</span>
          </div>
        </div>
      </div>

      {/* Unlocked Achievements list if present */}
      {achievementsUnlocked.length > 0 && (
        <div className="w-full max-w-sm p-4 bg-slate-500/[0.02] border border-card-border/40 rounded-2xl space-y-3">
          <span className="text-[10px] font-black text-text-muted uppercase tracking-wider block">Achievements Unlocked</span>
          <div className="space-y-2">
            {achievementsUnlocked.map((ach, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-slate-500/[0.05] rounded-xl border border-indigo-500/10">
                <span className="text-base">{ach.icon}</span>
                <span className="text-xs font-bold text-foreground">{ach.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Continue button */}
      <button
        onClick={onContinue}
        className="w-full max-w-sm py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider shadow-md shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <span>Continue to Dashboard</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
