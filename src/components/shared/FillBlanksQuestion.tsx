'use client';

import React from 'react';
import { AlignCenter } from 'lucide-react';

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

interface FillBlanksQuestionProps {
  question: Question;
  selectedOption: any;
  onSelectOption: (option: any) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function FillBlanksQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: FillBlanksQuestionProps) {
  // Strip standard template wrapper prefix e.g., Complete: '...'
  let sentence = question.prompt_text;
  const match = question.prompt_text.match(/Complete:\s*['"“](.*?)['"”]/i);
  if (match) {
    sentence = match[1];
  }

  // Render sentence with live blank filler preview
  const renderSentenceWithBlank = () => {
    const blankPattern = /______/g;
    const isFreeText = !question.options || question.options.length === 0;

    const currentText = selectedOption?.submitted_text || selectedOption?.submitted_option_id || '';

    if (sentence.match(blankPattern)) {
      if (isFreeText) {
        return (
          <span>
            {sentence.split(blankPattern).map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && (
                  <input
                    type="text"
                    disabled={isAnswered}
                    value={currentText}
                    onChange={(e) => onSelectOption({ submitted_text: e.target.value })}
                    className="mx-2 inline-block w-32 border-b-2 border-indigo-500 bg-transparent text-center focus:outline-none focus:border-indigo-400 text-indigo-400"
                  />
                )}
              </React.Fragment>
            ))}
          </span>
        );
      } else {
        if (currentText) {
          return sentence.replace(blankPattern, ` (${currentText}) `);
        }
        return sentence;
      }
    }
    
    // Fallback if no underscores
    return currentText ? `${sentence} → ${currentText}` : sentence;
  };

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Instructions */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <AlignCenter className="h-3 w-3" />
          <span>Fill in the Blanks</span>
        </div>
        <p className="text-xs text-text-muted">
          Select the correct option to fill in the sentence gap.
        </p>
      </div>

      {/* Interactive visual layout of sentence */}
      <div className="py-6 text-center border-y border-dashed border-card-border/60">
        <h3 className="text-base md:text-xl font-bold leading-relaxed text-foreground max-w-md mx-auto">
          &ldquo;{renderSentenceWithBlank()}&rdquo;
        </h3>
      </div>

      {/* Available choice chips */}
      {(!question.options || question.options.length === 0) ? null : (
        <div className="flex flex-wrap gap-3 py-2 justify-center">
          {question.options.map((opt) => {
            const isSelected = selectedOption && (selectedOption.submitted_option_id === opt.id || selectedOption.submitted_text === opt.option_text);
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
                onClick={() => onSelectOption({ submitted_option_id: opt.id, submitted_text: opt.option_text })}
                aria-pressed={isSelected}
                className={`px-4 py-2.5 rounded-xl border font-bold text-xs md:text-sm active:scale-95 transition-all cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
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
