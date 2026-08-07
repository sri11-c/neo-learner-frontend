'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Loader2, ArrowLeft, Sparkles, Brain, Award, 
  BookOpen, Star, RefreshCw, Layers 
} from 'lucide-react';

interface RecommendedLesson {
  lesson_id: string;
  title: string;
  reasoning: string;
  order: number;
}

interface LearningPlan {
  id: string;
  strong_skills: string[];
  weak_skills: string[];
  overall_proficiency: string;
  recommended_focus_areas: string[];
  confidence_score: number;
  recommended_lessons: RecommendedLesson[];
}

export default function RecommendationsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { speakText, t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [plan, setPlan] = useState<LearningPlan | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [authLoading, user, router]);

  const fetchPlan = async () => {
    if (!user) return;
    try {
      const planRes = await api.get('/personalized-path/latest');
      setPlan(planRes.data);
    } catch (error) {
      console.error('Failed to load personalized recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchPlan();
    }
  }, [user]);

  const handleRegeneratePath = async () => {
    setRefreshing(true);
    try {
      // Find the user's latest placement test attempt
      const attemptRes = await api.get('/assessments/attempts');
      const placementAttempts = attemptRes.data.filter((a: any) => a.assessment_type === 'placement' || a.score !== undefined);
      if (placementAttempts.length > 0) {
        const latestAttemptId = placementAttempts[0].id;
        // Trigger path generation endpoint
        await api.post('/personalized-path/generate', {
          assessment_attempt_id: latestAttemptId
        });
        await fetchPlan();
        speakText("Your AI recommendations have been successfully updated.");
      } else {
        alert("You must take an initial assessment test before generating a personalized path!");
      }
    } catch (error) {
      console.error('Failed to regenerate path:', error);
      alert("No placement assessment record found. Please complete the assessment test first.");
    } finally {
      setRefreshing(false);
    }
  };

  if (authLoading || (user && loading)) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-semibold text-text-muted mt-2">Computing recommendation vectors...</span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 relative pb-12">
      
      {/* Background soft glowing lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="bg-background/50 backdrop-blur-md border-b border-card-border/10 py-5 sticky top-0 z-10 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="p-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-text-muted cursor-pointer active:scale-95 transition-all shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="font-extrabold text-base tracking-tight">AI Personalized Insights</h1>
              <span className="text-[10px] text-text-muted block mt-0.5">Custom analysis comparing cognitive capabilities</span>
            </div>
          </div>
          <button
            onClick={handleRegeneratePath}
            disabled={refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-card-border hover:bg-slate-500/5 text-[10px] font-bold text-text-muted transition-all active:scale-95 disabled:opacity-40"
          >
            <RefreshCw className={`h-3 w-3 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Regenerate Path'}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto p-6 md:p-8 space-y-8 z-10 relative">

        {plan ? (
          <>
            {/* Cognitive Profile Summary Card */}
            <section className="glass-panel p-6 rounded-3xl space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-extrabold text-sm md:text-base">Cognitive Skill Breakdown</h2>
                  <span className="text-[10px] text-text-muted block mt-0.5">Identified strengths and key literacy limitations</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths Column */}
                <div className="p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-3">
                  <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                    Strengths Set (No practice required)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {plan.strong_skills.length === 0 ? (
                      <span className="text-xs text-text-muted">None detected yet</span>
                    ) : (
                      plan.strong_skills.map(skill => (
                        <span key={skill} className="px-2.5 py-1 rounded-xl bg-background border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase transition-all hover:scale-105 duration-300">
                          {skill}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Weaknesses Column */}
                <div className="p-5 bg-rose-500/5 border border-rose-500/10 rounded-2xl space-y-3">
                  <span className="text-[10px] font-extrabold text-rose-500 uppercase tracking-widest block">
                    Gaps & Limitations (High Priority Target)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {plan.weak_skills.length === 0 ? (
                      <span className="text-xs text-text-muted">None detected yet</span>
                    ) : (
                      plan.weak_skills.map(skill => (
                        <span key={skill} className="px-2.5 py-1 rounded-xl bg-background border border-rose-500/20 text-rose-500 text-[10px] font-bold uppercase transition-all hover:scale-105 duration-300">
                          {skill}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* List of recommended lessons prioritised details */}
            <section className="space-y-6">
              <h2 className="text-base font-black tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 fill-current" />
                Personalized Recommendations Vector
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plan.recommended_lessons.map((rec, index) => {
                  const priority = index === 0 ? "HIGH" : index < 3 ? "MEDIUM" : "STANDARD";
                  
                  // Dynamically target weak skill mapping
                  const targetsWeak = plan.weak_skills.length > 0 
                    ? plan.weak_skills[index % plan.weak_skills.length] 
                    : "Comprehensive Literacy";

                  return (
                    <div 
                      key={rec.lesson_id} 
                      className="glass-panel p-6 rounded-3xl flex flex-col justify-between min-h-55 transition-all hover:scale-[1.01] hover:border-indigo-500/20 duration-300"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                            priority === 'HIGH' 
                              ? 'bg-rose-500/10 text-rose-500 border border-rose-500/15'
                              : priority === 'MEDIUM'
                              ? 'bg-amber-500/10 text-amber-600 border border-amber-500/15'
                              : 'bg-indigo-500/10 text-indigo-600 border border-indigo-500/15'
                          }`}>
                            Priority: {priority}
                          </span>
                          <span className="text-[10px] text-text-muted font-bold font-mono">
                            Est: 15 Mins
                          </span>
                        </div>

                        <div>
                          <h3 className="font-extrabold text-sm md:text-base text-foreground leading-snug line-clamp-1">
                            {rec.title}
                          </h3>
                          <span className="text-[8px] font-bold text-rose-500 uppercase tracking-widest mt-1 block">
                            Targets: {targetsWeak}
                          </span>
                          <p className="text-xs text-text-muted leading-relaxed mt-2 line-clamp-3">
                            {rec.reasoning}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-card-border/10 flex items-center justify-between">
                        <span className="text-[9px] text-text-muted">Status: Unopened</span>
                        <button
                          onClick={() => router.push(`/learn/${rec.lesson_id}`)}
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[9px] uppercase transition-all cursor-pointer active:scale-95"
                        >
                          Start Practicing
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <div className="glass-panel p-8 text-center rounded-3xl text-text-muted text-xs">
            Roadmap vectors are currently blank. Please take the diagnostic assessment baseline test to create recommendation features.
          </div>
        )}

      </main>
    </div>
  );
}
