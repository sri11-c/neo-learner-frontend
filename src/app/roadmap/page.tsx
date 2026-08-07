'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Lock, CheckCircle2, Play, BookOpen, Clock, 
  HelpCircle, Sparkles, ChevronRight, Compass, Info
} from 'lucide-react';
import Link from 'next/link';

interface RoadmapLesson {
  id: string;
  title: string;
  description: string;
  order: number;
  estimated_minutes: number;
  difficulty: string;
  thumbnail: string | null;
  status: 'completed' | 'current' | 'unlocked' | 'locked';
}

interface RoadmapPath {
  id: string;
  title: string;
  description: string;
  order: number;
  icon: string | null;
  color: string | null;
  is_active: boolean;
  status: 'unlocked' | 'locked';
  lessons: RoadmapLesson[];
}

export default function RoadmapPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [roadmap, setRoadmap] = useState<RoadmapPath[]>([]);
  const [currentLessonId, setCurrentLessonId] = useState<string | null>(null);
  const [tooltipId, setTooltipId] = useState<string | null>(null);

  const fetchRoadmap = async () => {
    try {
      setLoading(true);
      const res = await api.get('/curriculum/roadmap');
      setRoadmap(res.data.paths || []);
      setCurrentLessonId(res.data.current_lesson_id);
    } catch (err) {
      console.error('Failed to load roadmap data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user) {
      fetchRoadmap();
    }
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-semibold text-text-muted mt-2">Loading NeoLearner roadmap...</span>
      </div>
    );
  }

  // Loader spinner helper (fallback for lucide-react if Loader2 has issue)
  function Loader2(props: any) {
    return (
      <svg
        className={`animate-spin ${props.className}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    );
  }



  const handleLessonClick = (lesson: RoadmapLesson, pathStatus: string) => {
    if ((pathStatus === 'locked' || lesson.status === 'locked') && lesson.order !== 1) {
      setTooltipId(lesson.id);
      setTimeout(() => setTooltipId(null), 3000); // hide after 3 seconds
      return;
    }
    router.push(`/learn/${lesson.id}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative pb-16 transition-colors duration-300">
      {/* Dynamic Glowing background shapes */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* Header Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-card-border/40 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard" 
            className="p-2.5 rounded-xl hover:bg-slate-500/5 text-text-muted hover:text-foreground transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-sm md:text-base font-black tracking-tight flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-indigo-500" />
              <span>Syllabus learning roadmap</span>
            </h1>
            <p className="text-[10px] text-text-muted hidden md:block">Master speaking, reading, and listening at your own pace.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">
            Curriculum Path
          </span>
        </div>
      </header>

      {/* Main Roadmap Area */}
      <main className="max-w-4xl mx-auto px-4 md:px-8 pt-8 space-y-12">
        {roadmap.map((path, pathIdx) => {
          const isPathLocked = path.status === 'locked';

          return (
            <section key={path.id} className="relative space-y-6">
              {/* Path Header Card */}
              <div className={`p-6 rounded-3xl border glass-panel relative overflow-hidden transition-all duration-300 ${
                isPathLocked ? 'border-card-border/40 opacity-75' : 'border-indigo-500/20 shadow-md shadow-indigo-500/2'
              }`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg font-black tracking-tight text-foreground">{path.title} Path</h2>
                      
                      {isPathLocked ? (
                        <span className="px-2.5 py-1 rounded-full bg-slate-500/10 text-text-muted text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Locked</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold uppercase tracking-wider">
                          Unlocked
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-muted max-w-xl leading-relaxed">{path.description}</p>
                  </div>

                  {isPathLocked && (
                    <div className="h-10 w-10 rounded-full bg-slate-500/10 flex items-center justify-center text-text-muted shrink-0">
                      <Lock className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </div>

              {/* Connecting Nodes Container */}
              <div className="relative py-8 flex flex-col items-center">
                
                {/* Responsive connecting background path */}
                <div className="absolute top-0 bottom-0 w-1.5 bg-slate-200 dark:bg-slate-800/60 rounded-full overflow-hidden">
                  {!isPathLocked && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: '100%' }}
                      transition={{ duration: 1.5 }}
                      className="w-full bg-indigo-500" 
                    />
                  )}
                </div>

                {/* Staggered Lessons Timeline Nodes */}
                <div className="relative w-full space-y-16">
                  {path.lessons.map((lesson, lessonIdx) => {
                    const isCompleted = lesson.status === 'completed';
                    const isCurrent = lesson.status === 'current';
                    const isLocked = isPathLocked || lesson.status === 'locked';
                    const isUnlocked = lesson.status === 'unlocked' && !isPathLocked;

                    // Staggering alignment class: Left, Center, Right, Center repeating
                    const staggerClass = lessonIdx % 4 === 0 
                      ? 'md:translate-x-[-120px]' 
                      : lessonIdx % 4 === 2 
                        ? 'md:translate-x-[120px]' 
                        : '';

                    return (
                      <div 
                        key={lesson.id} 
                        className={`flex flex-col items-center relative transition-transform duration-300 ${staggerClass}`}
                      >
                        {/* Node Tooltip Alert */}
                        <AnimatePresence>
                          {tooltipId === lesson.id && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: -45, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              className="absolute z-30 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[10px] font-bold shadow-lg flex items-center gap-1 border border-slate-800 pointer-events-none"
                            >
                              <Info className="w-3.5 h-3.5 text-amber-400" />
                              <span>Complete previous lessons first.</span>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Circular Lesson Node */}
                        <div className="relative z-10">
                          <button
                            onClick={() => handleLessonClick(lesson, path.status)}
                            className={`h-16 w-16 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer active:scale-95 ${
                              isCompleted 
                                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20' 
                                : isCurrent 
                                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/40 ring-4 ring-purple-600/30' 
                                  : isLocked
                                    ? 'bg-slate-300 dark:bg-slate-800 text-text-muted opacity-80' 
                                    : 'bg-white dark:bg-slate-900 border-2 border-indigo-500 hover:border-indigo-600 text-indigo-600 dark:text-indigo-400 shadow-md shadow-indigo-500/5'
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-7 h-7" />
                            ) : isLocked ? (
                              <Lock className="w-5 h-5" />
                            ) : isCurrent ? (
                              <motion.div
                                animate={{ scale: [1, 1.15, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                              >
                                <Play className="w-6 h-6 fill-current" />
                              </motion.div>
                            ) : (
                              <span className="font-extrabold text-sm">{lesson.order}</span>
                            )}
                          </button>
                        </div>

                        {/* Node Label Card */}
                        <div 
                          onClick={() => handleLessonClick(lesson, path.status)}
                          className={`mt-3 px-4 py-2.5 rounded-2xl glass-panel border border-card-border/60 text-center max-w-50 cursor-pointer transition-all duration-200 ${
                            isLocked 
                              ? 'opacity-60 bg-slate-100/50 dark:bg-slate-950/30' 
                              : isCurrent
                                ? 'border-purple-500/30 bg-purple-500/5 shadow-sm'
                                : 'hover:border-indigo-500/20'
                          }`}
                        >
                          <div className="font-black text-xs text-foreground truncate">{lesson.title}</div>
                          <div className="text-[10px] text-text-muted mt-0.5 flex items-center justify-center gap-1">
                            <Clock className="w-3 h-3 text-text-muted" />
                            <span>{lesson.estimated_minutes} min</span>
                            <span className="text-text-muted">•</span>
                            <span className="capitalize">{lesson.difficulty.toLowerCase()}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
