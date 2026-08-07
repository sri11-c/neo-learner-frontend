'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Zap, Coins, Flame, ArrowRight, LayoutDashboard, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface LessonCompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    xp_earned: number;
    coins_earned: number;
    new_level: number;
    level_name: string;
    streak_updated: number;
    unlocked_achievements?: string[];
    next_lesson_id?: string | null;
    next_lesson_title?: string | null;
  } | null;
}

export default function LessonCompletionModal({
  isOpen,
  onClose,
  data
}: LessonCompletionModalProps) {
  const router = useRouter();

  if (!isOpen || !data) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel max-w-md w-full p-6 md:p-8 rounded-3xl border border-indigo-500/20 shadow-2xl space-y-6 text-center relative overflow-hidden"
        >
          {/* Confetti Glow Background */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Completion Icon */}
          <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-indigo-500/30">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest block">
              Lesson Complete!
            </span>
            <h2 className="text-xl md:text-2xl font-black text-foreground">
              Great Job!
            </h2>
            <p className="text-xs text-text-muted">
              You have completed all sections and interactive activities.
            </p>
          </div>

          {/* Reward Badges Grid */}
          <div className="grid grid-cols-3 gap-3 py-2">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex flex-col items-center justify-center space-y-1">
              <Zap className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-black text-foreground">+{data.xp_earned} XP</span>
              <span className="text-[9px] text-text-muted font-bold">Earned</span>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex flex-col items-center justify-center space-y-1">
              <Coins className="w-5 h-5 text-yellow-500" />
              <span className="text-xs font-black text-foreground">+{data.coins_earned} Coins</span>
              <span className="text-[9px] text-text-muted font-bold">Bonus</span>
            </div>

            <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex flex-col items-center justify-center space-y-1">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-xs font-black text-foreground">{data.streak_updated} Days</span>
              <span className="text-[9px] text-text-muted font-bold">Streak</span>
            </div>
          </div>

          {/* Level Info Banner */}
          <div className="p-3.5 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-left">
              <div className="h-8 w-8 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-black text-xs">
                L{data.new_level}
              </div>
              <div>
                <span className="text-[9px] font-bold text-text-muted uppercase block">Learner Level</span>
                <span className="text-xs font-black text-foreground">{data.level_name}</span>
              </div>
            </div>
          </div>

          {/* Unlocked Achievements list if any */}
          {data.unlocked_achievements && data.unlocked_achievements.length > 0 && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-left space-y-1">
              <span className="text-[9px] font-black uppercase text-emerald-600 block flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                <span>New Achievement Unlocked!</span>
              </span>
              <p className="text-xs font-bold text-foreground">
                {data.unlocked_achievements.join(', ')}
              </p>
            </div>
          )}

          {/* CTA Actions */}
          <div className="space-y-2 pt-2">
            {data.next_lesson_id ? (
              <button
                onClick={() => {
                  onClose();
                  router.push(`/learn/${data.next_lesson_id}`);
                }}
                className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider shadow-md shadow-indigo-600/20 transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Next Lesson: {data.next_lesson_title || 'Continue'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : null}

            <button
              onClick={() => {
                onClose();
                router.push('/dashboard');
              }}
              className="w-full py-3 rounded-2xl border border-card-border/60 hover:bg-slate-500/5 text-text-muted hover:text-foreground font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
