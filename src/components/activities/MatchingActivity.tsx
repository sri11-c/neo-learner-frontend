'use client';

import React, { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import HintCard from './HintCard';

interface PairItem {
  left: string;
  right: string;
}

interface MatchingActivityProps {
  question: any;
  onAnswerSubmit: (answer: any, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: any;
  disabled?: boolean;
}

export default function MatchingActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: MatchingActivityProps) {
  const rawPairs: PairItem[] = question.options?.pairs || [];

  const [leftItems, setLeftItems] = useState<string[]>([]);
  const [rightItems, setRightItems] = useState<string[]>([]);

  // State: active selected left item
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  
  // State: mapping of left -> right
  const [userMatches, setUserMatches] = useState<Record<string, string>>(savedAnswer || {});

  useEffect(() => {
    if (rawPairs.length > 0) {
      setLeftItems(rawPairs.map(p => p.left));
      // Shuffle right items for challenge
      const rights = rawPairs.map(p => p.right);
      setRightItems([...rights].sort(() => 0.5 - Math.random()));
    }
  }, [question]);

  useEffect(() => {
    if (savedAnswer) {
      setUserMatches(savedAnswer);
    }
  }, [savedAnswer]);

  const handleSelectLeft = (leftItem: string) => {
    if (isSubmitted || disabled) return;
    setSelectedLeft(leftItem);
  };

  const handleSelectRight = (rightItem: string) => {
    if (isSubmitted || disabled || !selectedLeft) return;

    setUserMatches(prev => ({
      ...prev,
      [selectedLeft]: rightItem
    }));
    setSelectedLeft(null);
  };

  const handleSubmit = () => {
    // Check correctness: every left must match its exact rawPair right
    let allCorrect = true;
    for (const pair of rawPairs) {
      if (userMatches[pair.left] !== pair.right) {
        allCorrect = false;
        break;
      }
    }
    onAnswerSubmit(userMatches, allCorrect);
  };

  const isComplete = leftItems.length > 0 && leftItems.every(l => userMatches[l]);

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

      <div className="grid grid-cols-2 gap-4">
        {/* Left Column (Terms) */}
        <div className="space-y-3">
          <span className="text-[10px] font-black text-text-muted uppercase tracking-wider block">
            Terms
          </span>
          {leftItems.map((leftVal, idx) => {
            const isSelected = selectedLeft === leftVal;
            const matchedRight = userMatches[leftVal];

            let btnStyles = 'border-card-border/60 hover:bg-slate-500/5 text-foreground';
            if (isSelected) {
              btnStyles = 'border-indigo-500 bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold';
            } else if (matchedRight) {
              btnStyles = 'border-purple-500/40 bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold';
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted || disabled}
                onClick={() => handleSelectLeft(leftVal)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs md:text-sm font-bold transition-all cursor-pointer ${btnStyles}`}
              >
                {leftVal}
              </button>
            );
          })}
        </div>

        {/* Right Column (Meanings) */}
        <div className="space-y-3">
          <span className="text-[10px] font-black text-text-muted uppercase tracking-wider block">
            Definitions
          </span>
          {rightItems.map((rightVal, idx) => {
            // Find if this right item is matched to any left
            const matchedLeft = Object.keys(userMatches).find(k => userMatches[k] === rightVal);
            
            let btnStyles = 'border-card-border/60 hover:bg-slate-500/5 text-text-muted';
            if (matchedLeft) {
              btnStyles = 'border-purple-500 bg-purple-500/15 text-purple-700 dark:text-purple-300 font-bold';
            } else if (selectedLeft) {
              btnStyles = 'border-indigo-500/40 bg-indigo-500/5 hover:bg-indigo-500/10 text-foreground cursor-pointer animate-pulse';
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted || disabled || !selectedLeft}
                onClick={() => handleSelectRight(rightVal)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs md:text-sm transition-all ${btnStyles}`}
              >
                {rightVal}
              </button>
            );
          })}
        </div>
      </div>

      {!isSubmitted && (
        <button
          disabled={!isComplete || disabled}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
        >
          Check Matching
        </button>
      )}
    </div>
  );
}
