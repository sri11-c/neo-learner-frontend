'use client';

import React, { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

interface Option {
  id: string;
  option_text: string;
  audio_url: string | null;
}

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  correct_answer: string;
  options: Option[];
}

interface DragDropMatchingQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function DragDropMatchingQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: DragDropMatchingQuestionProps) {
  // Extract matching clue term, e.g., Match synonym of 'Huge':
  const promptParts = question.prompt_text.split(':');
  const mainPrompt = promptParts[0].trim();
  
  // Extract word inside quote if present (e.g. synonym of 'Huge')
  const clueMatch = mainPrompt.match(/['"“](.*?)['"”]/);
  const clueTerm = clueMatch ? clueMatch[1] : 'Term';

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Description */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <ArrowRightLeft className="h-3 w-3" />
          <span>Match Connection</span>
        </div>
        <p className="text-xs text-text-muted">
          Connect the word on the left to its matching synonym/definition on the right.
        </p>
      </div>

      {/* Connection Workspace Panel */}
      <div className="grid grid-cols-2 gap-6 py-4 items-center">
        {/* Left Side Clue Card */}
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-indigo-600/5 border-2 border-indigo-500/25 h-32 text-center select-none shadow-sm">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">Item</span>
          <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">{clueTerm}</span>
        </div>

        {/* Right Side Options List */}
        <div className="space-y-2">
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.option_text;
            const isChecking = feedback?.checked;
            const optionCorrectness = isChecking && feedback?.isCorrect;

            let borderStyle = 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground';
            if (isSelected) {
              borderStyle = 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ring-2 ring-indigo-500/20';
            }
            if (isChecking) {
              if (isSelected) {
                borderStyle = optionCorrectness 
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 pointer-events-none'
                  : 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400 pointer-events-none';
              } else {
                borderStyle = 'border-card-border bg-slate-500/3 text-text-muted pointer-events-none opacity-40';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(opt.option_text)}
                aria-pressed={isSelected}
                className={`w-full p-3 rounded-xl border text-center font-bold text-xs md:text-sm transition-all active:scale-95 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
              >
                {opt.option_text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
