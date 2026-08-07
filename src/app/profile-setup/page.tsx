'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { api } from '@/lib/api';
import { ChevronRight, ChevronLeft, Check, Mic, Keyboard, GraduationCap, Volume2, Sparkles, BookOpen } from 'lucide-react';

export default function ProfileSetupPage() {
  const { user, refreshUser } = useAuth();
  const { languages, setLanguagesFromProfile, uiLanguage, setUiLanguage, t } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [nativeLanguageId, setNativeLanguageId] = useState('');
  const [targetLanguageId, setTargetLanguageId] = useState('');
  const [interactionMode, setInteractionMode] = useState<'voice' | 'text'>('text');
  const [fullName, setFullName] = useState('');
  const [ageGroup, setAgeGroup] = useState('adult');
  const [learningGoal, setLearningGoal] = useState('enhance_vocab');
  const [avatarKey, setAvatarKey] = useState('owl');
  const [submitting, setSubmitting] = useState(false);
  const [isListeningName, setIsListeningName] = useState(false);

  const startSpeechRecognition = () => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Speech Recognition not supported in this browser. Please use Chrome/Brave/Safari.");
        return;
      }
      
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = uiLanguage === 'ta' ? 'ta-IN' 
                       : uiLanguage === 'hi' ? 'hi-IN' 
                       : uiLanguage === 'te' ? 'te-IN' 
                       : uiLanguage === 'kn' ? 'kn-IN' 
                       : uiLanguage === 'ml' ? 'ml-IN' 
                       : 'en-US';
                       
      recognition.onstart = () => {
        setIsListeningName(true);
      };
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setFullName(transcript.replace(/\.$/, ''));
        setIsListeningName(false);
      };
      
      recognition.onerror = (err: any) => {
        console.error("Speech recognition error:", err);
        setIsListeningName(false);
      };
      
      recognition.onend = () => {
        setIsListeningName(false);
      };
      
      recognition.start();
    }
  };

  useEffect(() => {
    if (user?.profile) {
      if (user.profile.full_name) {
        setFullName(user.profile.full_name);
      }
      if (user.profile.native_language_id) {
        setNativeLanguageId(user.profile.native_language_id);
      }
      if (user.profile.target_language_id) {
        setTargetLanguageId(user.profile.target_language_id);
      }
      if (user.profile.interaction_mode) {
        setInteractionMode(user.profile.interaction_mode as 'voice' | 'text');
      }
      if (user.profile.learning_goals) {
        setLearningGoal(user.profile.learning_goals);
      }
      if (user.profile.onboarding_step) {
        if (!user.profile.onboarding_completed) {
          setStep(user.profile.onboarding_step);
        }
      }
    }
  }, [user]);

  // Set default language selections
  useEffect(() => {
    if (languages.length > 0) {
      if (!nativeLanguageId) {
        if (user?.profile?.native_language_id) {
          setNativeLanguageId(user.profile.native_language_id);
        } else {
          const defaultNative = languages.find(l => l.code === 'en') || languages[0];
          if (defaultNative) {
            setNativeLanguageId(defaultNative.id);
          }
        }
      }
      if (!targetLanguageId) {
        if (user?.profile?.target_language_id) {
          setTargetLanguageId(user.profile.target_language_id);
        } else {
          const english = languages.find(l => l.code === 'en');
          if (english) {
            setTargetLanguageId(english.id);
          }
        }
      }
    }
  }, [languages, user, nativeLanguageId, targetLanguageId]);

  const handleNext = async () => {
    setSubmitting(true);
    try {
      if (step === 1) {
        // Welcome Screen -> Go to Step 2
        await api.put('/profiles/me', { onboarding_step: 2 });
        await refreshUser();
        setStep(2);
      } else if (step === 2) {
        // Native Language -> Save and Go to Step 3
        await api.put('/profiles/me', { 
          native_language_id: nativeLanguageId,
          onboarding_step: 3 
        });
        await refreshUser();
        setStep(3);
      } else if (step === 3) {
        // Target Language -> Save and Go to Step 4
        await api.put('/profiles/me', { 
          target_language_id: targetLanguageId,
          onboarding_step: 4 
        });
        await refreshUser();
        setStep(4);
      } else if (step === 4) {
        // Goals, Mode, Name, Age -> Save and Go to Step 5
        localStorage.setItem('neo_interaction_mode', interactionMode);
        await api.put('/profiles/me', {
          full_name: fullName || user?.email.split('@')[0] || 'Learner',
          age_group: ageGroup,
          interaction_mode: interactionMode,
          learning_goals: learningGoal,
          onboarding_step: 5
        });
        await refreshUser();
        setStep(5);
      } else if (step === 5) {
        // Final Save -> Redirect to /assessment
        await api.put('/profiles/me', {
          onboarding_completed: true,
          onboarding_step: 5
        });
        await refreshUser();
        router.push('/assessment');
      }
    } catch (err) {
      console.error('Failed to save onboarding step', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleNativeSelect = (langId: string, code: string) => {
    setNativeLanguageId(langId);
    setUiLanguage(code);
  };

  const goalsOptions = [
    { id: 'enhance_vocab', title: 'Enhance Vocabulary', desc: 'Improve vocabulary and pronunciation skills.' },
    { id: 'improve_writing', title: 'Improve Writing', desc: 'Practice spelling and basic sentence writing.' },
    { id: 'everyday_skills', title: 'Everyday Conversation', desc: 'Learn to speak and listen in common environments.' },
    { id: 'grammar_rules', title: 'Master Grammar', desc: 'Understand spelling rules and sentence syntax.' }
  ];

  const selectedNative = languages.find(l => l.id === nativeLanguageId);
  const selectedTarget = languages.find(l => l.id === targetLanguageId);
  const selectedGoalObj = goalsOptions.find(g => g.id === learningGoal);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col justify-between p-6 relative">
      {/* Background soft glowing lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-2xl mx-auto w-full flex items-center justify-between py-4 z-10">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            NeoLearner
          </span>
        </div>
        <span className="text-xs text-text-muted font-medium">Step {step} of 5</span>
      </header>

      {/* Stepper Card */}
      <main className="flex-1 max-w-2xl mx-auto w-full flex items-center justify-center py-6 z-10">
        <div className="w-full glass-panel rounded-3xl p-8 min-h-[460px] flex flex-col justify-between shadow-xl">
          
          {/* Step 1: Welcome Screen */}
          {step === 1 && (
            <div className="space-y-6 text-center py-4">
              <div className="inline-flex h-16 w-16 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 items-center justify-center border border-indigo-500/20 shadow-sm animate-pulse mb-2">
                <GraduationCap className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black">Welcome to NeoLearner!</h2>
                <p className="text-text-muted text-xs md:text-sm max-w-md mx-auto leading-relaxed">
                  Let's configure your personalized AI-powered literacy workspace. This wizard will guide you through setting up languages, learning goals, and layout preferences.
                </p>
              </div>
              <div className="pt-4 max-w-sm mx-auto">
                <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 text-[10px] md:text-xs text-text-muted text-left flex gap-2.5 items-start">
                  <Sparkles className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>Selecting your correct native language will dynamically translate platform guidelines to assist you.</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Choose Native Language */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black">{t('onboarding.native_lang_title')}</h2>
                <p className="text-text-muted text-sm mt-1">{t('onboarding.native_lang_desc')}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleNativeSelect(lang.id, lang.code)}
                    className={`p-4 rounded-2xl border text-left font-bold transition-all relative cursor-pointer ${
                      nativeLanguageId === lang.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shadow-sm'
                        : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold">{lang.name}</span>
                      {nativeLanguageId === lang.id && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <span className="block text-xs font-normal text-text-muted mt-1">
                      {lang.code === 'kn' ? 'ಕನ್ನಡ' : lang.code === 'hi' ? 'हिन्दी' : lang.code === 'ta' ? 'தமிழ்' : lang.code === 'te' ? 'తెలుగు' : lang.code === 'ar' ? 'العربية' : lang.code === 'es' ? 'Español' : lang.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Choose Target Language */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black">{t('onboarding.target_lang_title')}</h2>
                <p className="text-text-muted text-sm mt-1">{t('onboarding.target_lang_desc')}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setTargetLanguageId(lang.id)}
                    className={`p-4 rounded-2xl border text-left font-bold transition-all relative cursor-pointer ${
                      targetLanguageId === lang.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shadow-sm'
                        : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold">{lang.name}</span>
                      {targetLanguageId === lang.id && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <span className="block text-xs font-normal text-text-muted mt-1">
                      {lang.code === 'kn' ? 'ಕನ್ನಡ' : lang.code === 'hi' ? 'हिन्दी' : lang.code === 'ta' ? 'தமிழ்' : lang.code === 'te' ? 'తెలుగు' : lang.code === 'ar' ? 'العربية' : lang.code === 'es' ? 'Español' : lang.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Goals, Preferences, Name & Age */}
          {step === 4 && (
            <div className="space-y-5 overflow-y-auto max-h-[360px] pr-1 no-scrollbar">
              <div>
                <h2 className="text-xl font-black">Personalize Your Preferences</h2>
                <p className="text-text-muted text-xs mt-0.5">Tell us a bit about how you study.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Profile Name & Age */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1.5">
                      {t('onboarding.enter_name')}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="block w-full pl-4 pr-12 py-3 bg-slate-500/5 border border-card-border rounded-xl focus:ring-1 focus:ring-indigo-500 outline-none text-foreground text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={startSpeechRecognition}
                        className={`absolute right-2 top-1.5 p-2 rounded-full transition-all duration-300 ${
                          isListeningName
                            ? 'bg-red-500 text-white animate-pulse'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50'
                        }`}
                        title="Speak Name"
                      >
                        <Mic className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">
                      {t('onboarding.age_group')}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAgeGroup('child')}
                        className={`p-2.5 rounded-xl border text-center font-bold text-xs active:scale-95 transition-all cursor-pointer ${
                          ageGroup === 'child'
                            ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                            : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                        }`}
                      >
                        {t('onboarding.child')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgeGroup('adult')}
                        className={`p-2.5 rounded-xl border text-center font-bold text-xs active:scale-95 transition-all cursor-pointer ${
                          ageGroup === 'adult'
                            ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                            : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                        }`}
                      >
                        {t('onboarding.adult')}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interaction Mode */}
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    Interaction Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setInteractionMode('voice')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                        interactionMode === 'voice'
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                      }`}
                    >
                      <Mic className="h-4.5 w-4.5" />
                      <span>Voice</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInteractionMode('text')}
                      className={`p-3 rounded-xl border text-center font-bold text-xs active:scale-95 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                        interactionMode === 'text'
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                      }`}
                    >
                      <Keyboard className="h-4.5 w-4.5" />
                      <span>Type</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Learning Goals */}
              <div className="space-y-2 pt-1">
                <label className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">
                  Select Your Main Learning Goal
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goalsOptions.map(g => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setLearningGoal(g.id)}
                      className={`p-3 rounded-xl border text-left active:scale-95 transition-all cursor-pointer flex gap-3 items-start ${
                        learningGoal === g.id
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shadow-sm'
                          : 'border-card-border bg-slate-500/5 hover:bg-slate-500/10 text-foreground'
                      }`}
                    >
                      <div className="h-7 w-7 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-xs">{g.title}</h4>
                        <p className="text-[9px] text-text-muted mt-0.5">{g.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Save */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black">Review Your Profile</h2>
                <p className="text-text-muted text-sm mt-1">Please confirm your choices before starting.</p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-card-border/60 bg-indigo-500/[0.02] grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Full Name</span>
                    <span className="font-extrabold text-foreground">{fullName || 'Not Set'}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Age Group</span>
                    <span className="font-extrabold text-foreground capitalize">{ageGroup}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Interaction Mode</span>
                    <span className="font-extrabold text-foreground capitalize">{interactionMode} Input</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Native Language</span>
                    <span className="font-extrabold text-foreground">{selectedNative ? selectedNative.name : 'Not Set'}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Target Language</span>
                    <span className="font-extrabold text-foreground">{selectedTarget ? selectedTarget.name : 'Not Set'}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">Primary Goal</span>
                    <span className="font-extrabold text-foreground">{selectedGoalObj ? selectedGoalObj.title : 'Not Set'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex items-center justify-between mt-8 border-t border-card-border/10 pt-6">
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    step === i ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2.5 rounded-xl border border-card-border hover:bg-slate-500/5 text-text-muted font-bold text-xs active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t('onboarding.back')}
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-bold text-xs active:scale-95 transition-all flex items-center gap-1 cursor-pointer shadow-md shadow-indigo-500/10"
              >
                {step === 5 ? (
                  submitting ? 'Saving...' : 'Finish & Save'
                ) : (
                  <>
                    {t('onboarding.next')}
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-text-muted py-4 z-10">
        Infosys Springboard Onboarding Wizard
      </footer>
    </div>
  );
}
