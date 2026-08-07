'use client';

import React from 'react';
import { PenTool } from 'lucide-react';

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

interface WordCompletionQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function WordCompletionQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: WordCompletionQuestionProps) {
  // Extract word completion target pattern, e.g., if prompt contains "Ap_le" or similar
  const promptText = question.prompt_text;
  
  // Render word with a highlighted slot
  const renderCompletionPreview = () => {
    // If selectedOption is set, we replace the underscores with selected option
    if (selectedOption) {
      if (promptText.includes('______')) {
        return promptText.replace('______', ` (${selectedOption}) `);
      }
      if (promptText.includes('___')) {
        return promptText.replace('___', ` (${selectedOption}) `);
      }
      if (promptText.includes('_')) {
        return promptText.replace('_', ` ${selectedOption} `);
      }
      return `${promptText} → ${selectedOption}`;
    }
    return promptText;
  };

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Instruction */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <PenTool className="h-3 w-3" />
          <span>Word Completion</span>
        </div>
        <p className="text-xs text-text-muted">
          Choose the correct letter or sound to complete the word context.
        </p>
      </div>

      {/* Glossy Preview Card displaying the word */}
      <div className="py-6 text-center border-y border-dashed border-card-border/60">
        <h3 className="text-2xl md:text-3xl font-black text-indigo-600 dark:text-indigo-400">
          {renderCompletionPreview()}
        </h3>
      </div>

      {/* Selectable suffix/character buttons */}
      <div className="grid grid-cols-2 gap-3 pb-2">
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
              className={`p-4 rounded-xl border text-center font-bold text-xs md:text-sm transition-all active:scale-95 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
            >
              <span>{opt.option_text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
