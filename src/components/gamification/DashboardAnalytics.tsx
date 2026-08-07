'use client';

import React from 'react';
import { BookOpen, CheckCircle2, Target, TrendingUp } from 'lucide-react';

interface DashboardAnalyticsProps {
  completedLessons: number;
  completedActivities: number;
  completionRate: number;
}

export default function DashboardAnalytics({
  completedLessons,
  completedActivities,
  completionRate
}: DashboardAnalyticsProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="p-4 bg-slate-500/[0.02] border border-card-border/40 rounded-2xl flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between text-indigo-500">
          <BookOpen className="w-4 h-4" />
          <span className="text-[9px] font-black uppercase tracking-wider text-text-muted">Lessons</span>
        </div>
        <div>
          <span className="text-xl font-black text-foreground block">{completedLessons}</span>
          <span className="text-[9px] font-bold text-text-muted">Completed</span>
        </div>
      </div>

      <div className="p-4 bg-slate-500/[0.02] border border-card-border/40 rounded-2xl flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between text-emerald-500">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-[9px] font-black uppercase tracking-wider text-text-muted">Activities</span>
        </div>
        <div>
          <span className="text-xl font-black text-foreground block">{completedActivities}</span>
          <span className="text-[9px] font-bold text-text-muted font-bold">Passed</span>
        </div>
      </div>

      <div className="p-4 bg-slate-500/[0.02] border border-card-border/40 rounded-2xl flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between text-purple-500">
          <TrendingUp className="w-4 h-4" />
          <span className="text-[9px] font-black uppercase tracking-wider text-text-muted">Accuracy</span>
        </div>
        <div>
          <span className="text-xl font-black text-foreground block">{completionRate}%</span>
          <span className="text-[9px] font-bold text-text-muted">Overall Rate</span>
        </div>
      </div>
    </div>
  );
}
