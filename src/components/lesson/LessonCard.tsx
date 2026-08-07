/**
 * Example Lesson Card Component
 * Demonstrates proper audio architecture with TTS fallback
 */

'use client';

import React from 'react';
import { Volume2 } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

interface LessonCardProps {
  // Alphabet card example
  letter?: string;
  
  // Vocabulary card example
  word?: string;
  
  // Sentence/Reading example
  text?: string;
  
  // Common fields
  language: string;
  audio_url?: string;
  
  // UI
  className?: string;
  children?: React.ReactNode;
}

export function LessonCard({
  letter,
  word,
  text,
  language = 'en-US',
  audio_url,
  className = '',
  children
}: LessonCardProps) {
  const { playAudio, isPlaying, stopAudio } = useAudio();
  
  // Determine what text to speak
  const contentText = letter || word || text || '';
  
  const handlePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      // ✅ CORRECT: Pass text, language, and audio_url
      playAudio(contentText, language, audio_url);
    }
  };
  
  return (
    <div className={`relative ${className}`}>
      {children}
      
      {/* Audio Button */}
      {contentText && (
        <button
          onClick={handlePlay}
          disabled={!contentText}
          className={`
            p-2 rounded-lg border transition-all
            ${isPlaying 
              ? 'bg-indigo-500 text-white border-indigo-600 animate-pulse' 
              : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          title={`Play audio for: ${contentText}`}
        >
          <Volume2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * 1. Alphabet Card:
 * ```tsx
 * <LessonCard 
 *   letter="A" 
 *   language="en-US" 
 *   audio_url="/media/audio/letter_a.wav"
 * >
 *   <div className="text-4xl font-bold">A</div>
 * </LessonCard>
 * ```
 * 
 * 2. Vocabulary Card:
 * ```tsx
 * <LessonCard 
 *   word="Apple" 
 *   language="en-US" 
 *   audio_url="/media/audio/apple.wav"
 * >
 *   <div>
 *     <img src="/images/apple.jpg" alt="Apple" />
 *     <p>Apple</p>
 *   </div>
 * </LessonCard>
 * ```
 * 
 * 3. Sentence/Reading:
 * ```tsx
 * <LessonCard 
 *   text="The quick brown fox jumps over the lazy dog." 
 *   language="en-US" 
 *   audio_url="/media/audio/sentence_123.wav"
 * >
 *   <p>The quick brown fox jumps over the lazy dog.</p>
 * </LessonCard>
 * ```
 * 
 * 4. No audio file (uses browser TTS):
 * ```tsx
 * <LessonCard 
 *   word="Hello" 
 *   language="ta-IN"
 *   // No audio_url - will use browser speech synthesis
 * >
 *   <p>வணக்கம்</p>
 * </LessonCard>
 * ```
 */
