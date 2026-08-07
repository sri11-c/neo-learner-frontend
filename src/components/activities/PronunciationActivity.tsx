'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, CheckCircle2, RotateCcw, Volume2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { speechService } from '@/services/SpeechService';
import { voiceRecognitionService } from '@/services/VoiceRecognitionService';
import { api } from '@/lib/api';

interface PronunciationActivityProps {
  question: any;
  onAnswerSubmit: (answer: any, isCorrect: boolean) => void;
  isSubmitted: boolean;
  savedAnswer?: any;
  disabled?: boolean;
}

export default function PronunciationActivity({
  question,
  onAnswerSubmit,
  isSubmitted,
  savedAnswer,
  disabled = false
}: PronunciationActivityProps) {
  const [isSupported, setIsSupported] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(Boolean(savedAnswer));
  const [recognizedText, setRecognizedText] = useState(savedAnswer?.transcription || '');
  const [score, setScore] = useState<number | null>(savedAnswer?.overall_score || null);
  const [fluency, setFluency] = useState<number | null>(savedAnswer?.fluency_score || null);
  const [confidence, setConfidence] = useState<number | null>(savedAnswer?.confidence_score || null);
  const [submitting, setSubmitting] = useState(false);

  const audioStreamRef = useRef<MediaStream | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    setIsSupported(voiceRecognitionService.isSupported());
    return () => {
      cleanupAudio();
    };
  }, []);

  const cleanupAudio = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    voiceRecognitionService.abort();
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((track) => track.stop());
      audioStreamRef.current = null;
    }
  };

  const handleListen = () => {
    // Speak the target sentence in the prompt language (fallback to English)
    const promptText = question.question || question.prompt_text || '';
    const langCode = question.language_code || 'en';
    speechService.speak(promptText, langCode);
  };

  const toggleRecording = async () => {
    if (isSubmitted || disabled || submitting) return;

    if (isRecording) {
      cleanupAudio();
      setIsRecording(false);
    } else {
      cleanupAudio();
      setIsRecording(true);
      setPermissionDenied(false);
      setRecognizedText('');
      setScore(null);

      const promptText = question.question || question.prompt_text || '';
      const langCode = question.language_code || 'en';

      try {
        const stream = await voiceRecognitionService.getMicStream();
        audioStreamRef.current = stream;

        // Setup MediaRecorder
        audioChunksRef.current = [];
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
          await evaluateAndLogSpeechAudio(audioBlob, promptText);
        };

        mediaRecorder.start();

        voiceRecognitionService.start(
          langCode,
          async (transcript) => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (transcript) {
              setRecognizedText(transcript);
              setHasRecorded(true);
              setIsRecording(false);
              if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
                try {
                  mediaRecorderRef.current.stop();
                } catch (e) {}
              }
            }
          },
          (errorType) => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (errorType === 'not-allowed' || errorType === 'permission-denied') {
              setPermissionDenied(true);
            }
            setIsRecording(false);
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
              try {
                mediaRecorderRef.current.stop();
              } catch (e) {}
            }
          },
          () => {
            setIsRecording(false);
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
              try {
                mediaRecorderRef.current.stop();
              } catch (e) {}
            }
          }
        );

        // Safety timeout: stop recording after 10 seconds
        timeoutRef.current = setTimeout(() => {
          if (isRecording) {
            cleanupAudio();
            setIsRecording(false);
          }
        }, 10000);

      } catch (err) {
        console.error('Failed to get mic stream', err);
        setPermissionDenied(true);
        setIsRecording(false);
      }
    }
  };

  const evaluateAndLogSpeechAudio = async (audioBlob: Blob, reference: string) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('file', audioBlob, 'attempt.wav');
      formData.append('reference_text', reference);
      formData.append('time_taken_seconds', '5.0');

      const response = await api.post('/speech/attempt-audio', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      const data = response.data;
      setScore(data.overall_score);
      setFluency(data.fluency_score);
      setConfidence(data.confidence_score);
      if (data.transcription) {
        setRecognizedText(data.transcription);
      }

      if (data.overall_score >= 70.0) {
        speechService.speak("Well done!", 'en');
      } else {
        speechService.speak("Good effort, keep trying!", 'en');
      }
    } catch (err) {
      console.error('Failed to evaluate speech attempt with audio', err);
      setScore(50);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = () => {
    if (!hasRecorded || score === null) return;
    onAnswerSubmit({ 
      recorded: true, 
      status: 'completed',
      transcription: recognizedText,
      overall_score: score,
      fluency_score: fluency,
      confidence_score: confidence
    }, score >= 75.0);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        {question.instruction && (
          <span className="text-[10px] font-black uppercase tracking-wider text-indigo-500 block">
            {question.instruction}
          </span>
        )}
        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-center justify-between">
          <div className="text-left">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider block mb-1">
              Target Sentence:
            </span>
            <h3 className="text-base md:text-lg font-black text-foreground">
              "{question.question || question.prompt_text}"
            </h3>
          </div>
          <button
            onClick={handleListen}
            className="h-10 w-10 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 flex items-center justify-center shrink-0"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-8 bg-slate-500/[0.02] border border-card-border/40 rounded-3xl text-center space-y-6 flex flex-col items-center justify-center">
        
        {/* Pulsing Mic Button */}
        <button
          disabled={isSubmitted || disabled || submitting}
          onClick={toggleRecording}
          className={`h-20 w-20 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isRecording
              ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30'
              : hasRecorded
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
          }`}
        >
          {submitting ? (
            <Loader2 className="w-8 h-8 animate-spin text-white" />
          ) : isRecording ? (
            <Square className="w-8 h-8 fill-current" />
          ) : hasRecorded ? (
            <CheckCircle2 className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </button>

        {/* Live Audio Waveform Visualizer simulation */}
        <div className="space-y-2 w-full">
          {isRecording ? (
            <div className="flex items-center justify-center gap-1.5 h-6">
              {[0.4, 0.9, 0.5, 1, 0.7, 0.3, 0.8].map((scale, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ['8px', `${scale * 24}px`, '8px'] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                  className="w-1.5 bg-red-500 rounded-full"
                />
              ))}
            </div>
          ) : permissionDenied ? (
            <span className="text-xs font-bold text-red-500 block">
              Microphone access denied. Please enable it in browser settings.
            </span>
          ) : (
            <div className="space-y-2">
              <span className="text-xs font-bold text-text-muted block">
                {hasRecorded ? 'Pronunciation recorded successfully!' : 'Tap mic to start speaking'}
              </span>
              {recognizedText && (
                <div className="text-xs p-3 bg-slate-500/5 rounded-xl border border-card-border/30 max-w-md mx-auto">
                  <span className="text-[9px] text-text-muted font-bold block uppercase tracking-wider mb-1">You Said:</span>
                  <p className="font-extrabold italic text-foreground">"{recognizedText}"</p>
                </div>
              )}
              {score !== null && (
                <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto text-[10px] font-black uppercase text-center">
                  <div className="p-2 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                    <span className="text-text-muted block">Accuracy</span>
                    <span className="text-indigo-500 text-sm">{score}%</span>
                  </div>
                  <div className="p-2 bg-purple-500/5 border border-purple-500/10 rounded-xl">
                    <span className="text-text-muted block">Fluency</span>
                    <span className="text-purple-500 text-sm">{fluency}%</span>
                  </div>
                  <div className="p-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                    <span className="text-text-muted block">Confidence</span>
                    <span className="text-emerald-500 text-sm">{confidence}%</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {!isSubmitted && (
        <button
          disabled={!hasRecorded || score === null || disabled || submitting}
          onClick={handleSubmit}
          className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer"
        >
          Complete Speaking Practice
        </button>
      )}
    </div>
  );
}
