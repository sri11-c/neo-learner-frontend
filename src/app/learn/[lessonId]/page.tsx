'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAudio } from '@/hooks/useAudio';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock, Award, BookOpen, CheckCircle2, Volume2, ShieldAlert,
  ChevronRight, ChevronLeft, LogOut, FileText
} from 'lucide-react';

// Reusable custom components
import LearningCard from '@/components/lesson/LearningCard';
import InteractiveGrid from '@/components/lesson/InteractiveGrid';
import TracingCanvas from '@/components/lesson/TracingCanvas';
import VideoPlayer from '@/components/lesson/VideoPlayer';
import PracticeRenderer from '@/components/lesson/PracticeRenderer';
import AssessmentRenderer from '@/components/lesson/AssessmentRenderer';
import CompletionScreen from '@/components/lesson/CompletionScreen';



interface LessonMetadata {
  id: string;
  learning_path_id: string;
  title: string;
  description: string;
  order: number;
  estimated_minutes: number;
  difficulty: string;
  thumbnail: string | null;
  learning_path_name: string;
}

interface LessonContent {
  id: string;
  lesson_id: string;
  section_order: number;
  section_type: string; // e.g. INTRODUCTION, LEARNING_CARDS, INTERACTIVE_GRID, PRACTICE, VIDEO, LISTENING_ACTIVITY, READING_ACTIVITY, INTERACTIVE_ASSESSMENT, SUMMARY
  title: string;
  content: string | null;
  media_url: string | null;
  metadata: any;
}

