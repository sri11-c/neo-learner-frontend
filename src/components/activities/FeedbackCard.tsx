'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface FeedbackCardProps {
  isCorrect: boolean | null;
  explanation?: string | null;
  correctAnswer?: string | null;
  onNext: () => void;
  nextText?: string;
}

export default function FeedbackCard({
  isCorrect,
  explanation,
  correctAnswer,
  onNext,
  nextText = 'Continue'
}: FeedbackCardProps) {
  if (isCorrect === null) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10 }}
      className={`p-5 md:p-6 rounded-2xl border shadow-lg ${
        isCorrect
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-100'
          : 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-100'
      }`}
    >
      <div className="flex items-start gap-4 justify-between">
        <div className="flex items-start gap-3">
          {isCorrect ? (
            <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          ) : (
            <div className="h-10 w-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
          )}

          <div className="space-y-1">
            <h4 className="text-sm font-black uppercase tracking-wider">
              {isCorrect ? 'Excellent! Correct' : 'Keep Learning'}
            </h4>

            {!isCorrect && correctAnswer && (
              <p className="text-xs font-semibold">
                Correct answer: <span className="font-bold text-foreground">{correctAnswer}</span>
              </p>
            )}

            {explanation && (
              <p className="text-xs text-text-muted leading-relaxed pt-0.5">
                {explanation}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onNext}
          className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shrink-0 transition-all active:scale-95 cursor-pointer ${
            isCorrect
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
              : 'bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/20'
          }`}
        >
          <span>{nextText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
