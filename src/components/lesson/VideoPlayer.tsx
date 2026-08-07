'use client';

import React from 'react';

interface VideoPlayerProps {
  url: string;
  caption?: string;
  transcription?: string;
}

export default function VideoPlayer({ url, caption, transcription }: VideoPlayerProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">Video Lecture</span>
        <h2 className="text-lg font-black text-foreground">Watch & Learn</h2>
        {caption && <p className="text-xs text-text-muted">{caption}</p>}
      </div>

      {url && (
        <div className="rounded-3xl overflow-hidden aspect-video border border-indigo-500/10 bg-black relative shadow-xl">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={url}
            title="Video lecture"
            allowFullScreen
          />
        </div>
      )}

      {transcription && (
        <div className="p-4 bg-slate-500/[0.01] border border-card-border/40 rounded-2xl text-xs text-text-muted leading-relaxed">
          <span className="font-black text-[9px] uppercase tracking-wider text-text-muted block mb-1">Video Transcript</span>
          {transcription}
        </div>
      )}
    </div>
  );
}