export default function LessonPlayerPage() {
  const router = useRouter();
  const params = useParams();
  const lessonId = params.lessonId as string;

  const { user, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const { playAudio, isPlaying: audioPlaying, stopAudio } = useAudio();

  // Core state
  const [loading, setLoading] = useState(true);
  const [metadata, setMetadata] = useState<LessonMetadata | null>(null);
  const [sections, setSections] = useState<LessonContent[]>([]);
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(0);
  const [lastViewedSectionOrder, setLastViewedSectionOrder] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  // Practice state tracking
  const [practiceCompleted, setPracticeCompleted] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState<number | null>(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Completion stats display state
  const [showCompletionScreen, setShowCompletionScreen] = useState<boolean>(false);
  const [completionData, setCompletionData] = useState<any>(null);
  const [completing, setCompleting] = useState<boolean>(false);

  // Start tracking active learning duration
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user && lessonId) {
      fetchLessonData();
    }
  }, [user, lessonId]);

  const saveProgress = async (nextSectionOrder: number) => {
    if (!lessonId) return;
    try {
      await api.put('/curriculum/lesson/progress', {
        lesson_id: lessonId,
        current_section: nextSectionOrder,
        last_viewed_section: Math.max(lastViewedSectionOrder, nextSectionOrder),
        resume_position: 0
      });
      setLastViewedSectionOrder(prev => Math.max(prev, nextSectionOrder));
    } catch (err) {
      console.error('Failed to save lesson progress:', err);
    }
  };

  const playBeep = (type: 'correct' | 'incorrect') => {
    if (typeof window === 'undefined') return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.start();
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc.stop(ctx.currentTime + 0.25);c;
      } else {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      console.error("Web Audio beep failed:", e);
    }
  };

  const playAudioFromUrl = async (url: string) => {
    if (!url) return;
    
    // Handle special beep sounds
    if (url.includes('correct.mp3')) {
      playBeep('correct');
      return;
    }
    if (url.includes('incorrect.mp3')) {
      playBeep('incorrect');
      return;
    }

    // Extract text from URL for TTS
    let textToSpeak = "";
    let language = "en-US";
    
    // Check if it's a placeholder S3 URL
    if (url.includes('neolearner-assets.s3.amazonaws.com')) {
      const alphabetMatch = url.match(/alphabet_([a-z0-9])\.mp3/i);
      const vowelMatch = url.match(/vowel_([a-z0-9])\.mp3/i);
      const consonantMatch = url.match(/consonant_([a-z0-9])\.mp3/i);
      
      if (alphabetMatch) {
        textToSpeak = alphabetMatch[1].toUpperCase();
      } else if (vowelMatch) {
        textToSpeak = vowelMatch[1].toUpperCase();
      } else if (consonantMatch) {
        textToSpeak = consonantMatch[1].toUpperCase();
      } else if (url.includes('sample.mp3')) {
        textToSpeak = "Sample audio";
      }
      
      // Generate backend TTS for placeholder URLs
      if (textToSpeak) {
        await playAudio(textToSpeak, language);
        return;
      }
    }
    
    // For real audio files, extract text from filename as fallback
    const filename = url.substring(url.lastIndexOf('/') + 1);
    const cleanText = filename
      .replace('.mp3', '')
      .replace('.wav', '')
      .replace(/_/g, ' ')
      .trim();
    
    // Use backend TTS (will generate MP3 and play it)
    await playAudio(cleanText || "Audio", language);
  };

  const handleFinishLesson = async () => {
    if (!lessonId || completing) return;
    try {
      setCompleting(true);
      const res = await api.post('/progress/completeLesson', {
        lesson_id: lessonId,
        score: assessmentScore !== null ? assessmentScore : 100.0,
        time_spent: timeSpent
      });
      setCompletionData(res.data);
      setShowCompletionScreen(true);
    } catch (err) {
      console.error('Failed to complete lesson:', err);
      router.push('/roadmap');
    } finally {
      setCompleting(false);
    }
  };

  const fetchLessonData = async () => {
    if (!lessonId) return;
    try {
      setLoading(true);
      setError(null);

      const metaRes = await api.get(`/curriculum/lesson/${lessonId}`);
      setMetadata(metaRes.data);

      const contentsRes = await api.get(`/curriculum/lesson/${lessonId}/content`);
      const sortedSections = contentsRes.data || [];
      setSections(sortedSections);

      try {
        const progressRes = await api.get(`/curriculum/lesson/${lessonId}/progress`);
        if (progressRes.data) {
          const progress = progressRes.data;
          setLastViewedSectionOrder(progress.last_viewed_section || 1);
          const matchedIdx = sortedSections.findIndex((s: LessonContent) => s.section_order === progress.last_viewed_section);
          setCurrentSectionIndex(matchedIdx !== -1 ? matchedIdx : 0);
        } else {
          await api.post('/curriculum/lesson/progress', {
            lesson_id: lessonId,
            current_section: 1,
            last_viewed_section: 1,
            resume_position: 0
          });
          setLastViewedSectionOrder(1);
          setCurrentSectionIndex(0);
        }
      } catch (progressErr) {
        console.warn('Could not load progress, default to section 1:', progressErr);
        setCurrentSectionIndex(0);
      }

    } catch (err: any) {
      console.error('Failed to load lesson content:', err);
      if (err.message === 'Network Error' || !err.response) {
        setError('Network Error: Failed to communicate with the server. Please check your connection.');
      } else {
        setError(err.response?.data?.detail || 'Failed to load lesson. Please complete preceding lessons first.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <div className="animate-spin h-8 w-8 text-indigo-600 border-4 border-indigo-600 border-t-transparent rounded-full" />
        <span className="text-xs font-semibold text-text-muted mt-2">Loading lesson player...</span>
      </div>
    );
  }

  if (error || !metadata || sections.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <div className="glass-panel max-w-md w-full p-8 rounded-3xl border border-red-500/10 text-center space-y-4">
          <div className="h-12 w-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-base font-black text-foreground">Access Restricted</h2>
          <p className="text-xs text-text-muted leading-relaxed">{error || "Lesson has no content structured."}</p>
          <div className="pt-2">
            <button
              onClick={() => router.push('/roadmap')}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Back to Roadmap
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Handle completion celebration stage
  if (showCompletionScreen) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 relative">
        <div className="absolute top-0 left-0 w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
        <main className="max-w-md w-full mx-auto glass-panel border border-indigo-500/10 rounded-3xl p-6 md:p-8 shadow-xl">
          <CompletionScreen
            xp={completionData?.xp_earned || 20}
            coins={completionData?.coins_earned || 5}
            accuracy={assessmentScore !== null ? Math.round(assessmentScore) : 100}
            timeSpentSeconds={timeSpent}
            achievementsUnlocked={completionData?.unlocked_achievements?.map((ach: any) => ({
              title: ach.title,
              icon: '🏆'
            })) || []}
            onContinue={() => router.push('/roadmap')}
          />
        </main>
      </div>
    );
  }

  const currentSection = sections[currentSectionIndex];
  const sectionOrder = currentSection.section_order;
  const progressPercent = Math.round((sectionOrder / sections.length) * 100);
  const estMinutesRemaining = Math.max(1, Math.round(((sections.length - sectionOrder) / sections.length) * metadata.estimated_minutes));

  const handleNext = () => {
    if (currentSectionIndex < sections.length - 1) {
      const nextIdx = currentSectionIndex + 1;
      const nextOrder = sections[nextIdx].section_order;
      setCurrentSectionIndex(nextIdx);
      saveProgress(nextOrder);
      // Reset local flags
      setPracticeCompleted(false);
    }
  };

  const handlePrev = () => {
    if (currentSectionIndex > 0) {
      const prevIdx = currentSectionIndex - 1;
      const prevOrder = sections[prevIdx].section_order;
      setCurrentSectionIndex(prevIdx);
      saveProgress(prevOrder);
      // Reset local flags
      setPracticeCompleted(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative pb-16 flex flex-col justify-between transition-colors duration-300">

      <div className="absolute top-0 left-0 w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* Progress Header */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-card-border/40 px-4 md:px-8 py-4 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/roadmap')}
              className="p-2.5 rounded-xl hover:bg-slate-500/5 text-text-muted hover:text-foreground transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4 rotate-180" />
            </button>
            <div>
              <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">
                {metadata.learning_path_name} Course
              </span>
              <h1 className="text-xs md:text-sm font-black text-foreground truncate max-w-50 md:max-w-md">
                {metadata.title}
              </h1>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-[10px] font-bold text-text-muted">
              Section {sectionOrder} of {sections.length}
            </div>
            <div className="text-[9px] font-medium text-text-muted mt-0.5 flex items-center gap-1 justify-end">
              <Clock className="w-2.5 h-2.5" />
              <span>~{estMinutesRemaining} min remaining</span>
            </div>
          </div>
        </div>

        {/* Header Progress Bar */}
        <div className="w-full h-2 rounded-full bg-card-border/40 overflow-hidden relative">
          <motion.div
            className="h-full bg-linear-to-r from-indigo-500 to-purple-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </header>

      {/* Animated Card Content Area */}
      <main className="max-w-2xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.25 }}
            className="glass-panel border border-indigo-500/10 rounded-3xl p-6 md:p-8 shadow-xl shadow-indigo-500/1 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-indigo-500/5 to-transparent rounded-bl-full pointer-events-none" />

            <div className="space-y-6">

              {/* Dynamic tag depending on section type */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">
                  {currentSection.section_type}
                </span>
                <span className="text-[10px] font-extrabold text-text-muted">
                  {currentSection.title}
                </span>
              </div>

              {/* DATA-DRIVEN SWITCH FOR DYNAMIC RENDER */}
              {(() => {
                const meta = currentSection.metadata || {};

                switch (currentSection.section_type) {

                  // 1. INTRODUCTION
                  case 'INTRODUCTION':
                  case 'INTRO':
                    return (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h2 className="text-xl md:text-2xl font-black text-foreground">
                            {metadata.title}
                          </h2>
                          <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                            {currentSection.content}
                          </p>
                        </div>

                        {currentSection.media_url && (
                          <div className="rounded-2xl overflow-hidden aspect-video border border-card-border/40 relative">
                            <img
                              src={currentSection.media_url}
                              alt="Intro illustration"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="p-3 bg-slate-500/2 border border-card-border/40 rounded-xl flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-500" />
                            <div>
                              <span className="text-[9px] text-text-muted block">Duration</span>
                              <span className="text-xs font-black text-foreground">{meta.estimated_minutes || 5} min</span>
                            </div>
                          </div>
                          <div className="p-3 bg-slate-500/2 border border-card-border/40 rounded-xl flex items-center gap-2">
                            <Award className="w-4 h-4 text-amber-500" />
                            <div>
                              <span className="text-[9px] text-text-muted block">Difficulty</span>
                              <span className="text-xs font-black text-foreground capitalize">{meta.difficulty || 'Easy'}</span>
                            </div>
                          </div>
                        </div>

                        {meta.objectives && (
                          <div className="space-y-3 pt-2">
                            <span className="text-[10px] font-black text-text-muted uppercase tracking-wider block">Objectives</span>
                            <ul className="space-y-2">
                              {meta.objectives.map((obj: string, i: number) => (
                                <li key={i} className="flex items-center gap-2 text-xs font-bold text-foreground">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                  <span>{obj}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );

                  // 2. LEARNING_CARDS
                  case 'LEARNING_CARDS':
                  case 'VOCABULARY':
                    const cardsList = meta.cards || [];
                    if (cardsList.length === 0) return <p className="text-xs text-text-muted">No cards found.</p>;
                    return (
                      <LearningCard
                        cards={cardsList}
                        onPlayAudio={playAudio}
                      />
                    );

                  // 3. INTERACTIVE_GRID
                  case 'INTERACTIVE_GRID':
                    const gridItems = meta.items || [];
                    return (
                      <InteractiveGrid
                        items={gridItems}
                        onPlayAudio={playAudio}
                      />
                    );

                  // 4. PRACTICE
                  case 'PRACTICE':
                    if (meta.type === 'tracing') {
                      const tracingItems = (meta.items || [
                        {
                          symbol: meta.symbol || 'A',
                          lowercaseSymbol: meta.lowercase_symbol,
                          target_points: meta.target_points || [],
                          pronunciation: meta.pronunciation,
                          audio: meta.audio || meta.audio_url
                        }
                      ]).map((item: any) => ({
                        symbol: item.symbol,
                        lowercaseSymbol: item.lowercaseSymbol || item.lowercase_symbol,
                        target_points: item.target_points || item.strokePaths || [],
                        pronunciation: item.pronunciation,
                        audio: item.audio || item.audio_url
                      }));

                      return (
                        <TracingCanvas
                          items={tracingItems}
                          successThreshold={meta.success_threshold || 75}
                          lessonId={lessonId}
                          onSuccess={() => setPracticeCompleted(true)}
                        />
                      );
                    }
                    return (
                      <PracticeRenderer
                        config={{
                          type: meta.type || 'matching',
                          prompt: meta.prompt || 'Complete matching pairs:',
                          pairs: meta.pairs,
                          choices: meta.choices,
                          sentence: meta.sentence,
                          correct_answer: meta.correct_answer,
                          shuffled_words: meta.shuffled_words,
                          ordered_words: meta.ordered_words
                        }}
                        onPlayAudio={playAudio}
                        onSuccess={() => setPracticeCompleted(true)}
                      />
                    );

                  // 5. VIDEO
                  case 'VIDEO':
                    return (
                      <VideoPlayer
                        url={currentSection.media_url || ''}
                        caption={currentSection.content || ''}
                        transcription={meta.transcription}
                      />
                    );

                  // 6. LISTENING_ACTIVITY
                  case 'LISTENING_ACTIVITY':
                    return (
                      <div className="space-y-6">
                        <div className="text-center space-y-1">
                          <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Listening Activity</span>
                          <h2 className="text-lg font-black text-foreground">{meta.prompt || 'Listen carefully and select:'}</h2>
                        </div>

                        <div className="flex justify-center py-4">
                          <button
                            onClick={() => playAudio(meta.audio_url || '')}
                            className={`h-16 w-16 rounded-full flex items-center justify-center transition-all cursor-pointer ${audioPlaying
                                ? 'bg-purple-600 text-white animate-pulse'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
                              }`}
                          >
                            <Volume2 className="w-6 h-6" />
                          </button>
                        </div>

                        {meta.choices && (
                          <div className="grid grid-cols-1 gap-2">
                            {meta.choices.map((choice: string) => (
                              <button
                                key={choice}
                                onClick={() => {
                                  if (choice === meta.correct_answer) {
                                    setPracticeCompleted(true);
                                    playAudio('https://neolearner-assets.s3.amazonaws.com/audio/correct.mp3');
                                  } else {
                                    playAudio('https://neolearner-assets.s3.amazonaws.com/audio/incorrect.mp3');
                                  }
                                }}
                                className="w-full p-4 rounded-2xl border border-card-border/40 hover:border-indigo-500/20 text-xs font-black cursor-pointer bg-slate-500/2"
                              >
                                {choice}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );

                  // 7. READING_ACTIVITY
                  case 'READING_ACTIVITY':
                    const readingCards = meta.cards || [];
                    return (
                      <div className="space-y-6">
                        <div className="text-center space-y-1">
                          <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Reading Activity</span>
                          <h2 className="text-lg font-black text-foreground">Tap and Read Aloud</h2>
                        </div>

                        {readingCards.map((rc: any, idx: number) => (
                          <div key={idx} className="p-6 bg-slate-500/2 border border-card-border/40 rounded-3xl space-y-4">
                            {rc.image_url && (
                              <div className="rounded-2xl overflow-hidden max-h-48 border border-card-border/60">
                                <img src={rc.image_url} alt="Reading card" className="w-full h-full object-cover" />
                              </div>
                            )}
                            <div className="flex items-center justify-between gap-4">
                              <span className="text-sm font-bold text-foreground">{rc.text}</span>
                              <button
                                onClick={() => playAudio(rc.audio_url)}
                                className="h-10 w-10 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 flex items-center justify-center animate-pulse"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    );

                  // 8. INTERACTIVE_ASSESSMENT
                  case 'INTERACTIVE_ASSESSMENT':
                    const quizQuestions = meta.questions || [];
                    return (
                      <AssessmentRenderer
                        questions={quizQuestions}
                        onCompleted={(correctCount) => {
                          const score = (correctCount / quizQuestions.length) * 100;
                          setAssessmentScore(score);
                          setPracticeCompleted(true);
                        }}
                      />
                    );

                  // 9. SUMMARY
                  case 'SUMMARY':
                    const takeaways = meta.takeaways || [];
                    const vocabs = meta.vocabulary_learned || [];
                    const grammarRules = meta.grammar_learned || [];
                    return (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h2 className="text-xl font-black text-foreground">Summary & Key Takeaways</h2>
                          <p className="text-xs text-text-muted">{currentSection.content}</p>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 bg-slate-500/2 border border-card-border/40 rounded-xl space-y-2 text-xs">
                            <span className="font-black text-foreground uppercase tracking-wider text-[9px] block">Key Learnings</span>
                            <ul className="space-y-1 text-text-muted">
                              {takeaways.map((t: string, idx: number) => (
                                <li key={idx} className="flex items-center gap-2">
                                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                                  <span>{t}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="p-4 bg-slate-500/2 border border-card-border/40 rounded-xl space-y-1.5">
                              <span className="font-black text-foreground uppercase tracking-wider text-[9px] block">Words Acquired</span>
                              <div className="flex flex-wrap gap-1">
                                {vocabs.map((v: string, idx: number) => (
                                  <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
                                    {v}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="p-4 bg-slate-500/2 border border-card-border/40 rounded-xl space-y-1.5">
                              <span className="font-black text-foreground uppercase tracking-wider text-[9px] block">Grammar Rules</span>
                              <div className="flex flex-wrap gap-1">
                                {grammarRules.map((g: string, idx: number) => (
                                  <span key={idx} className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold">
                                    {g}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {meta.whats_next && (
                          <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl space-y-1">
                            <span className="text-[9px] font-black text-indigo-500 uppercase block tracking-wider">What's Next</span>
                            <span className="text-xs text-foreground font-bold block">{meta.whats_next}</span>
                          </div>
                        )}
                      </div>
                    );

                  default:
                    return <p className="text-xs text-text-muted">Section type unknown.</p>;
                }
              })()}

            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Lesson Navigation Footer Controller */}
      <footer className="sticky bottom-0 z-40 w-full glass-panel border-t border-card-border/40 px-4 md:px-8 py-4 flex items-center justify-between gap-4">

        {/* Previous Button */}
        <button
          disabled={currentSectionIndex === 0}
          onClick={handlePrev}
          className="px-5 py-3 rounded-2xl border border-card-border/60 hover:bg-slate-500/5 text-text-muted hover:text-foreground font-bold text-xs uppercase tracking-wider flex items-center gap-1 transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Exit Button */}
        <button
          onClick={() => router.push('/roadmap')}
          className="px-4 py-3 rounded-2xl hover:bg-slate-500/5 text-text-muted hover:text-red-500 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          Exit Lesson
        </button>

        {/* Continue Button */}
        {currentSectionIndex === sections.length - 1 ? (
          <button
            onClick={handleFinishLesson}
            disabled={completing}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1 cursor-pointer"
          >
            <span>{completing ? 'Completing...' : 'Finish & Exit'}</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1 cursor-pointer"
          >
            <span>Continue</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

      </footer>
    </div>
  );
}
