'use client';

import React from 'react';
import { Award, Lock, CheckCircle2 } from 'lucide-react';

interface AchievementItem {
  id: string;
  title: string;
  description: string;
  badge_key: string;
  requirement_type: string;
  requirement_value: number;
  earned: boolean;
  earned_at?: string | null;
}

interface AchievementGalleryProps {
  achievements: AchievementItem[];
}

export default function AchievementGallery({ achievements }: AchievementGalleryProps) {
  if (!achievements || achievements.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-black text-foreground">Achievements Gallery</h3>
          <p className="text-[10px] text-text-muted">Earn badges as you advance through curriculum milestones.</p>
        </div>
        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-wider">
          {achievements.filter(a => a.earned).length} / {achievements.length} Unlocked
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 relative overflow-hidden ${
              ach.earned
                ? 'bg-indigo-500/[0.03] border-indigo-500/20 shadow-md shadow-indigo-500/[0.02]'
                : 'bg-slate-500/[0.01] border-card-border/40 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between">
              <div
                className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                  ach.earned
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-500/10 text-text-muted'
                }`}
              >
                {ach.earned ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
              </div>

              {ach.earned && (
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              )}
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-black text-foreground truncate">{ach.title}</h4>
              <p className="text-[10px] text-text-muted leading-tight line-clamp-2">{ach.description}</p>
            </div>

            <span className="text-[9px] font-bold text-text-muted uppercase block">
              {ach.earned ? 'Unlocked' : `Requires ${ach.requirement_value} ${ach.requirement_type.replace('_', ' ')}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
