'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface QuizQuestion {
  type: 'multiple_choice' | 'fill_blank' | 'typing';
  question: string;
  choices?: string[];
  correct_answer: string;
}

interface AssessmentRendererProps {
  questions: QuizQuestion[];
  onCompleted: (correctCount: number) => void;
}

export default function AssessmentRenderer({ questions, onCompleted }: AssessmentRendererProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);

  // Shuffle questions on mount
  useEffect(() => {
    if (questions && questions.length > 0) {
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setShuffledQuestions(shuffled);
    }
  }, [questions]);

  const activeQuestion = shuffledQuestions[activeIdx];

  const handleVerifyMCQ = (choice: string) => {
    if (showFeedback) return;
    setSelectedAnswer(choice);
    const correct = choice === activeQuestion.correct_answer;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleVerifyTyping = () => {
    if (showFeedback) return;
    const cleanTyped = typedAnswer.trim().toLowerCase();
    const cleanCorrect = activeQuestion.correct_answer.trim().toLowerCase();
    const correct = cleanTyped === cleanCorrect;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setTypedAnswer('');
    setShowFeedback(false);
    
    if (activeIdx < shuffledQuestions.length - 1) {
      setActiveIdx(prev => prev + 1);
    } else {
      onCompleted(correctCount);
    }
  };

  if (shuffledQuestions.length === 0) {
    return <p className="text-xs text-text-muted text-center">Loading assessment questions...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-wider">
          Assessment
        </span>
        <span className="text-[10px] font-extrabold text-text-muted">
          Question {activeIdx + 1} of {shuffledQuestions.length}
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-card-border/40 overflow-hidden">
        <div 
          className="h-full bg-purple-600 rounded-full transition-all duration-300"
          style={{ width: `${((activeIdx + 1) / shuffledQuestions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="space-y-5"
        >
          <h3 className="text-base font-black text-foreground">{activeQuestion.question}</h3>

          {activeQuestion.type === 'multiple_choice' && activeQuestion.choices && (
            <div className="grid gap-2.5">
              {activeQuestion.choices.map(choice => {
                const isSelected = selectedAnswer === choice;
                return (
                  <button
                    key={choice}
                    disabled={showFeedback}
                    onClick={() => handleVerifyMCQ(choice)}
                    className={`w-full p-4 rounded-2xl border text-xs font-black text-left cursor-pointer transition-all active:scale-98 ${
                      showFeedback
                        ? isSelected
                          ? isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                            : 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400'
                          : choice === activeQuestion.correct_answer
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                          : 'bg-slate-500/[0.01] border-card-border/20 opacity-50'
                        : 'bg-slate-500/[0.02] border-card-border/40 hover:border-indigo-500/20'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          )}

          {activeQuestion.type === 'typing' && (
            <div className="space-y-3">
              <input
                type="text"
                disabled={showFeedback}
                value={typedAnswer}
                onChange={e => setTypedAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className="w-full px-4 py-3 rounded-2xl border border-card-border/60 bg-transparent text-xs font-bold text-foreground focus:outline-none focus:border-indigo-500"
              />
              {!showFeedback && (
                <button
                  onClick={handleVerifyTyping}
                  className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider active:scale-95 transition-all cursor-pointer"
                >
                  Verify Answer
                </button>
              )}
            </div>
          )}

          {showFeedback && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-4 rounded-2xl flex items-center justify-between gap-4 ${
                isCorrect 
                  ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
                  : 'bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                )}
                <div className="text-left">
                  <span className="text-xs font-black block">
                    {isCorrect ? 'Correct!' : 'Incorrect answer'}
                  </span>
                  {!isCorrect && (
                    <span className="text-[10px] opacity-80 block mt-0.5">
                      Correct answer is: <strong className="font-bold">{activeQuestion.correct_answer}</strong>
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={handleNextQuestion}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-black font-black text-[10px] uppercase tracking-wider cursor-pointer"
              >
                Continue
              </button>
            </motion.div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
