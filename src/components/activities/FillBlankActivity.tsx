'use client';

import React, { useState, useEffect } from 'react';
import HintCard from './HintCard';

interface FillBlankActivityProps {
  question: any;
  onAnswerSubmit: (answer: string, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: string;
  disabled?: boolean;
}

export default function FillBlankActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: FillBlankActivityProps) {
  const [inputVal, setInputVal] = useState<string>(savedAnswer || '');
  const correctAnswer: string = question.correct_answer || '';

  useEffect(() => {
    if (savedAnswer) {
      setInputVal(savedAnswer);
    }
  }, [savedAnswer]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;
    const isCorrect = inputVal.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    onAnswerSubmit(inputVal.trim(), isCorrect);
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
            Your Answer:
          </label>
          <input
            type="text"
            disabled={isSubmitted || disabled}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full px-4 py-3.5 rounded-2xl border border-card-border/60 bg-card-bg text-foreground text-sm font-bold focus:outline-none focus:border-indigo-500 transition-all disabled:opacity-60"
          />
        </div>

        {!isSubmitted && (
          <button
            type="submit"
            disabled={!inputVal.trim() || disabled}
            className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
          >
            Check Answer
          </button>
        )}
      </form>
    </div>
  );
}
