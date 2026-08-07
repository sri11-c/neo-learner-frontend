'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Circle } from 'lucide-react';
import HintCard from './HintCard';

interface ReadingActivityProps {
  question: any;
  onAnswerSubmit: (answer: string, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: string;
  disabled?: boolean;
}

export default function ReadingActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: ReadingActivityProps) {
  const options: string[] = Array.isArray(question.options) ? question.options : [];
  const correctAnswer: string = question.correct_answer || '';
  const readingQuestion: string = question.metadata?.reading_question || 'What is the correct answer based on the passage above?';

  const [selected, setSelected] = useState<string>(savedAnswer || '');

  useEffect(() => {
    if (savedAnswer) {
      setSelected(savedAnswer);
    }
  }, [savedAnswer]);

  const handleSubmit = () => {
    if (!selected) return;
    const isCorrect = selected.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    onAnswerSubmit(selected, isCorrect);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        {question.instruction && (
          <span className="text-[10px] font-black uppercase tracking-wider text-indigo-500 block">
            {question.instruction}
          </span>
        )}
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs">
          <BookOpen className="w-4 h-4" />
          <span>Reading Passage</span>
        </div>
      </div>

      {/* Scrollable Reading Box */}
      <div className="p-4 md:p-5 bg-card-bg/80 border border-card-border/60 rounded-2xl max-h-48 overflow-y-auto text-xs md:text-sm text-foreground leading-relaxed shadow-inner">
        {question.question}
      </div>

      <div className="space-y-3 pt-2">
        <h4 className="text-xs md:text-sm font-black text-foreground">
          {readingQuestion}
        </h4>

        {question.metadata?.hint && <HintCard hint={question.metadata.hint} />}

        <div className="grid gap-2.5">
          {options.map((opt, i) => {
            const isSelected = selected === opt;
            const isCorrect = opt.trim().toLowerCase() === correctAnswer.trim().toLowerCase();

            let btnStyles = 'border-card-border/60 hover:bg-slate-500/5 text-foreground';
            if (isSelected && !isSubmitted) {
              btnStyles = 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold';
            } else if (isSubmitted) {
              if (isCorrect) {
                btnStyles = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold';
              } else if (isSelected && !isCorrect) {
                btnStyles = 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 line-through';
              }
            }

            return (
              <button
                key={i}
                disabled={isSubmitted || disabled}
                onClick={() => setSelected(opt)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs md:text-sm flex items-center justify-between transition-all cursor-pointer ${btnStyles}`}
              >
                <span>{opt}</span>
                {isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-text-muted shrink-0 opacity-40" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {!isSubmitted && (
        <button
          disabled={!selected || disabled}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
        >
          Check Reading Answer
        </button>
      )}
    </div>
  );
}
