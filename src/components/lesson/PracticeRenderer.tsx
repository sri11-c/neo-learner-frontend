'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

export interface PracticeConfig {
  type: 'matching' | 'fill_blank' | 'ordering';
  prompt: string;
  // Matching configs
  pairs?: { left: string; right: string }[];
  // Fill blank configs
  sentence?: string; // e.g. "A is for [blank]."
  choices?: string[];
  correct_answer?: string;
  // Ordering configs
  shuffled_words?: string[];
  ordered_words?: string[];
}

interface PracticeRendererProps {
  config: PracticeConfig;
  onSuccess: () => void;
  onPlayAudio: (url: string) => void;
}

export default function PracticeRenderer({ config, onSuccess, onPlayAudio }: PracticeRendererProps) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [completedMatches, setCompletedMatches] = useState<Record<string, boolean>>({});
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [orderedList, setOrderedList] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correct, setCorrect] = useState(false);

  // Initialize ordering list if type matches
  React.useEffect(() => {
    if (config.type === 'ordering' && config.shuffled_words) {
      setOrderedList(config.shuffled_words);
    }
  }, [config]);

  const handleMatchLeft = (item: string) => {
    if (completedMatches[item]) return;
    setSelectedLeft(item);
    if (selectedRight) {
      checkPair(item, selectedRight);
    }
  };

  const handleMatchRight = (item: string) => {
    if (Object.values(completedMatches).includes(true) && completedMatches[item]) return;
    setSelectedRight(item);
    if (selectedLeft) {
      checkPair(selectedLeft, item);
    }
  };

  const checkPair = (left: string, right: string) => {
    const matchedPair = config.pairs?.find(p => p.left === left && p.right === right);
    if (matchedPair) {
      setCompletedMatches(prev => ({ ...prev, [left]: true, [right]: true }));
      setSelectedLeft(null);
      setSelectedRight(null);

      // Check if all matched
      const totalPairsCount = config.pairs?.length || 0;
      const matchedKeysCount = Object.keys(completedMatches).length + 2;
      if (matchedKeysCount === totalPairsCount * 2) {
        setCorrect(true);
        onSuccess();
      }
    } else {
      setSelectedLeft(null);
      setSelectedRight(null);
    }
  };

  const handleVerifyFillBlank = (choice: string) => {
    setSelectedChoice(choice);
    const isCorrect = choice === config.correct_answer;
    setCorrect(isCorrect);
    setShowFeedback(true);
    if (isCorrect) {
      onSuccess();
    }
  };

  const handleWordOrderClick = (word: string, index: number) => {
    // Basic sorting logic - rotate elements on click
    const nextList = [...orderedList];
    nextList.splice(index, 1);
    nextList.push(word);
    setOrderedList(nextList);

    // Verify ordering
    const isOrderedCorrectly = JSON.stringify(nextList) === JSON.stringify(config.ordered_words);
    if (isOrderedCorrectly) {
      setCorrect(true);
      onSuccess();
    }
  };

  const resetPractice = () => {
    setSelectedLeft(null);
    setSelectedRight(null);
    setCompletedMatches({});
    setSelectedChoice(null);
    setShowFeedback(false);
    setCorrect(false);
    if (config.type === 'ordering' && config.shuffled_words) {
      setOrderedList(config.shuffled_words);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Practice Challenge</span>
        <h2 className="text-lg font-black text-foreground">{config.prompt}</h2>
      </div>

      {config.type === 'matching' && config.pairs && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider block">Concepts</span>
            {config.pairs.map(p => (
              <button
                key={p.left}
                onClick={() => handleMatchLeft(p.left)}
                className={`w-full p-4 rounded-2xl border text-xs font-black text-left cursor-pointer transition-all ${
                  completedMatches[p.left]
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : selectedLeft === p.left
                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400 scale-98'
                    : 'bg-slate-500/[0.02] border-card-border/40 hover:border-indigo-500/20'
                }`}
              >
                {p.left}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider block">Associations</span>
            {config.pairs.map(p => (
              <button
                key={p.right}
                onClick={() => handleMatchRight(p.right)}
                className={`w-full p-4 rounded-2xl border text-xs font-black text-left cursor-pointer transition-all ${
                  completedMatches[p.left] // Left and right are completed together
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : selectedRight === p.right
                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-600 dark:text-indigo-400 scale-98'
                    : 'bg-slate-500/[0.02] border-card-border/40 hover:border-indigo-500/20'
                }`}
              >
                {p.right}
              </button>
            ))}
          </div>
        </div>
      )}

      {config.type === 'fill_blank' && config.choices && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-500/[0.02] border border-card-border/40 rounded-3xl text-center">
            <span className="text-sm font-bold text-foreground">
              {config.sentence?.replace('[blank]', selectedChoice || '________')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {config.choices.map(choice => (
              <button
                key={choice}
                onClick={() => handleVerifyFillBlank(choice)}
                className={`p-4 rounded-2xl border text-xs font-black cursor-pointer transition-all active:scale-95 ${
                  selectedChoice === choice
                    ? correct
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                      : 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400'
                    : 'bg-slate-500/[0.02] border-card-border/40 hover:border-indigo-500/20'
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      )}

      {config.type === 'ordering' && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-500/[0.02] border border-card-border/40 rounded-3xl flex flex-wrap gap-2 justify-center">
            {orderedList.map((word, index) => (
              <button
                key={index}
                onClick={() => handleWordOrderClick(word, index)}
                className="px-4 py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25 text-xs font-black cursor-pointer active:scale-95 transition-all"
              >
                {word}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-text-muted text-center italic">Tap words to cycle position and match correct order.</p>
        </div>
      )}

      {correct && (
        <motion.div 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">Excellent! Challenge Completed!</span>
        </motion.div>
      )}

      {!correct && showFeedback && (
        <div className="flex justify-center">
          <button
            onClick={resetPractice}
            className="px-4 py-2 rounded-xl bg-slate-500/10 hover:bg-slate-500/20 text-foreground font-bold text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        </div>
      )}
    </div>
  );
}
