'use client';

import React, { useState } from 'react';
import { Play, Volume2, Square } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface AudioPlayerProps {
  audioKeyOrUrl: string;
  textToSpeak?: string;
  label?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioKeyOrUrl, textToSpeak, label }) => {
  const { playPhonicsAudio, speakText, audioHelperActive } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    if (audioKeyOrUrl) {
      playPhonicsAudio(audioKeyOrUrl);
    } else if (textToSpeak) {
      speakText(textToSpeak);
    }
    
    // Simulate play animation
    setTimeout(() => {
      setIsPlaying(false);
    }, 1500);
  };

  return (
    <button
      onClick={handlePlay}
      disabled={!audioHelperActive}
      className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-indigo-100 bg-white hover:bg-indigo-50 active:scale-95 transition-all text-indigo-600 font-medium shadow-sm hover:shadow-md cursor-pointer ${
        !audioHelperActive ? 'opacity-50 cursor-not-allowed' : ''
      } ${isPlaying ? 'scale-105 ring-2 ring-indigo-500 bg-indigo-50' : ''}`}
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 animate-bounce" />
      ) : (
        <Play className="h-5 w-5 fill-current" />
      )}
      {label && <span className="text-sm font-semibold">{label}</span>}
    </button>
  );
};
