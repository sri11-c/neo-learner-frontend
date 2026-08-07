'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Loader2, GraduationCap, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api';

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [simulatedToken, setSimulatedToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSimulatedToken('');
    setLoading(true);

    try {
      const res = await api.post('/auth/forgot-password', { email });
      setSuccess('A simulated recovery token has been generated successfully.');
      if (res.data?.token) {
        setSimulatedToken(res.data.token);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail?.message || 'Failed to request password recovery. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const backgroundSymbols = [
    { text: 'A', className: 'top-12 left-12 text-6xl rotate-12' },
    { text: 'あ', className: 'top-1/4 right-24 text-7xl -rotate-12' },
    { text: 'क', className: 'bottom-24 left-20 text-8xl rotate-45' },
    { text: 'தமிழ்', className: 'bottom-1/3 right-1/4 text-5xl -rotate-6' },
    { text: 'العربية', className: 'bottom-12 right-12 text-7xl -rotate-45' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-background to-purple-50/50 text-foreground transition-colors duration-300 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background drifting language symbols */}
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

      {/* Card panel */}
      <div className="max-w-[540px] w-full glass-panel rounded-3xl p-10 md:p-12 relative z-10 shadow-2xl">
        
        {/* Brand logo */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 mb-4">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black tracking-tight">Recover Password</h2>
          <p className="text-xs text-text-muted mt-2 font-medium">NeoLearner &bull; AI-Powered Literacy Studio</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex flex-col gap-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
            {simulatedToken && (
              <div className="mt-2 p-3 bg-slate-500/10 rounded-xl flex flex-col gap-1 border border-card-border">
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Simulated Reset Token:</span>
                <code className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 select-all">{simulatedToken}</code>
                <Link href={`/reset-password?email=${encodeURIComponent(email)}&token=${simulatedToken}`} className="mt-2 text-xs font-bold underline text-indigo-600 dark:text-indigo-400 hover:text-indigo-700">
                  Proceed to Reset Password &rarr;
                </Link>
              </div>
            )}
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

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <span>Request Recovery Link</span>
            )}
          </button>
        </form>

        {/* Links */}
        <div className="mt-8 text-center text-xs text-text-muted border-t border-card-border/10 pt-6 flex justify-between font-bold">
          <Link href="/login" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Back to Login
          </Link>
          <Link href="/register" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
