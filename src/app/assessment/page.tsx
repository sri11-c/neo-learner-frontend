'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api';
import { Sparkles, Volume2, Loader2, Play, GraduationCap, Brain } from 'lucide-react';

export default function AssessmentPage() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const { speakText, t } = useLanguage();
  const router = useRouter();

  const [assessment, setAssessment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [skipping, setSkipping] = useState(false);

  useEffect(() => {
    const fetchDiagnosticDetails = async () => {
      if (!user) return;
      try {
        const response = await api.get('/assessments/diagnostic-intro');
        setAssessment(response.data);
      } catch (error) {
        console.error('Failed to load assessment details', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchDiagnosticDetails();
    }
  }, [user]);

  const speakIntroduction = () => {
    speakText("Welcome! We will now play a short placement test to find your reading level. The helper bot will guide you through simple and advanced questions. Take your time, do not worry!");
  };

  const handleStart = async () => {
    if (!assessment) return;
    setStarting(true);
    try {
      const response = await api.post('/assessments/attempts', {
        assessment_id: assessment.id
      });
      const attempt = response.data;
      console.log("[DEBUG] POST /assessments/attempts response.data:", JSON.stringify(attempt));
      console.log("Navigating to: /assessment/" + (attempt?.id || attempt?.attempt_id || attempt?.assessment_attempt_id || attempt?.assessment_id || "undefined"));
      router.push(`/assessment/${attempt.id}`);
    } catch (error) {
      console.error('Failed to start assessment attempt', error);
    } finally {
      setStarting(false);
    }
  };

  const handleSkip = async () => {
    setSkipping(true);
    try {
      const res = await api.post('/assessments/skip');
      if (refreshUser) await refreshUser();
      const targetRoute = res.data?.redirect || '/dashboard';
      router.push(targetRoute);
    } catch (error) {
      console.error('Failed to skip assessment:', error);
      router.push('/dashboard');
    } finally {
      setSkipping(false);
    }
  };

  if (authLoading || (user && loading)) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-semibold text-text-muted mt-2">Loading placement tests...</span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Background glow lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <header className="max-w-2xl mx-auto w-full flex items-center justify-between py-4 z-10">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            NeoLearner
          </span>
        </div>
        <button
          onClick={speakIntroduction}
          className="p-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-indigo-600 dark:text-indigo-400 cursor-pointer active:scale-95 transition-all shadow-sm"
          title="Hear guidelines"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </header>

      <main className="max-w-2xl mx-auto w-full flex items-center justify-center py-6 z-10">
        <div className="w-full glass-panel rounded-3xl p-8 text-center space-y-8 shadow-xl">
          
          {/* Visual icon */}
          <div className="inline-flex h-20 w-20 rounded-3xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 items-center justify-center shadow-md border border-indigo-500/20">
            <Brain className="w-10 h-10 animate-pulse" />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t('onboarding.assessment_title')}</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight leading-tight">
              {t('onboarding.assessment_title')}
            </h1>
            <p className="text-xs md:text-sm text-text-muted max-w-md mx-auto leading-relaxed">
              {t('onboarding.assessment_desc')}
            </p>
          </div>

          {/* Tips List */}
          <div className="bg-slate-500/5 border border-card-border rounded-2xl p-6 text-left space-y-4 max-w-md mx-auto">
            <div className="flex gap-3 items-start">
              <div className="h-7 w-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs">Audio Assistant Guides</h4>
                <p className="text-[10px] text-text-muted mt-0.5">Click speaker symbols inside tests to read questions aloud.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="h-7 w-7 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                <Brain className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs">Dynamic Roadmaps</h4>
                <p className="text-[10px] text-text-muted mt-0.5">Difficulty scales up or down dynamically depending on your answers.</p>
              </div>
            </div>
          </div>

          {/* Controls button actions */}
          <div className="pt-4 max-w-sm mx-auto flex flex-col gap-3">
            <button
              onClick={handleStart}
              disabled={starting || skipping}
              className="w-full py-3.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {starting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>{t('onboarding.take_assessment')}</span>
                </>
              )}
            </button>

            <button
              onClick={handleSkip}
              disabled={starting || skipping}
              className="w-full py-3 rounded-2xl border border-card-border hover:bg-slate-500/5 text-text-muted font-bold text-xs transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {skipping ? (
                <Loader2 className="h-4 w-4 animate-spin mx-auto" />
              ) : (
                t('onboarding.skip_assessment')
              )}
            </button>
          </div>

        </div>
      </main>

      <footer className="text-center text-xs text-text-muted py-4 z-10">
        NeoLearner Literacy Studio Adaptive Evaluator
      </footer>
    </div>
  );
}
