'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Mic, RotateCcw, CheckCircle2, AlertTriangle, ArrowRight, Loader2, Play, Square, Pause } from 'lucide-react';
import { speechService } from '@/services/SpeechService';
import { voiceRecognitionService } from '@/services/VoiceRecognitionService';
import { useLanguage } from '@/contexts/LanguageContext';

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  prompt_audio_url: string | null;
  language_id?: string | null;
}

interface PronunciationQuestionProps {
  question: Question;
  onSubmit: (recognizedText: string, score: number, isSkippedOrManual: boolean) => Promise<void>;
  submitting: boolean;
  isAnswered: boolean;
}

// Inline Levenshtein-based similarity scoring (returns similarity between 0 and 1)
function getSimilarityRatio(str1: string, str2: string): number {
  const normalize = (s: string) => {
    return s
      .trim()
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?’"“]/g, "")
      .replace(/\s+/g, " ");
  };

  const s1 = normalize(str1);
  const s2 = normalize(str2);

  if (s1 === s2) return 1.0;
  if (s1.length === 0 || s2.length === 0) return 0.0;

  const track = Array(s2.length + 1)
    .fill(null)
    .map(() => Array(s1.length + 1).fill(null));

  for (let i = 0; i <= s1.length; i += 1) {
    track[0][i] = i;
  }
  for (let j = 0; j <= s2.length; j += 1) {
    track[j][0] = j;
  }

  for (let j = 1; j <= s2.length; j += 1) {
    for (let i = 1; i <= s1.length; i += 1) {
      const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1, // deletion
        track[j - 1][i] + 1, // insertion
        track[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  const distance = track[s2.length][s1.length];
  const maxLength = Math.max(s1.length, s2.length);
  return (maxLength - distance) / maxLength;
}

export default function PronunciationQuestion({
  question,
  onSubmit,
  submitting,
  isAnswered,
}: PronunciationQuestionProps) {
  const [isSupported, setIsSupported] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [timeoutOccurred, setTimeoutOccurred] = useState(false);
  const [hasFeedback, setHasFeedback] = useState(false);

  const { targetLanguage, languages } = useLanguage();
  const targetLang = languages?.find((l) => l.id === question.language_id) || targetLanguage;
  const targetLangCode = targetLang?.code || 'en';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize SpeechRecognition support check
  useEffect(() => {
    setIsSupported(voiceRecognitionService.isSupported());

    return () => {
      cleanupAudio();
    };
  }, []);

  const cleanupAudio = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    
    voiceRecognitionService.abort();

    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((track) => track.stop());
      audioStreamRef.current = null;
    }
  };

  // Handle playing reference audio using client SpeechService
  const handleListen = () => {
    speechService.speak(question.prompt_text, targetLangCode);
  };

  // Start real-time audio visualization using Canvas and AnalyserNode
  const startWaveformVisualization = (stream: MediaStream) => {
    const analyser = voiceRecognitionService.getAnalyserNode(stream);
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      analyser.getByteTimeDomainData(dataArray);

      // Semi-transparent background clear for trail effect
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(0, 0, width, height);

      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.85)'; // glowing indigo
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(99, 102, 241, 0.4)';
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();

      ctx.shadowBlur = 0; // reset shadow
      animationRef.current = requestAnimationFrame(draw);
    };

    animationRef.current = requestAnimationFrame(draw);
  };

  // Start microphone speech capture
  const handleStartRecording = async () => {
    cleanupAudio();
    setIsRecording(true);
    setPermissionDenied(false);
    setTimeoutOccurred(false);
    setRecognizedText('');
    setScore(null);
    setHasFeedback(false);

    try {
      // 1. Get raw microphone stream
      const stream = await voiceRecognitionService.getMicStream();
      audioStreamRef.current = stream;

      // 2. Start drawing live waveform canvas
      startWaveformVisualization(stream);

      // 3. Start Web Speech API Speech Recognition with target language locale
      voiceRecognitionService.start(
        targetLangCode,
        (transcript) => {
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          if (transcript) {
            setRecognizedText(transcript);
            const rawScore = getSimilarityRatio(transcript, question.prompt_text);
            const computedScore = Math.round(rawScore * 100);
            setScore(computedScore);
            setHasFeedback(true);
            
            if (computedScore >= 80) {
              speechService.speak("Correct!", 'en');
            } else {
              speechService.speak("Good try!", 'en');
            }
          }
        },
        (errorType, event) => {
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          if (errorType === 'not-allowed' || errorType === 'permission-denied') {
            setPermissionDenied(true);
          } else if (errorType === 'no-speech') {
            setTimeoutOccurred(true);
          }
          setIsRecording(false);
        },
        () => {
          setIsRecording(false);
        }
      );

      // Set safety timeout: stop recording after 8 seconds of inactivity
      timeoutRef.current = setTimeout(() => {
        handleStopRecording();
        setTimeoutOccurred(true);
      }, 8000);

    } catch (err) {
      console.warn("Failed to request microphone stream:", err);
      setPermissionDenied(true);
      setIsRecording(false);
    }
  };

  // Stop recording manually
  const handleStopRecording = () => {
    voiceRecognitionService.stop();
    setIsRecording(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  // Fallback skip or manual practiced mark
  const handleFallbackAction = () => {
    onSubmit(question.prompt_text, 100, true);
  };

  const handleRetry = () => {
    setRecognizedText('');
    setScore(null);
    setHasFeedback(false);
    setPermissionDenied(false);
    setTimeoutOccurred(false);
    handleStartRecording();
  };

  const isCorrect = score !== null && score >= 80;

  // Render Fallback State if Speech Recognition is unsupported
  if (!isSupported || timeoutOccurred) {
    return (
      <div className="space-y-6 text-center py-4 relative z-10">
        <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20 max-w-md mx-auto text-left space-y-3">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-extrabold text-sm">
            <AlertTriangle className="h-5 w-5" />
            <span>Speech recognition not ready</span>
          </div>
          <p className="text-text-muted text-xs leading-relaxed">
            Speech recognition isn&apos;t responding. You can listen to the reference audio, or skip this question by marking it as practiced.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={handleListen}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-indigo-600 dark:text-indigo-400 font-bold active:scale-95 transition-all cursor-pointer text-xs"
          >
            <Volume2 className="h-4 w-4" />
            <span>🔊 Listen Reference</span>
          </button>
          <button
            onClick={handleFallbackAction}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-500/10 active:scale-95 transition-all cursor-pointer text-xs"
          >
            <span>Mark as Practiced</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  // Render Permission Denied state
  if (permissionDenied) {
    return (
      <div className="space-y-6 text-center py-4 relative z-10">
        <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 max-w-md mx-auto text-left space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-extrabold text-sm">
            <AlertTriangle className="h-5 w-5" />
            <span>Microphone access needed</span>
          </div>
          <p className="text-text-muted text-xs leading-relaxed">
            Microphone access was denied. Check your browser permissions in the URL bar and try again to record standard pronunciations.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={handleStartRecording}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-500/10 active:scale-95 transition-all cursor-pointer text-xs"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Grant Permission & Retry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 flex flex-col justify-between h-full relative z-10">
      <div className="text-center space-y-4">
        <span className="block text-[10px] font-bold text-text-muted uppercase tracking-widest">
          Read aloud, speak clearly
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-indigo-600 dark:text-indigo-400 select-none py-6 border-y border-dashed border-card-border/60">
          {question.prompt_text}
        </h2>
      </div>

      {/* Live Waveform Canvas Rendering */}
      {isRecording && (
        <div className="flex justify-center my-2">
          <canvas
            ref={canvasRef}
            width={320}
            height={80}
            className="rounded-2xl border border-indigo-500/20 shadow-inner bg-slate-950/80"
          />
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex flex-col items-center justify-center gap-4">
        {!isRecording && !hasFeedback && (
          <div className="flex items-center gap-4 w-full justify-center">
            <button
              onClick={handleListen}
              className="px-6 py-3.5 rounded-2xl border border-card-border hover:bg-slate-500/5 text-indigo-600 dark:text-indigo-400 font-bold active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 text-xs md:text-sm"
            >
              <Volume2 className="h-5 w-5" />
              <span>🔊 Listen</span>
            </button>

            <button
              onClick={handleStartRecording}
              className="px-6 py-3.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-md shadow-indigo-500/10 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 text-xs md:text-sm"
            >
              <Mic className="h-5 w-5" />
              <span>🎤 Start Recording</span>
            </button>
          </div>
        )}

        {isRecording && (
          <button
            onClick={handleStopRecording}
            className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl font-bold shadow-lg shadow-rose-500/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-3 text-xs md:text-sm animate-pulse"
          >
            <div className="h-2 w-2 rounded-full bg-white animate-ping" />
            <span>Recording... Tap to Stop</span>
          </button>
        )}
      </div>
      
      {/* Feedback area */}
      {hasFeedback && (
        <div className="space-y-6 pt-4 border-t border-card-border/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-500/5 border border-card-border">
              <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                You said:
              </span>
              <p className="text-sm font-bold text-foreground">
                &ldquo;{recognizedText || '...'}&rdquo;
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-500/5 border border-card-border flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                  Pronunciation Score:
                </span>
                <span className={`text-xl font-black ${isCorrect ? 'text-emerald-600' : 'text-amber-500'}`}>
                  {score}%
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-xs font-bold">
                {isCorrect ? (
                  <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Great Match</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-amber-600 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                    <AlertTriangle className="h-4.5 w-4.5" />
                    <span>Try again</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {!isAnswered && (
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                onClick={handleRetry}
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-text-muted font-bold active:scale-95 transition-all cursor-pointer text-xs"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retry</span>
              </button>

              <button
                onClick={() => onSubmit(recognizedText, score || 0, false)}
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-500/10 active:scale-95 transition-all cursor-pointer text-xs"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Submit Answer</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
