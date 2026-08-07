'use client';

import React, { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CardData {
  title?: string;
  subtitle?: string;
  symbol: string;
  pronunciation?: string;
  audio_url?: string;
  image?: string;
  example?: string;
  example_image?: string;
  notes?: string;

  // Rich fields
  letter_name?: string;
  readable_pronunciation?: string;
  ipa_pronunciation?: string;
  letter_sound?: string; // Phonics sound (e.g. /æ/)
  mouth_tip?: string;
  example_word?: string;
  example_sentence?: string;
}

interface LearningCardProps {
  card?: CardData;
  cards?: CardData[];
  onPlayAudio: (url: string) => void;
}

export default function LearningCard({ card, cards = [], onPlayAudio }: LearningCardProps) {
  const resolvedCards: CardData[] = cards.length > 0 ? cards : card ? [card] : [];
  const [currentIndex, setCurrentIndex] = useState(0);

  if (resolvedCards.length === 0) {
    return <div className="text-center text-xs text-text-muted">No cards available</div>;
  }

  const activeCard = resolvedCards[currentIndex] || resolvedCards[0];

  // Resolve properties with fallbacks
  const symbol = activeCard.symbol || 'A';
  const letterName = activeCard.letter_name || activeCard.title || symbol;
  const readablePronunciation = activeCard.readable_pronunciation || activeCard.pronunciation || 'AY';
  const ipaPronunciation = activeCard.ipa_pronunciation || activeCard.subtitle || '/eɪ/';
  const letterSound = activeCard.letter_sound || '/æ/';
  const mouthTip = activeCard.mouth_tip || activeCard.notes || 'Open mouth wide.';
  const exampleWord = activeCard.example_word || activeCard.example || 'Apple';
  const exampleSentence = activeCard.example_sentence || `${exampleWord} starts with ${symbol}.`;
  const audioUrl = activeCard.audio_url || '';

  // Get illustration dynamically, prioritizing local high quality generated files for A, B, C
  const getIllustration = (sym: string, customImg?: string) => {
    const cleanSym = sym.toUpperCase().trim();
    if (cleanSym === 'A') return '/images/apple.png';
    if (cleanSym === 'B') return '/images/ball.png';
    if (cleanSym === 'C') return '/images/cat.png';
    return customImg || `https://placehold.co/400x400?text=${cleanSym}`;
  };

  const handleNext = () => {
    if (currentIndex < resolvedCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const playPronunciation = () => {
    // Construct a high-quality text-to-speech phrase (e.g. "A. Apple")
    const phrase = `${letterName}. ${exampleWord}`;
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodeURIComponent(phrase)}`;
    
    // Play the audio via the parent player
    onPlayAudio(ttsUrl);
  };

  const completionPercent = Math.round(((currentIndex + 1) / resolvedCards.length) * 100);
  const illustrationSrc = getIllustration(symbol, activeCard.example_image);

  return (
    <div className="flex flex-col items-center space-y-6 max-w-md mx-auto w-full">
      {/* Progress header track */}
      <div className="w-full bg-slate-500/5 border border-indigo-500/10 rounded-2xl p-4 space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Card {currentIndex + 1} of {resolvedCards.length}</span>
          <span>{completionPercent}% Explored</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>

        {/* Index selection dots for navigation */}
        <div className="flex flex-wrap gap-1 justify-center pt-2">
          {resolvedCards.map((card, idx) => {
            const isActive = idx === currentIndex;
            const isRead = idx < currentIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-5 h-5 rounded-md text-[9px] font-black flex items-center justify-center transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-indigo-500 text-white scale-110' 
                    : isRead
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border border-slate-500/5'
                }`}
              >
                {card.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Premium Card Area */}
      <div className="relative w-full rounded-[32px] bg-white dark:bg-slate-900 border border-indigo-500/10 shadow-2xl p-6 overflow-hidden flex flex-col space-y-6 min-h-[490px]">
        
        {/* Letter visual block */}
        <div className="flex flex-col items-center space-y-2 pt-2">
          <div className="text-8xl font-black text-indigo-600 dark:text-indigo-400 select-none drop-shadow-md">
            {symbol}
          </div>
          <div className="text-center space-y-1">
            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Letter Name</span>
            <div className="text-lg font-black text-foreground">{letterName}</div>
          </div>
        </div>

        {/* Detailed phonetic specs block */}
        <div className="grid grid-cols-3 gap-2 border-t border-b border-slate-500/10 py-4 text-center">
          <div>
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider block">Pronunciation</span>
            <div className="text-xs font-black text-indigo-600 dark:text-indigo-400 mt-1">"{readablePronunciation}"</div>
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider block">IPA Code</span>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1">{ipaPronunciation}</div>
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider block">Letter Sound</span>
            <div className="text-xs font-black text-emerald-500 mt-1">{letterSound}</div>
          </div>
        </div>

        {/* Pronounce trigger buttons */}
        <div className="flex justify-center">
          <button
            onClick={playPronunciation}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-500 text-white font-black text-xs uppercase tracking-wider hover:bg-indigo-600 active:scale-95 transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Listen & Pronounce</span>
          </button>
        </div>

        {/* Mouth tips */}
        <div className="p-4 bg-indigo-500/[0.02] border border-indigo-500/5 rounded-2xl space-y-1">
          <span className="text-[9px] font-black uppercase text-indigo-500 tracking-wider block">Mouth movement guide</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            {mouthTip}
          </p>
        </div>

        {/* Illustrative Word Card */}
        <div className="flex items-center gap-4 p-4 bg-slate-500/5 border border-slate-500/10 rounded-2xl">
          <div className="h-16 w-16 rounded-xl overflow-hidden bg-white shrink-0 border border-slate-500/10 shadow-inner flex items-center justify-center relative">
            <img 
              src={illustrationSrc} 
              alt={exampleWord} 
              className="w-full h-full object-cover" 
              onError={(e) => {
                // Emoji fallback if image load fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Example Word</span>
            <span className="text-sm font-black text-foreground block">{symbol} → {exampleWord}</span>
            <span className="text-[11px] text-text-muted leading-tight block mt-0.5">{exampleSentence}</span>
          </div>
        </div>
      </div>

      {/* Navigation slider button controls */}
      <div className="flex justify-between items-center w-full px-4">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-3 rounded-2xl border border-slate-500/10 bg-slate-500/5 hover:bg-slate-500/10 disabled:opacity-40 text-foreground cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold text-slate-500">
          Swipe or Click Arrow
        </span>

        <button
          onClick={handleNext}
          disabled={currentIndex === resolvedCards.length - 1}
          className="p-3 rounded-2xl border border-slate-500/10 bg-slate-500/5 hover:bg-slate-500/10 disabled:opacity-40 text-foreground cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
