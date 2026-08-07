'use client';

import React, { useState, useEffect } from 'react';
import { PenTool, Save } from 'lucide-react';

interface WritingActivityProps {
  question: any;
  onAnswerSubmit: (answer: string, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: string;
  disabled?: boolean;
}

export default function WritingActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: WritingActivityProps) {
  const [textVal, setTextVal] = useState<string>(savedAnswer || '');

  useEffect(() => {
    if (savedAnswer) {
      setTextVal(savedAnswer);
    }
  }, [savedAnswer]);

  const handleSubmit = () => {
    if (!textVal.trim()) return;
    onAnswerSubmit(textVal.trim(), true);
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
          <PenTool className="w-4 h-4" />
          <span>Writing Prompt</span>
        </div>
        <h3 className="text-base md:text-lg font-black text-foreground leading-relaxed">
          {question.question}
        </h3>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] font-bold text-text-muted">
          <span>Your Response Text:</span>
          <span>{textVal.length} characters</span>
        </div>

        <textarea
          rows={5}
          disabled={isSubmitted || disabled}
          value={textVal}
          onChange={(e) => setTextVal(e.target.value)}
          placeholder="Write your response here..."
          className="w-full p-4 rounded-2xl border border-card-border/60 bg-card-bg text-foreground text-xs md:text-sm leading-relaxed focus:outline-none focus:border-indigo-500 transition-all disabled:opacity-60 resize-y"
        />
      </div>

      {!isSubmitted && (
        <button
          disabled={!textVal.trim() || disabled}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Response</span>
        </button>
      )}
    </div>
  );
}
