'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

interface Option {
  id: string;
  option_text: string;
  audio_url: string | null;
}

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  prompt_audio_url: string | null;
  correct_answer: string;
  options: Option[];
}

interface AlphabetQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function AlphabetQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: AlphabetQuestionProps) {
  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Exercise badge & prompt */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <Sparkles className="h-3 w-3" />
          <span>Alphabet Recognition</span>
        </div>
        <h2 className="text-xl md:text-2xl font-black leading-snug">
          {question.prompt_text}
        </h2>
      </div>

      {/* Large Grid showing alphabet character letter buttons */}
      <div className="grid grid-cols-2 gap-4 py-4 max-w-md mx-auto w-full">
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.option_text;
          const isChecking = feedback?.checked;
          const optionCorrectness = isChecking && feedback?.isCorrect;

          let borderStyle = 'border-card-border bg-slate-500/5 hover:bg-indigo-500/5 hover:border-indigo-500/30 text-foreground';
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
              className={`h-24 md:h-28 rounded-2xl border flex flex-col items-center justify-center font-black text-2xl md:text-3xl active:scale-95 transition-all cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
            >
              <span>{opt.option_text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
