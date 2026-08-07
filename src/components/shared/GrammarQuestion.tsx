'use client';

import React from 'react';
import { AlignLeft } from 'lucide-react';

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

interface GrammarQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function GrammarQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: GrammarQuestionProps) {
  const isTypingExercise = !question.options || question.options.length === 0;

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Prompt */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <AlignLeft className="h-3 w-3" />
          <span>Grammar Check</span>
        </div>
        <h2 className="text-xl md:text-2xl font-black leading-snug">
          {question.prompt_text}
        </h2>
      </div>

      {isTypingExercise ? (
        /* Text typing entry box */
        <div className="space-y-3 py-4 max-w-md mx-auto w-full">
          <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">
            Type correct grammar word:
          </label>
          <input
            type="text"
            disabled={isAnswered}
            value={selectedOption}
            onChange={(e) => onSelectOption(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full px-4 py-3 rounded-xl border border-card-border bg-slate-500/5 focus:bg-slate-500/10 text-foreground font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all font-mono"
          />
        </div>
      ) : (
        /* Standard choices list */
        <div className="space-y-3 pb-2">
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
                className={`w-full p-4 rounded-xl border text-left font-bold text-xs md:text-sm transition-all active:scale-98 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
              >
                <span>{opt.option_text}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
