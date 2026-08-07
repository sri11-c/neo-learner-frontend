'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import HintCard from './HintCard';

interface MultipleChoiceActivityProps {
  question: any;
  onAnswerSubmit: (answer: string, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: string;
  disabled?: boolean;
}

export default function MultipleChoiceActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: MultipleChoiceActivityProps) {
  const options: string[] = Array.isArray(question.options) ? question.options : [];
  const correctAnswer: string = question.correct_answer || '';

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
        <h3 className="text-base md:text-lg font-black text-foreground leading-relaxed">
          {question.question}
        </h3>
      </div>

      {question.metadata?.hint && <HintCard hint={question.metadata.hint} />}

      <div className="grid gap-3">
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
              className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${btnStyles}`}
            >
              <span className="text-xs md:text-sm">{opt}</span>
              {isSelected ? (
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-text-muted shrink-0 opacity-40" />
              )}
            </button>
          );
        })}
      </div>

      {!isSubmitted && (
        <button
          disabled={!selected || disabled}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
        >
          Check Answer
        </button>
      )}
    </div>
  );
}
