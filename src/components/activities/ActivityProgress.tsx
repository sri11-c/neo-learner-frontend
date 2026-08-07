'use client';

import React from 'react';

interface ActivityProgressProps {
  currentIndex: number;
  totalActivities: number;
  activityTitle: string;
  activityType: string;
}

export default function ActivityProgress({
  currentIndex,
  totalActivities,
  activityTitle,
  activityType
}: ActivityProgressProps) {
  const progressPercent = Math.round(((currentIndex + 1) / totalActivities) * 100);

  return (
    <div className="w-full space-y-2 mb-6">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">
            {activityType.replace('_', ' ')}
          </span>
          <span className="font-bold text-foreground truncate max-w-[200px] md:max-w-xs">
            {activityTitle}
          </span>
        </div>

        <span className="text-[10px] font-extrabold text-text-muted shrink-0">
          Activity {currentIndex + 1} of {totalActivities}
        </span>
      </div>

      {/* Progress Dots / Bar */}
      <div className="w-full h-1.5 bg-card-border/40 rounded-full overflow-hidden flex gap-1 p-0.5">
        {Array.from({ length: totalActivities }).map((_, idx) => (
          <div
            key={idx}
            className={`h-full flex-1 rounded-full transition-all duration-300 ${
              idx < currentIndex
                ? 'bg-emerald-500'
                : idx === currentIndex
                ? 'bg-indigo-600'
                : 'bg-card-border/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
