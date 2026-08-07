'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Play, Square, Loader2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { speechService } from '@/services/SpeechService';

interface Option {
  id: string;
  option_text: string;
  audio_url: string | null;
}

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  prompt_audio_url: string | null;
  correct_answer?: string;
  options: Option[];
  language_id?: string | null;
}

interface ListeningQuestionProps {
  question: Question;
  selectedOption: string;
  onSelectOption: (optionText: string) => void;
  isAnswered: boolean;
  submitting: boolean;
  onSubmit: () => void;
  feedback: { checked: boolean; isCorrect: boolean; correctAns: string } | null;
}

export default function ListeningQuestion({
  question,
  selectedOption,
  onSelectOption,
  isAnswered,
  submitting,
  onSubmit,
  feedback,
}: ListeningQuestionProps) {
  const { speakText, targetLanguage, languages } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [hasVoice, setHasVoice] = useState(true);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Resolve target language code locale
  const targetLang = languages?.find((l) => l.id === question.language_id) || targetLanguage;
  const targetLangCode = targetLang?.code || 'en-US';

  const getLocaleCode = (code: string) => {
    switch (code) {
      case 'ta': return 'ta-IN';
      case 'hi': return 'hi-IN';
      case 'te': return 'te-IN';
      case 'kn': return 'kn-IN';
      case 'ml': return 'ml-IN';
      case 'en': return 'en-US';
      case 'de': return 'de-DE';
      default: return code.includes('-') ? code : `${code}-${code.toUpperCase()}`;
    }
  };
  const speechLocale = getLocaleCode(targetLangCode);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setHasVoice(false);
      return;
    }

    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return; // Wait for voiceschanged if empty
      const langPrefix = speechLocale.split('-')[0];
      const found = voices.some((v) => v.lang === speechLocale || v.lang.startsWith(langPrefix));
      setHasVoice(found);
    };

    checkVoices();
    window.speechSynthesis.addEventListener('voiceschanged', checkVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', checkVoices);
    };
  }, [speechLocale]);

  // Cleanup audio on unmount or question change
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [question.id]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setAudioLoading(false);
  };

  const handlePlayAudio = () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    setAudioLoading(true);
    setAudioError(null);

    // Fallback 1: Backend-generated audio path exists
    if (question.prompt_audio_url && !/^audio_.*\.mp3$/.test(question.prompt_audio_url)) {
      const url = question.prompt_audio_url.startsWith('http')
        ? question.prompt_audio_url
        : `/audio/${question.prompt_audio_url}`;

      const audio = new Audio(url);
      audioRef.current = audio;

      audio.oncanplaythrough = () => {
        setAudioLoading(false);
        setIsPlaying(true);
        audio.play().catch((err) => {
          console.warn('Backend audio play failed, falling back to TTS:', err);
          fallbackToSpeechSynthesis();
        });
      };

      audio.onended = () => {
        setIsPlaying(false);
      };

      audio.onerror = () => {
        console.warn('Backend audio failed to load. Falling back to SpeechSynthesis.');
        fallbackToSpeechSynthesis();
      };
    } else {
      fallbackToSpeechSynthesis();
    }
  };

  const fallbackToSpeechSynthesis = async () => {
    setAudioLoading(false);
    setIsPlaying(true);
    try {
      await speechService.speak(question.prompt_text, targetLangCode);
    } catch (e) {}
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6 flex flex-col justify-between h-full">
      {/* 🎧 Header Title */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
          🎧 Listening Exercise
        </span>
        <p className="text-xs text-text-muted">
          Listen carefully and choose the correct answer.
        </p>
      </div>

      {/* Central Audio Play Button */}
      <div className="flex flex-col items-center justify-center py-6">
        <button
          onClick={handlePlayAudio}
          type="button"
          disabled={audioLoading && isPlaying}
          aria-label="Play spelling audio"
          className={`h-24 w-24 rounded-full flex items-center justify-center transition-all duration-300 relative border-2 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/30 active:scale-95 ${
            isPlaying
              ? 'bg-rose-500/10 border-rose-500 text-rose-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
              : 'bg-indigo-500/10 border-indigo-500 text-indigo-500 hover:bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.15)]'
          }`}
        >
          {/* Pulsing ring animation */}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full border-2 border-rose-500 animate-ping opacity-60 pointer-events-none" />
          )}

          {audioLoading ? (
            <Loader2 className="h-10 w-10 animate-spin" />
          ) : isPlaying ? (
            <Square className="w-10 h-10 fill-current ml-1" />
          ) : (
            <Play className="w-10 h-10 fill-current ml-1" />
          )}
        </button>
        {(!hasVoice && (!question.prompt_audio_url || /^audio_.*\.mp3$/.test(question.prompt_audio_url))) && (
          <div className="mt-6 flex items-center justify-center gap-2 p-3 bg-amber-500/10 text-amber-500 rounded-lg text-xs max-w-sm text-center">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>Audio playback isn't available for this language in your browser.</p>
          </div>
        )}

        {/* State Indicators */}
        <div className="mt-3 text-[11px] font-bold tracking-wide">
          {audioLoading ? (
            <span className="text-text-muted animate-pulse">Generating Audio...</span>
          ) : isPlaying ? (
            <span className="text-rose-500 uppercase tracking-widest animate-pulse">Playing</span>
          ) : audioError ? (
            <span className="text-rose-600 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{audioError} (Audio Unavailable)</span>
            </span>
          ) : (
            <span className="text-text-muted">Tap to Play Audio</span>
          )}
        </div>
      </div>

      {/* Plain Selectable Options Grid */}
      <div className="space-y-3">
        <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">
          Select what you heard:
        </label>
        <div className="grid grid-cols-1 gap-3">
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.option_text;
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
                borderStyle = 'border-card-border bg-slate-500/5 text-text-muted pointer-events-none opacity-50';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(opt.option_text)}
                aria-pressed={isSelected}
                className={`w-full p-4 rounded-2xl border text-left font-bold text-xs md:text-sm transition-all flex items-center justify-between active:scale-98 cursor-pointer outline-none focus:ring-4 focus:ring-indigo-500/20 ${borderStyle}`}
              >
                <span>{opt.option_text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
