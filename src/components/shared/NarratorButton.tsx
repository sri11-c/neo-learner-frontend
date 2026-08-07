'use client';

import React from 'react';
import { Volume2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface NarratorButtonProps {
  text: string;
  langCode?: string;
  className?: string;
}

export const NarratorButton: React.FC<NarratorButtonProps> = ({ text, langCode, className = '' }) => {
  const { speakText, audioHelperActive } = useLanguage();

  if (!audioHelperActive) return null;

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        speakText(text, langCode);
      }}
      title="Listen to text"
      className={`inline-flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-colors cursor-pointer active:scale-95 ${className}`}
    >
      <Volume2 className="h-4 w-4" />
    </button>
  );
};
export default NarratorButton;
