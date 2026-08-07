'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Award, Compass, Sun, Moon, Sparkles, ChevronRight, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LandingPage() {
  const { t } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  // Initialize theme button icon
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsDark(document.documentElement.classList.contains('dark'));
    }
  }, []);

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

  const orbitGlyphs = [
    { text: 'A', className: 'top-0 left-1/2 -translate-x-1/2 -translate-y-14' },
    { text: 'あ', className: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-14' },
    { text: 'क', className: 'left-0 top-1/2 -translate-x-14 -translate-y-1/2' },
    { text: 'தமிழ்', className: 'right-0 top-1/2 translate-x-20 -translate-y-1/2 text-sm font-semibold' },
    { text: '한', className: 'top-4 right-4 translate-x-10 -translate-y-10' },
    { text: 'العربية', className: 'bottom-4 right-4 translate-x-10 translate-y-10 text-sm font-semibold' },
    { text: 'Ε', className: 'top-4 left-4 -translate-x-10 -translate-y-10' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col relative overflow-hidden">
      
      {/* Background soft glowing lights */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between z-10 border-b border-card-border/10 bg-background/50 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            NeoLearner
          </span>
        </div>

        {/* Navigation list */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-text-muted">
          <Link href="/" className="hover:text-primary-custom transition-colors">{t('nav.home')}</Link>
          <a href="#features" className="hover:text-primary-custom transition-colors">{t('nav.features')}</a >
          <a href="#about" className="hover:text-primary-custom transition-colors">{t('nav.about')}</a >
          <a href="#help" className="hover:text-primary-custom transition-colors">{t('nav.help')}</a >
        </nav>

        <div className="flex items-center gap-3">
          {/* Theme Selector Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-card-border hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer text-text-muted"
            title="Toggle theme"
          >
            {isDark ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5 text-slate-700" />}
          </button>

          <Link
            href="/login"
            className="text-xs md:text-sm font-semibold text-text-muted hover:text-primary-custom px-4 py-2 border border-transparent rounded-xl hover:border-card-border transition-all"
          >
            {t('nav.login')}
          </Link>
          <Link
            href="/register"
            className="text-xs md:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-lg shadow-indigo-500/20 px-5 py-2.5 rounded-xl active:scale-95 transition-all"
          >
            {t('nav.signup')}
          </Link>
        </div>
      </header>

      {/* Hero Section Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row items-center justify-between py-12 lg:py-24 gap-12 z-10">
        
        {/* Left Description Column */}
        <div className="flex-1 flex flex-col items-start text-left max-w-2xl">


          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-6">
            {t('landing.hero_title')}
          </h1>

          <p className="text-base md:text-lg text-text-muted leading-relaxed mb-10 max-w-xl">
            {t('landing.hero_subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm md:text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 shadow-xl shadow-indigo-500/20 px-8 py-4 rounded-2xl active:scale-95 transition-all group cursor-pointer"
            >
              <span>{t('onboarding.take_assessment')}</span>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Rotating AI Knowledge Orb Hero */}
        <div className="flex-1 flex items-center justify-center relative w-full min-h-[300px] lg:min-h-[400px]">
          {/* Inner constellation lines placeholder */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05)_0%,transparent_70%)] animate-pulse" />

          {/* Rotating Glyphs */}
          <div className="absolute w-72 h-72 pointer-events-none animate-rotate-slow flex items-center justify-center select-none">
            {orbitGlyphs.map((g, i) => (
              <div 
                key={i} 
                className={`absolute text-indigo-600/75 dark:text-purple-400/75 font-bold text-base md:text-lg tracking-widest transition-all duration-300 select-none ${g.className}`}
              >
                {g.text}
              </div>
            ))}
          </div>

          {/* Central floating 3D-style Orb */}
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-teal-400 p-[1.5px] shadow-[0_0_80px_rgba(99,102,241,0.3)] animate-float animate-pulse-glow flex items-center justify-center border border-white/20 dark:border-white/10 overflow-hidden">
            <div className="w-full h-full rounded-full bg-white/5 dark:bg-black/25 backdrop-blur-[4px] flex items-center justify-center">
              {/* Abstract logo glyph */}
              <GraduationCap className="w-16 h-16 text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.2)] animate-pulse" />
            </div>
          </div>
        </div>
      </main>

      {/* Feature Cards Grid Section */}
      <section id="features" className="py-16 md:py-24 border-t border-card-border/10 bg-slate-50/20 dark:bg-slate-900/10 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
              {t('landing.tagline')}
            </span>
            <h2 className="text-3xl font-black tracking-tight mt-2 text-foreground">
              Redefining Literacy through AI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Adaptive learning */}
            <div className="p-8 rounded-3xl bg-card-bg backdrop-blur-md border border-card-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left">
              <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-foreground mb-2">
                {t('landing.card_adaptive_title')}
              </h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                {t('landing.card_adaptive_desc')}
              </p>
            </div>

            {/* Card 2: Adaptive Placement */}
            <div className="p-8 rounded-3xl bg-card-bg backdrop-blur-md border border-card-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left">
              <div className="h-12 w-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-foreground mb-2">
                {t('landing.card_buddy_title')}
              </h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                {t('landing.card_buddy_desc')}
              </p>
            </div>

            {/* Card 3: Gamified progression */}
            <div className="p-8 rounded-3xl bg-card-bg backdrop-blur-md border border-card-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-start text-left">
              <div className="h-12 w-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-foreground mb-2">
                {t('landing.card_multilang_title')}
              </h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                {t('landing.card_multilang_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-card-border/10 text-center text-xs text-text-muted z-10 bg-background/50 backdrop-blur-sm">
        <p>&copy; {new Date().getFullYear()} NeoLearner. All rights reserved. Infosys Springboard Virtual Internship Project.</p>
      </footer>
    </div>
  );
}
