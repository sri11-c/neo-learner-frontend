'use client';

import React from 'react';
import { Compass, RefreshCw, Play, Clock, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface RecommendationLessonItem {
  id: string;
  lesson_id: string;
  title: string;
  day_number: number;
  priority: number;
  reason: string;
  completed: boolean;
  estimated_minutes: number;
}

interface RecommendationTimelineProps {
  recommendations: RecommendationLessonItem[];
  onRegenerate: () => void;
  loadingRegenerate?: boolean;
}

export default function RecommendationTimeline({
  recommendations,
  onRegenerate,
  loadingRegenerate = false
}: RecommendationTimelineProps) {
  const router = useRouter();

  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalized Plan</span>
          </span>
          <h3 className="text-sm font-black text-foreground">Recommended 5-Day Learning Path</h3>
        </div>

        <button
          disabled={loadingRegenerate}
          onClick={onRegenerate}
          className="px-3 py-1.5 rounded-xl border border-card-border/60 hover:bg-slate-500/5 text-text-muted hover:text-foreground text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40"
        >
          <RefreshCw className={`w-3 h-3 ${loadingRegenerate ? 'animate-spin' : ''}`} />
          <span>Regenerate Path</span>
        </button>
      </div>

      <div className="space-y-3">
        {recommendations.map((item, idx) => (
          <div
            key={item.id || idx}
            className="p-4 bg-indigo-500/[0.02] border border-indigo-500/10 rounded-2xl flex items-center justify-between gap-4 hover:border-indigo-500/30 transition-all"
          >
            <div className="flex items-start gap-3.5">
              <div className="h-9 w-9 rounded-xl bg-indigo-500/10 text-indigo-600 font-black text-xs flex items-center justify-center shrink-0">
                D{item.day_number}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-black text-foreground">{item.title}</h4>
                  <span className="text-[9px] font-medium text-text-muted flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{item.estimated_minutes} min</span>
                  </span>
                </div>

                <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold leading-snug">
                  {item.reason}
                </p>
              </div>
            </div>

            <button
              onClick={() => router.push(`/learn/${item.lesson_id}`)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase tracking-wider shadow-sm transition-all flex items-center gap-1 shrink-0 cursor-pointer active:scale-95"
            >
              <span>Start</span>
              <Play className="w-3 h-3 fill-current" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
