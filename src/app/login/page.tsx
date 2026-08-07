'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Lock, Mail, Loader2, GraduationCap, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
    } catch (err: any) {
      console.error('Login error details:', err);
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError(t('auth.error_server_unavailable'));
      } else {
        const detailCode = err.response?.data?.detail?.code;
        const detailMessage = err.response?.data?.detail?.message || '';
        
        if (detailCode === 'INVALID_CREDENTIALS' || detailMessage.toLowerCase().includes('incorrect') || detailMessage.toLowerCase().includes('invalid')) {
          setError(t('auth.error_login_invalid'));
        } else {
          if (Array.isArray(err.response?.data?.detail)) {
            setError(err.response.data.detail.map((e: any) => e.msg).join(', '));
          } else if (typeof err.response?.data?.detail === 'string') {
            setError(err.response.data.detail);
          } else if (detailMessage) {
            setError(detailMessage);
          } else {
            setError(t('auth.error_login_invalid'));
          }
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const backgroundSymbols = [
    { text: 'A', className: 'top-12 left-12 text-6xl rotate-12' },
    { text: 'あ', className: 'top-1/4 right-24 text-7xl -rotate-12' },
    { text: 'क', className: 'bottom-24 left-20 text-8xl rotate-45' },
    { text: 'தமிழ்', className: 'bottom-1/3 right-1/4 text-5xl -rotate-6' },
    { text: '한', className: 'top-1/3 left-1/3 text-6xl rotate-90' },
    { text: 'العربية', className: 'bottom-12 right-12 text-7xl -rotate-45' },
    { text: 'Ε', className: 'top-16 right-1/3 text-5xl rotate-12' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-background to-purple-50/50 text-foreground transition-colors duration-300 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background drifting language symbols with very low opacity (5-8%) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {backgroundSymbols.map((sym, idx) => (
          <span 
            key={idx} 
            className={`absolute font-black text-indigo-500/[0.06] dark:text-purple-400/[0.05] animate-float tracking-widest ${sym.className}`}
            style={{ animationDelay: `${idx * 0.5}s` }}
          >
            {sym.text}
          </span>
        ))}
      </div>

      {/* Background glow dots */}
      <div className="absolute top-[10%] left-[10%] w-80 h-80 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* Card panel: widened to 540px and padded */}
      <div className="max-w-[540px] w-full glass-panel rounded-3xl p-10 md:p-12 relative z-10 shadow-2xl">
        
        {/* Brand academic logo */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 mb-4 transition-transform hover:scale-105 duration-300">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black tracking-tight">{t('auth.welcome_back')}</h2>
          <p className="text-xs text-text-muted mt-2 font-medium">NeoLearner &bull; AI-Powered Literacy Studio</p>
        </div>

        {/* Localized, soft red error message banner */}
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-start gap-3 animate-pulse">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email input */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">
              {t('auth.email')}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="neo-input"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">
              {t('auth.password')}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="neo-input"
              />
            </div>
            <div className="flex justify-end mt-1">
              <Link href="/forgot-password" className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <span>{t('auth.sign_in')}</span>
            )}
          </button>
        </form>

        {/* Links */}
        <div className="mt-8 text-center text-xs text-text-muted border-t border-card-border/10 pt-6">
          <Link href="/register" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            {t('auth.no_account')}
          </Link>
        </div>
      </div>
    </div>
  );
}
