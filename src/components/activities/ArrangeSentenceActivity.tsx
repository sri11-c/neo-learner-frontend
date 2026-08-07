'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HintCard from './HintCard';

interface ArrangeSentenceActivityProps {
  question: any;
  onAnswerSubmit: (answer: string, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: string;
  disabled?: boolean;
}

export default function ArrangeSentenceActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: ArrangeSentenceActivityProps) {
  const options: string[] = Array.isArray(question.options) ? question.options : [];
  const correctAnswer: string = question.correct_answer || '';

  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);

  useEffect(() => {
    if (savedAnswer) {
      const words = savedAnswer.split(' ');
      setSelectedWords(words);
      setAvailableWords([]);
    } else if (options.length > 0) {
      setAvailableWords([...options]);
      setSelectedWords([]);
    }
  }, [question, savedAnswer]);

  const handleAddWord = (word: string, index: number) => {
    if (isSubmitted || disabled) return;
    setAvailableWords(prev => prev.filter((_, i) => i !== index));
    setSelectedWords(prev => [...prev, word]);
  };

  const handleRemoveWord = (word: string, index: number) => {
    if (isSubmitted || disabled) return;
    setSelectedWords(prev => prev.filter((_, i) => i !== index));
    setAvailableWords(prev => [...prev, word]);
  };

  const handleSubmit = () => {
    const constructedSentence = selectedWords.join(' ');
    const isCorrect = constructedSentence.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    onAnswerSubmit(constructedSentence, isCorrect);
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

      {/* Sentence Drop Zone / Line */}
      <div className="p-4 min-h-[72px] bg-slate-500/[0.02] border-2 border-dashed border-card-border/60 rounded-2xl flex flex-wrap gap-2 items-center">
        {selectedWords.length === 0 && (
          <span className="text-xs text-text-muted italic select-none">
            Tap words below to arrange your sentence...
          </span>
        )}

        <AnimatePresence>
          {selectedWords.map((word, idx) => (
            <motion.button
              key={`selected_${word}_${idx}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              disabled={isSubmitted || disabled}
              onClick={() => handleRemoveWord(word, idx)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer"
            >
              {word}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Available Shuffled Tokens Pool */}
      <div className="space-y-2">
        <span className="text-[10px] font-black text-text-muted uppercase tracking-wider block">
          Word Tokens
        </span>
        <div className="flex flex-wrap gap-2">
          {availableWords.map((word, idx) => (
            <button
              key={`avail_${word}_${idx}`}
              disabled={isSubmitted || disabled}
              onClick={() => handleAddWord(word, idx)}
              className="px-3.5 py-2 rounded-xl border border-card-border/60 hover:bg-indigo-500/10 hover:border-indigo-500/40 text-foreground font-bold text-xs active:scale-95 transition-all cursor-pointer"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {!isSubmitted && (
        <button
          disabled={selectedWords.length === 0 || disabled}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
        >
          Check Sentence
        </button>
      )}
    </div>
  );
}
