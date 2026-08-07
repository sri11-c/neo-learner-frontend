'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { AIAssistantModal } from './AIAssistantModal';

export const AIKnowledgeOrb: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isAuthPage = pathname === '/login' || pathname === '/register';

  // Orbiting letter glyphs - adjusted to be smaller and closer
  const glyphs = [
    { text: 'A', className: 'top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-[10px]' },
    { text: 'あ', className: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-4 text-[10px]' },
    { text: 'क', className: 'left-0 top-1/2 -translate-x-4 -translate-y-1/2 text-[10px]' },
    { text: 'தமிழ்', className: 'right-0 top-1/2 translate-x-7 -translate-y-1/2 text-[8px]' },
    { text: '한', className: 'top-1 right-1 translate-x-3 -translate-y-3 text-[10px]' },
    { text: 'العربية', className: 'bottom-1 left-1 -translate-x-4 translate-y-3 text-[8px]' }
  ];

  const handleOrbClick = () => {
    if (isAuthPage) return; // Full assistant disabled during auth views
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div 
        onClick={handleOrbClick}
        className={`fixed bottom-6 right-6 z-50 select-none group flex items-center justify-center ${
          isAuthPage ? 'cursor-default' : 'cursor-pointer'
        }`}
        title={isAuthPage ? 'NeoLearner AI Buddy' : 'AI Study Buddy'}
      >
        {/* Orbiting Glyphs Ring */}
        <div className="absolute w-16 h-16 pointer-events-none animate-rotate-slow group-hover:scale-105 transition-transform duration-500">
          {glyphs.map((g, i) => (
            <div 
              key={i} 
              className={`absolute text-indigo-500/60 dark:text-purple-400/60 font-black tracking-widest ${g.className} select-none transition-all duration-300`}
            >
              {g.text}
            </div>
          ))}
        </div>

        {/* Outer Pulsing Glow */}
        <div className="absolute w-14 h-14 rounded-full animate-pulse-glow pointer-events-none" />

        {/* Glowing Orb Ball (resized to exactly 52px diameter within 48-56px spec) */}
        <div className="w-[52px] h-[52px] rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-teal-400 p-[1px] shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-white/20 dark:border-white/10 group-hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center overflow-hidden animate-float">
          {/* Inner glass overlay & sparkles icon */}
          <div className="w-full h-full rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-[2px] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
        </div>
      </div>

      {/* AI Assistant Modal Panel (only load/show when authenticated) */}
      {!isAuthPage && <AIAssistantModal isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  );
};
