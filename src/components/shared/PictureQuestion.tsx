'use client';

import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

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
  image_url?: string;
  image_alt_text?: string;
}

interface PictureQuestionProps {
  question: Question;
  selectedOption: any;
  onSelectOption: (option: any) => void;
  isAnswered: boolean;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function PictureQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  feedback,
}: PictureQuestionProps) {
  // Extract emoji from prompt if it exists (e.g. "Choose matching word for 🍎")
  const emojiRegex = /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]/u;
  const match = question.prompt_text.match(emojiRegex);
  const emoji = match ? match[0] : null;

  // Clean prompt text from emoji if extracted
  const cleanedPrompt = emoji 
    ? question.prompt_text.replace(emoji, '').replace('for', '').trim()
    : question.prompt_text;

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* Badge & Prompt */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          <ImageIcon className="h-3 w-3" />
          <span>Picture Identification</span>
        </div>
        <h2 className="text-xl md:text-2xl font-black leading-snug">
          {cleanedPrompt}
        </h2>
      </div>

      <div className="flex justify-center py-4">
        <div className="h-40 w-40 md:h-48 md:w-48 rounded-3xl bg-slate-500/5 dark:bg-slate-500/10 border border-card-border flex items-center justify-center shadow-inner overflow-hidden relative">
          {question.image_url ? (
            <img src={question.image_url} alt={question.image_alt_text || 'Question image'} className="w-full h-full object-cover" />
          ) : (
            <div className="text-6xl md:text-7xl animate-pulse">{emoji || '🖼️'}</div>
          )}
        </div>
      </div>

      {/* Options grid */}
      <div className="grid grid-cols-2 gap-3 pb-2">
        {question.options.map((opt) => {
          const isSelected = selectedOption && (selectedOption.submitted_option_id === opt.id || selectedOption === opt.option_text);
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
              onClick={() => onSelectOption({ submitted_image_id: opt.id, submitted_option_id: opt.id })}
              aria-pressed={isSelected}
              className={`p-4 rounded-xl border text-center font-bold text-xs md:text-sm transition-all active:scale-95 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
            >
              <span>{opt.option_text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
