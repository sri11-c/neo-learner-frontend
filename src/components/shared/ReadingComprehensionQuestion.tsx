'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';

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

interface ReadingComprehensionQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function ReadingComprehensionQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: ReadingComprehensionQuestionProps) {
  // Parse passage out of prompt if it uses standard "Read: '...'. Query?" format
  let passage = '';
  let query = question.prompt_text;

  const readMatch = question.prompt_text.match(/Read:\s*['"“]([\s\S]*?)['"”]\s*([\s\S]*)/i);
  if (readMatch) {
    passage = readMatch[1].trim();
    query = readMatch[2].trim() || 'Choose the correct answer based on the text above.';
  }

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <BookOpen className="h-3 w-3" />
          <span>Reading Comprehension</span>
        </div>
      </div>

      {/* Styled scrollable reading panel */}
      {passage && (
        <div className="p-5 rounded-2xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-card-border overflow-y-auto max-h-40 shadow-inner">
          <span className="block text-[9px] font-extrabold text-indigo-500 uppercase tracking-widest mb-2">
            📖 Reading Passage
          </span>
          <p className="text-sm font-semibold leading-relaxed text-foreground select-none">
            {passage}
          </p>
        </div>
      )}

      {/* Question query */}
      <div className="space-y-3">
        <h3 className="text-sm md:text-base font-black leading-snug">
          {query}
        </h3>
        
        {/* Choices grid */}
        <div className="grid grid-cols-1 gap-3 max-h-[190px] overflow-y-auto pr-1">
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
      </div>
    </div>
  );
}
