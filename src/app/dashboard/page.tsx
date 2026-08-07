'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api';
import { 
  Loader2, Flame, Award, BookOpen, LogOut, Settings, Play, Lock, 
  CheckCircle2, Shield, User, Compass, BarChart2, FolderOpen, 
  Sparkles, Sun, Moon, Calendar, Zap, MessageSquare, GraduationCap,
  Coins, Trophy, Clock, Star, RefreshCw
} from 'lucide-react';
import Link from 'next/link';

interface DailyRecommendation {
  lesson_id: string;
  lesson_title: string;
  recommendation_type: string;
  reason: string;
  confidence_score: number;
  weak_skills: string[];
  strong_skills: string[];
  focus_area: string;
  daily_goal: string;
  estimated_minutes: number;
  difficulty_adjustment: string;
}

interface DashboardSummary {
  full_name: string;
  current_level: string;
  target_language: string;
  native_language: string;
  daily_streak: number;
  longest_streak: number;
  progress_percentage: number;
  completed_lessons: number;
  total_lessons: number;
  upcoming_lesson_id: string | null;
  upcoming_lesson_title: string | null;
  proficiency_score: number;
  achievements: any[];
  
  // Phase 4 metrics
  current_xp: number;
  xp_needed_next_level: number;
  current_coins: number;
  lifetime_coins: number;
  coins_earned_today: number;
  daily_goal_completed: boolean;
  weekly_goal_completed: boolean;
  total_study_time_minutes: number;
  recent_activity: any[];
  learning_roadmap: any[];
  current_learning_path: string | null;
  ai_recommendation: any | null;
  streak_freezes_count?: number;
}

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { speakText, t, setUiLanguage, uiLanguage, languages, nativeLanguage, targetLanguage, setLanguagesFromProfile } = useLanguage();
  const router = useRouter();

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [curriculum, setCurriculum] = useState<any[]>([]);
  const [roadmapData, setRoadmapData] = useState<any>(null);
  const [dailyRecommendation, setDailyRecommendation] = useState<DailyRecommendation | null>(null);
  const [loadingRecommendation, setLoadingRecommendation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  const fetchDashboardData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const summaryRes = await api.get('/progress/dashboard-summary');
      setSummary(summaryRes.data);

      // Fetch daily recommendation
      try {
        const recRes = await api.get('/recommendations/daily');
        setDailyRecommendation(recRes.data);
      } catch (recError) {
        console.error('Failed to load recommendation', recError);
      }

      const roadmapRes = await api.get('/curriculum/roadmap');
      setRoadmapData(roadmapRes.data);

      const coursesRes = await api.get('/curriculum/courses');
      const targetLangId = user?.profile?.target_language_id;
      const activeCourse = coursesRes.data.find((c: any) => c.language_id === targetLangId) || coursesRes.data[0];

      if (activeCourse) {
        const unitsRes = await api.get(`/curriculum/courses/${activeCourse.id}/units`);
        const units = unitsRes.data;
        
        const unitsWithLessons = await Promise.all(units.map(async (unit: any) => {
          const lessonsRes = await api.get(`/curriculum/units/${unit.id}/lessons`);
          return { ...unit, lessons: lessonsRes.data };
        }));
        
        setCurriculum(unitsWithLessons);
      }
    } catch (error) {
      console.error('Failed to load dashboard data', error);
    } finally {
      setLoading(false);
    }
  };

  const regenerateRecommendation = async () => {
    setLoadingRecommendation(true);
    try {
      const recRes = await api.post('/recommendations/regenerate');
      setDailyRecommendation(recRes.data);
    } catch (error) {
      console.error('Failed to regenerate recommendation', error);
    } finally {
      setLoadingRecommendation(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
    if (typeof window !== 'undefined') {
      setIsDark(document.documentElement.classList.contains('dark'));
    }
  }, [user]);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('neo_theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('neo_theme', 'dark');
      setIsDark(true);
    }
  };

  if (authLoading || (user && loading)) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-semibold text-text-muted mt-2">Loading NeoLearner workspace...</span>
      </div>
    );
  }

  if (!user || !summary) {
    return null;
  }

  const getAdaptiveTimeline = () => {
    return curriculum.map((unit) => ({
      id: unit.id,
      title: unit.title,
      description: unit.description || 'Practice units to improve your target language skills.',
      lessons: (unit.lessons || []).map((l: any) => ({
        id: l.id,
        title: l.title,
        description: l.description || 'Practice your reading, writing and grammar skills.',
        lesson_type: l.lesson_type || 'reading'
      }))
    }));
  };

  const displayTimeline = getAdaptiveTimeline();
  
  // Roadmap Engine helpers (Phase 4A)
  const roadmapPaths = roadmapData?.paths || [];
  const flatRoadmapLessons = roadmapPaths.flatMap((p: any) => p.lessons || []) || [];
  const currentRoadmapLesson = flatRoadmapLessons.find((l: any) => l.status === 'current') || flatRoadmapLessons.find((l: any) => l.status === 'unlocked') || flatRoadmapLessons[0];
  const currentRoadmapLessonIndex = flatRoadmapLessons.findIndex((l: any) => l.id === currentRoadmapLesson?.id);
  const nextRoadmapLesson = currentRoadmapLessonIndex !== -1 && currentRoadmapLessonIndex + 1 < flatRoadmapLessons.length 
    ? flatRoadmapLessons[currentRoadmapLessonIndex + 1] 
    : null;
  const currentRoadmapPath = roadmapPaths.find((p: any) => p.lessons.some((l: any) => l.id === currentRoadmapLesson?.id)) || roadmapPaths[0];
  const completedRoadmapLessonsCount = flatRoadmapLessons.filter((l: any) => l.status === 'completed').length;
  const totalRoadmapLessonsCount = flatRoadmapLessons.length || 30;

  const nextLesson = currentRoadmapLesson;

  const triggerAIAssistant = () => {
    const orb = document.querySelector('.fixed.bottom-6.right-6') as HTMLElement;
    if (orb) {
      orb.click();
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex transition-colors duration-300 relative">
      
      {/* Background soft glowing lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="hidden md:flex flex-col w-64 bg-background/50 backdrop-blur-md border-r border-card-border/60 p-6 space-y-8 z-20 shrink-0 sticky top-0 h-screen justify-between">
        <div className="space-y-8">
          {/* Logo Branding */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/10">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
              NeoLearner
            </span>
          </div>

          {/* Nav List */}
          <nav className="space-y-1">
            <Link 
              href="/dashboard" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold text-xs transition-colors"
            >
              <BarChart2 className="w-4 h-4" />
              <span>{t('nav.dashboard')}</span>
            </Link>

            <Link 
              href="/roadmap" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-500/5 text-text-muted font-medium text-xs transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Roadmap Pathway</span>
            </Link>

            <Link 
              href="/recommendations" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-500/5 text-text-muted font-medium text-xs transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Recommendations</span>
            </Link>

            <Link 
              href="/assessment" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-500/5 text-text-muted font-medium text-xs transition-colors"
            >
              <Award className="w-4 h-4" />
              <span>{t('nav.assessments')}</span>
            </Link>

            <button 
              onClick={triggerAIAssistant}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-500/5 text-text-muted font-medium text-xs transition-colors text-left cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-indigo-500 animate-pulse" />
              <span>{t('nav.ai_assistant')}</span>
            </button>

            <Link 
              href="/profile-setup" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-500/5 text-text-muted font-medium text-xs transition-colors"
            >
              <User className="w-4 h-4" />
              <span>{t('nav.profile')}</span>
            </Link>
          </nav>
        </div>

        {/* User logout footer */}
        <div className="space-y-4 pt-6 border-t border-card-border/10">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-bold text-xs">
              {summary.full_name?.charAt(0) || ''}
            </div>
            <div className="overflow-hidden">
              <span className="block font-bold text-[11px] truncate">{summary.full_name || ''}</span>
              <span className="block text-[9px] text-text-muted capitalize">{user.role || ''}</span>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full py-2.5 rounded-xl border border-card-border hover:bg-rose-500/10 hover:text-rose-600 transition-colors text-[10px] font-bold flex items-center justify-center gap-2 text-text-muted cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('nav.logout')}</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="bg-background/50 backdrop-blur-md border-b border-card-border/10 px-6 py-4 sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base tracking-tight text-foreground md:block hidden">
              Workspace Dashboard
            </h1>
            {user.role === 'admin' && (
              <Link 
                href="/admin" 
                className="inline-flex items-center gap-1.5 text-[9px] font-bold text-teal-600 bg-teal-500/10 px-2 py-1 rounded-lg border border-teal-500/20"
              >
                <Shield className="h-3 w-3" />
                Admin Panel
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Language Selector Dropdowns */}
            <div className="flex items-center gap-2 md:gap-3 bg-card-bg/40 border border-card-border/50 rounded-2xl p-1.5 px-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-black uppercase text-text-muted tracking-wider hidden sm:inline">Native:</span>
                <select
                  value={nativeLanguage?.id || ''}
                  onChange={(e) => setLanguagesFromProfile(e.target.value, targetLanguage?.id || '')}
                  className="bg-transparent font-extrabold text-[10px] text-foreground outline-none cursor-pointer focus:ring-0"
                >
                  <option value="" disabled>Select Native</option>
                  {languages.map((lang) => (
                    <option key={lang.id} value={lang.id} className="text-foreground bg-background">
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-[1px] h-4 bg-card-border/40" />

              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-black uppercase text-text-muted tracking-wider hidden sm:inline">Target:</span>
                <select
                  value={targetLanguage?.id || ''}
                  onChange={(e) => setLanguagesFromProfile(nativeLanguage?.id || '', e.target.value)}
                  className="bg-transparent font-extrabold text-[10px] text-foreground outline-none cursor-pointer focus:ring-0"
                >
                  <option value="" disabled>Select Target</option>
                  {languages.map((lang) => (
                    <option key={lang.id} value={lang.id} className="text-foreground bg-background">
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 transition-all text-text-muted cursor-pointer active:scale-95"
                title="Toggle theme"
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>

              <button
                onClick={logout}
                className="p-2.5 rounded-xl border border-card-border hover:bg-rose-500/10 hover:text-rose-600 transition-colors text-text-muted md:hidden block cursor-pointer active:scale-95"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Panel Area */}
        <main className="flex-1 p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-y-auto no-scrollbar">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8 text-left">
            
            {/* Welcome banner */}
            <div className="glass-panel rounded-3xl p-6 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-card-border/60">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-black text-xl">
                  {summary.full_name?.charAt(0) || ''}
                </div>
                <div>
                  <h2 className="text-xl font-black">{t('dashboard.welcome_user')}, {summary.full_name || ''}!</h2>
                  <p className="text-xs text-text-muted mt-0.5">
                    Native: {summary.native_language || 'Not Set'} &bull; Target: {summary.target_language || 'Not Set'}
                  </p>
                </div>
              </div>

              {summary.current_level === 'Diagnostic Not Taken' ? (
                <Link 
                  href="/assessment" 
                  className="px-4 py-2 bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 active:scale-95 transition-all"
                >
                  {t('onboarding.take_assessment')}
                </Link>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl flex items-center gap-2">
                    <Coins className="w-4 h-4 shrink-0 animate-bounce" />
                    <span className="text-xs font-extrabold">{summary.current_coins} Coins</span>
                  </div>
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 rounded-xl flex items-center gap-2">
                    <Star className="w-4 h-4 shrink-0 fill-indigo-500/10" />
                    <span className="text-xs font-extrabold">{summary.current_xp} XP</span>
                  </div>
                </div>
              )}
            </div>

            {/* Level XP Progress Bar */}
            <div className="glass-panel rounded-3xl p-6 space-y-3 border border-card-border/60">
              <div className="flex justify-between items-center text-xs font-extrabold">
                <span className="text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  Level {Math.floor(summary.current_xp / 100) + 1}
                </span>
                <span className="text-text-muted">
                  {summary.xp_needed_next_level} XP to next level
                </span>
              </div>
              <div className="w-full bg-slate-500/10 h-3 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                  style={{ width: `${summary.current_xp % 100}%` }}
                />
              </div>
            </div>

            {/* Enhanced AI Recommendation Card */}
            {dailyRecommendation && (
              <div className="glass-panel rounded-3xl p-6 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-indigo-500/5 border border-indigo-500/20 relative overflow-hidden">
                <div className="space-y-5">
                  {/* Header with Icon and Type */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Sparkles className="w-4 h-4 fill-current animate-pulse" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
                          AI Personalized Recommendation
                        </span>
                        <span className="text-[9px] text-text-muted block mt-0.5">
                          {dailyRecommendation.recommendation_type.replace(/_/g, ' ').toUpperCase()} • Confidence: {(dailyRecommendation.confidence_score * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={regenerateRecommendation}
                      disabled={loadingRecommendation}
                      className="p-2 rounded-lg hover:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 transition-colors disabled:opacity-50"
                      title="Regenerate recommendation"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingRecommendation ? 'animate-spin' : ''}`} />
                    </button>
                  </div>

                  {/* Main Lesson Recommendation */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-black text-foreground flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-500" />
                      {dailyRecommendation.lesson_title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {dailyRecommendation.reason}
                    </p>
                  </div>

                  {/* Skills Analysis */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Weak Skills */}
                    {dailyRecommendation.weak_skills && dailyRecommendation.weak_skills.length > 0 && (
                      <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-xl">
                        <div className="text-[9px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-2">
                          Focus Areas
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {dailyRecommendation.weak_skills.map((skill, idx) => (
                            <span 
                              key={idx}
                              className="px-2 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-bold rounded-lg"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Strong Skills */}
                    {dailyRecommendation.strong_skills && dailyRecommendation.strong_skills.length > 0 && (
                      <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                        <div className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">
                          Your Strengths
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {dailyRecommendation.strong_skills.map((skill, idx) => (
                            <span 
                              key={idx}
                              className="px-2 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded-lg"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Daily Goal and Metrics */}
                  <div className="p-4 bg-background/50 rounded-xl space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 mt-0.5">
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[9px] font-bold text-text-muted uppercase tracking-wider mb-1">
                          Today's Goal
                        </div>
                        <p className="text-xs font-bold text-foreground">
                          {dailyRecommendation.daily_goal}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-indigo-500" />
                        <span className="font-bold text-text-muted">
                          Est. {dailyRecommendation.estimated_minutes} mins
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BarChart2 className="w-3.5 h-3.5 text-purple-500" />
                        <span className="font-bold text-text-muted capitalize">
                          Difficulty: {dailyRecommendation.difficulty_adjustment}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => router.push(`/learn/${dailyRecommendation.lesson_id}`)}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs uppercase shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Start Learning Now</span>
                  </button>
                </div>
              </div>
            )}

            {/* Continue Learning / Upcoming Lesson Card Node */}
            <div className="glass-panel rounded-3xl p-6 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-l-indigo-600 border-y border-r border-card-border/60">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
                  {t('dashboard.continue_learning')}
                </span>
                <h3 className="text-base font-black text-foreground">
                  {nextLesson?.title || t('dashboard.upcoming_lesson')}
                </h3>
                <p className="text-xs text-text-muted max-w-sm">
                  {nextLesson?.description || "Resume your personalized track based on your adaptive difficulty level."}
                </p>
              </div>

              {nextLesson ? (
                <button
                  onClick={() => router.push(`/learn/${nextLesson.id}`)}
                  className="px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/10 flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume Lesson</span>
                </button>
              ) : (
                <Link
                  href="/assessment"
                  className="px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5 active:scale-95 transition-all shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Take Placement Test</span>
                </Link>
              )}
            </div>

            {/* Syllabus Roadmap Preview */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-black tracking-tight">Learning Roadmap Preview</h3>
                <Link 
                  href="/roadmap" 
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>View Full Roadmap</span>
                  <Compass className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div 
                onClick={() => router.push('/roadmap')}
                className="p-6 bg-card-bg/40 border border-card-border/60 hover:border-indigo-500/20 rounded-3xl cursor-pointer transition-all hover:scale-[1.01] glass-panel relative overflow-hidden flex flex-col md:flex-row items-stretch justify-between gap-6"
              >
                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">
                      Current Path: {currentRoadmapPath?.title || currentRoadmapPath?.name || 'Beginner'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider">
                      {completedRoadmapLessonsCount} / {totalRoadmapLessonsCount} Lessons Completed
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-text-muted">Current Lesson:</div>
                    <div className="font-black text-lg text-foreground flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-500" />
                      <span>{currentRoadmapLesson?.title || 'No active lesson'}</span>
                    </div>
                  </div>

                  {nextRoadmapLesson && (
                    <div className="space-y-1">
                      <div className="text-[10px] text-text-muted">Next up:</div>
                      <div className="text-xs font-bold text-text-muted flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-text-muted" />
                        <span>{nextRoadmapLesson.title}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between items-end md:w-48 shrink-0 self-stretch">
                  <div className="w-full text-right hidden md:block">
                    <span className="text-[10px] font-black text-text-muted uppercase">Progress</span>
                  </div>
                  
                  <div className="w-full space-y-2 mt-4 md:mt-0">
                    <div className="flex justify-between items-center text-[10px] font-bold text-text-muted">
                      <span>Curriculum Completion</span>
                      <span>{Math.round((completedRoadmapLessonsCount / (totalRoadmapLessonsCount || 30)) * 100)}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-card-border/40 overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full" 
                        style={{ width: `${(completedRoadmapLessonsCount / (totalRoadmapLessonsCount || 30)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Completed Activities Log */}
            {summary.recent_activity && summary.recent_activity.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="text-base font-black tracking-tight">Recent Study Sessions</h3>
                <div className="grid gap-2.5">
                  {summary.recent_activity.map((act: any, idx: number) => (
                    <div 
                      key={idx}
                      className="p-4 bg-slate-500/[0.02] border border-card-border/40 rounded-2xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <div>
                          <span className="font-bold text-foreground block">{act.lesson_title}</span>
                          <span className="text-[10px] text-text-muted block mt-0.5">
                            Completed: {new Date(act.completed_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-[10px] font-extrabold">
                        <span className="text-indigo-500">+{act.xp_earned} XP</span>
                        <span className="text-amber-500">+{act.coins_earned} Coins</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Side Stats Column */}
          <div className="space-y-6">
            
            {/* Daily Streak Card */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col gap-4 border border-card-border/60">
              <div className="flex items-center justify-between">
                <div className="space-y-1 text-left">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                    {t('dashboard.streak')}
                  </span>
                  <span className="text-xl font-black text-foreground block">
                    {summary.daily_streak} Days
                  </span>
                  <span className="text-[9px] font-bold text-text-muted block">
                    Longest Streak: {summary.longest_streak} days
                  </span>
                </div>
                <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Flame className="w-6 h-6 animate-pulse" />
                </div>
              </div>
              <div className="border-t border-card-border/20 pt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-bold text-text-muted">
                  <span>Streak Freezes:</span>
                  <span className="text-foreground font-black">{summary.streak_freezes_count || 0} active</span>
                </div>
                <button
                  onClick={async () => {
                    try {
                      const res = await api.post('/progress/store/purchase/streak-freeze');
                      alert(res.data.message);
                      fetchDashboardData();
                    } catch (err: any) {
                      alert(err.response?.data?.detail || "Failed to purchase streak freeze.");
                    }
                  }}
                  className="w-full py-2 bg-gradient-to-tr from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-[10px] rounded-xl tracking-wider uppercase transition-all duration-300 shadow-md shadow-orange-500/10 active:scale-95 cursor-pointer"
                >
                  Buy Streak Freeze (50 Coins)
                </button>
              </div>
            </div>

            {/* Current Path Identifier Card */}
            <div className="glass-panel rounded-3xl p-6 flex items-center justify-between border border-card-border/60">
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                  Active Learning Path
                </span>
                <span className="text-sm font-black text-indigo-600 dark:text-indigo-400 block truncate max-w-[150px]">
                  {summary.current_learning_path || 'None'}
                </span>
                <span className="text-[9px] font-bold text-text-muted block">
                  Proficiency level: {summary.current_level}
                </span>
              </div>
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Award className="w-6 h-6" />
              </div>
            </div>

            {/* Study Time Panel */}
            <div className="glass-panel rounded-3xl p-6 flex items-center justify-between border border-card-border/60">
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                  Study Session Time
                </span>
                <span className="text-xl font-black text-foreground block">
                  {summary.total_study_time_minutes} Mins
                </span>
                <span className="text-[9px] font-bold text-text-muted block">
                  Total learning duration
                </span>
              </div>
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <Clock className="w-6 h-6" />
              </div>
            </div>

            {/* Daily & Weekly Goal Tracker Card */}
            <div className="glass-panel rounded-3xl p-6 space-y-4 border border-card-border/60 text-left">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-text-muted">
                Learning Goals
              </h3>
              
              <div className="space-y-3">
                {/* Daily Goal */}
                <div className="flex items-center justify-between p-3.5 bg-slate-500/[0.03] border border-card-border/40 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-white ${
                      summary.daily_goal_completed ? 'bg-emerald-500' : 'bg-slate-500/10 text-text-muted'
                    }`}>
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs">Daily Goal (50 XP)</span>
                      <span className="block text-[9px] text-text-muted mt-0.5">Earn XP by finishing lessons</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-extrabold text-text-muted">
                    {summary.daily_goal_completed ? "Done" : "Pending"}
                  </span>
                </div>

                {/* Weekly Goal */}
                <div className="flex items-center justify-between p-3.5 bg-slate-500/[0.03] border border-card-border/40 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-white ${
                      summary.weekly_goal_completed ? 'bg-indigo-600' : 'bg-slate-500/10 text-text-muted'
                    }`}>
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs">Weekly Goal (250 XP)</span>
                      <span className="block text-[9px] text-text-muted mt-0.5">Maintain streak this week</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-extrabold text-text-muted">
                    {summary.weekly_goal_completed ? "Done" : "Pending"}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress percentage panel */}
            <div className="glass-panel rounded-3xl p-6 space-y-4 border border-card-border/60 text-left">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-text-muted">
                Syllabus Progress
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-text-muted">
                  <span>Lessons</span>
                  <span>{summary.completed_lessons} / {summary.total_lessons}</span>
                </div>
                <div className="w-full bg-slate-500/10 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 h-full transition-all duration-500"
                    style={{ width: `${summary.progress_percentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Achievements Collection Cabinet */}
            <div className="glass-panel rounded-3xl p-6 space-y-4 border border-card-border/60 text-left">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-text-muted flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-500 animate-bounce" />
                Badges Cabinet
              </h3>

              {(summary.achievements || []).length === 0 ? (
                <p className="text-[10px] text-text-muted leading-relaxed text-center py-6">
                  {t('dashboard.no_achievements')}
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {(summary.achievements || []).map((ach) => {
                    const isLessons = ach.badge_key?.startsWith('badge_lessons_');
                    const isStreak = ach.badge_key?.startsWith('badge_streak_');
                    const isMaster = ach.badge_key?.startsWith('badge_vocab_') || ach.badge_key?.startsWith('badge_grammar_');

                    let badgeColor = "bg-rose-500/10 text-rose-500 border-rose-500/10";
                    let BadgeIcon = Flame;

                    if (isLessons) {
                      badgeColor = "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/10";
                      BadgeIcon = BookOpen;
                    } else if (isStreak) {
                      badgeColor = "bg-amber-500/10 text-amber-500 border-amber-500/10";
                      BadgeIcon = Flame;
                    } else if (isMaster) {
                      badgeColor = "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/10";
                      BadgeIcon = Sparkles;
                    }

                    return (
                      <div
                        key={ach.id}
                        title={`${ach.title}: ${ach.description}`}
                        className="p-2.5 rounded-2xl bg-background border border-card-border text-center flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 cursor-pointer"
                      >
                        <div className={`h-9 w-9 rounded-full mb-2 flex items-center justify-center ${badgeColor}`}>
                          <BadgeIcon className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-[9px] font-bold truncate w-full">{ach.title}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

        </main>
      </div>

    </div>
  );
}
