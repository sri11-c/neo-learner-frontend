'use client';

import React, { useState, useEffect } from 'react';
import { RefreshCw, Play } from 'lucide-react';

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  correct_answer: string;
  shuffled_chunks?: string[];
  correct_order?: string[];
}

interface SentenceOrderingQuestionProps {
  question: Question;
  selectedOption: any;
  onSelectOption: (option: any) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function SentenceOrderingQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: SentenceOrderingQuestionProps) {
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [orderedWords, setOrderedWords] = useState<string[]>([]);

  // Parse words from prompt when the question changes
  useEffect(() => {
    let parsedWords: string[] = [];

    if (question.shuffled_chunks && question.shuffled_chunks.length > 0) {
      parsedWords = [...question.shuffled_chunks];
    } else {
      // Fallback
      parsedWords = question.correct_answer.split(' ');
      parsedWords.sort(() => Math.random() - 0.5);
    }

    setAvailableWords(parsedWords);
    setOrderedWords([]);
  }, [question.id]);

  const handleWordClick = (word: string, index: number) => {
    if (isAnswered) return;
    
    // Add to ordered list
    const newOrdered = [...orderedWords, word];
    setOrderedWords(newOrdered);
    
    // Remove from available list
    const newAvailable = [...availableWords];
    newAvailable.splice(index, 1);
    setAvailableWords(newAvailable);

    // Call callback with computed payload
    if (newOrdered.length === (newOrdered.length + newAvailable.length)) {
      onSelectOption({ submitted_order: newOrdered });
    } else {
      onSelectOption(null); // Not fully answered yet, so Check button is disabled
    }
  };

  const handleRemoveWord = (word: string, index: number) => {
    if (isAnswered) return;

    // Add back to available list
    const newAvailable = [...availableWords, word];
    setAvailableWords(newAvailable);

    // Remove from ordered list
    const newOrdered = [...orderedWords];
    newOrdered.splice(index, 1);
    setOrderedWords(newOrdered);

    // Call callback with computed payload
    if (newAvailable.length === 0) {
      onSelectOption({ submitted_order: newOrdered });
    } else {
      onSelectOption(null); // Not fully answered yet, so Check button is disabled
    }
  };

  const handleReset = () => {
    if (isAnswered) return;
    // Reload original state
    const originalWords = [...orderedWords, ...availableWords];
    // Put them back in available (re-shuffled)
    setAvailableWords(originalWords.sort(() => Math.random() - 0.5));
    setOrderedWords([]);
    onSelectOption(null);
  };

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Prompts */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <Play className="h-3 w-3" />
          <span>Sentence Ordering</span>
        </div>
        <p className="text-xs text-text-muted">
          Tap words in correct sequence to construct the sentence statement.
        </p>
      </div>

      {/* Ordered sentence target result line */}
      <div className="p-5 rounded-2xl bg-indigo-600/5 dark:bg-indigo-500/5 border border-dashed border-indigo-500/30 min-h-[70px] flex flex-wrap items-center gap-2">
        {orderedWords.length === 0 ? (
          <span className="text-xs font-bold text-text-muted select-none italic">
            Sentence construct preview...
          </span>
        ) : (
          orderedWords.map((word, idx) => (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={isAnswered}
              onClick={() => handleRemoveWord(word, idx)}
              className="px-3 py-1.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-rose-500 text-white rounded-xl font-bold text-xs md:text-sm shadow-md active:scale-95 transition-all cursor-pointer border border-transparent"
            >
              {word}
            </button>
          ))
        )}
      </div>

      {/* Word Pool Area */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
            Available words:
          </span>
          <button
            type="button"
            onClick={handleReset}
            disabled={isAnswered}
            className="flex items-center gap-1 text-[10px] font-black text-indigo-600 dark:text-indigo-400 hover:underline active:scale-95 transition-all disabled:opacity-40"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Word pool buttons list */}
        <div className="flex flex-wrap items-center gap-3 justify-center py-2 min-h-[50px]">
          {availableWords.map((word, idx) => (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={isAnswered}
              onClick={() => handleWordClick(word, idx)}
              className="px-4 py-2 border border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground font-bold text-xs md:text-sm rounded-xl active:scale-95 transition-all cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20"
            >
              {word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
