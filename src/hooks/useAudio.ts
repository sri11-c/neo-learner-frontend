/**
 * Audio Hook - Backend TTS with browser fallback
 * 
 * Priority:
 * 1. Backend-generated MP3 file (Edge TTS)
 * 2. Browser Speech Synthesis (emergency fallback only)
 * 
 * Usage:
 *   const { playAudio, isPlaying, stopAudio } = useAudio();
 *   playAudio("Hello world", "en-US");
 */

import { useState, useRef, useCallback, useEffect } from 'react';
import { api } from '@/lib/api';

interface UseAudioReturn {
  playAudio: (text: string, language?: string) => Promise<void>;
  stopAudio: () => void;
  isPlaying: boolean;
}

export const useAudio = (): UseAudioReturn => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const voicesLoadedRef = useRef(false);

  // Load voices on mount
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesLoadedRef.current = true;
      }
    };

    // Load voices immediately
    loadVoices();

    // Also listen for voiceschanged event (some browsers need this)
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const stopAudio = useCallback(() => {
    // Clear any pending timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Stop HTML5 audio
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch (e) {
        // Ignore errors during cleanup
      }
      audioRef.current = null;
    }

    // Stop speech synthesis
    if (window.speechSynthesis) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {
        // Ignore errors during cleanup
      }
    }

    utteranceRef.current = null;
    setIsPlaying(false);
  }, []);

  const speak = useCallback((text: string, language: string) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech Synthesis not supported in this browser');
      setIsPlaying(false);
      return;
    }

    // Don't speak if text is too short or invalid
    if (!text || text.trim().length === 0) {
      setIsPlaying(false);
      return;
    }

    try {
      // Cancel any existing speech
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }

      // Wait for cancel to complete and voices to load
      timeoutRef.current = setTimeout(() => {
        try {
          // Ensure voices are loaded
          const voices = window.speechSynthesis.getVoices();
          
          const utterance = new SpeechSynthesisUtterance(text);
          utteranceRef.current = utterance;
          
          // Try to find a voice for the language
          const voice = voices.find(v => v.lang.startsWith(language.split('-')[0]));
          if (voice) {
            utterance.voice = voice;
          }
          
          utterance.lang = language;
          utterance.rate = 0.85;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;

          utterance.onstart = () => {
            setIsPlaying(true);
          };
          
          utterance.onend = () => {
            setIsPlaying(false);
            utteranceRef.current = null;
          };
          
          utterance.onerror = (e: SpeechSynthesisErrorEvent) => {
            // Silently handle these common errors
            if (e.error === 'canceled' || e.error === 'interrupted') {
              // These are expected when user clicks rapidly
              setIsPlaying(false);
              utteranceRef.current = null;
              return;
            }
            
            // Don't log synthesis-failed/unavailable errors (too noisy)
            // These happen when browser TTS is initializing or unavailable
            if (e.error !== 'synthesis-failed' && e.error !== 'synthesis-unavailable') {
              console.warn('Speech synthesis error:', e.error);
            }
            
            setIsPlaying(false);
            utteranceRef.current = null;
          };

          // Add the utterance to the queue
          window.speechSynthesis.speak(utterance);
          
        } catch (err) {
          console.warn('Error in speech synthesis:', err);
          setIsPlaying(false);
          utteranceRef.current = null;
        }
      }, 150); // Increased delay to 150ms for better stability
      
    } catch (err) {
      console.warn('Error preparing speech synthesis:', err);
      setIsPlaying(false);
    }
  }, []);

  const playAudio = useCallback(async (
    text: string,
    language: string = 'en-US'
  ) => {
    // Stop any previous playback first
    stopAudio();

    if (!text || text.trim() === '') {
      console.warn('No text provided for audio playback');
      return;
    }

    // Sanitize text (limit length for TTS)
    const sanitizedText = text.trim().substring(0, 500);

    try {
      // 1. Try to get MP3 from backend first (Edge TTS)
      const response = await api.get(`/speech/tts`, {
        params: {
          text: sanitizedText,
          lang: language
        }
      });

      const { audio_url } = response.data;

      if (audio_url) {
        // Play the MP3 file
        const audio = new Audio(audio_url);
        audioRef.current = audio;

        audio.onloadstart = () => setIsPlaying(true);
        audio.onplay = () => setIsPlaying(true);
        
        audio.onended = () => {
          setIsPlaying(false);
          audioRef.current = null;
        };
        
        audio.onerror = (e) => {
          console.warn('Backend audio failed, falling back to browser TTS');
          audioRef.current = null;
          setIsPlaying(false);
          // Fallback to browser TTS
          speak(sanitizedText, language);
        };

        await audio.play();
        return;
      }
    } catch (err) {
      console.warn('Backend TTS request failed, using browser TTS fallback');
    }

    // 2. Emergency fallback to browser speech synthesis
    speak(sanitizedText, language);
  }, [stopAudio]);

  return {
    playAudio,
    stopAudio,
    isPlaying
  };
};

export default useAudio;
