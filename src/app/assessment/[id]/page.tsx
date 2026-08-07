'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

import { Loader2, Volume2, CheckCircle2, AlertTriangle, ArrowRight, Home, Sparkles, Brain, Award, Activity } from 'lucide-react';
import PronunciationQuestion from '@/components/shared/PronunciationQuestion';
import ListeningQuestion from '@/components/shared/ListeningQuestion';
import AlphabetQuestion from '@/components/shared/AlphabetQuestion';
import PictureQuestion from '@/components/shared/PictureQuestion';
import VocabularyQuestion from '@/components/shared/VocabularyQuestion';
import WordCompletionQuestion from '@/components/shared/WordCompletionQuestion';
import ReadingComprehensionQuestion from '@/components/shared/ReadingComprehensionQuestion';
import GrammarQuestion from '@/components/shared/GrammarQuestion';
import WritingQuestion from '@/components/shared/WritingQuestion';
import SentenceOrderingQuestion from '@/components/shared/SentenceOrderingQuestion';
import DragDropMatchingQuestion from '@/components/shared/DragDropMatchingQuestion';
import FillBlanksQuestion from '@/components/shared/FillBlanksQuestion';
import { speechService } from '@/services/SpeechService';

interface Option {
  id: string;
  option_text: string;
  audio_url: string | null;
}

interface Question {
  id: string;
  question_type: string;
  prompt_text: string;
  prompt_audio_url: string | null;
  correct_answer: string;
  options: Option[];
  shuffled_chunks?: string[];
  correct_order?: string[];
  image_url?: string;
  image_alt_text?: string;
  difficulty?: string;
  difficulty_rating?: number;
}

interface Result {
  overall_score: number;
  reading_score: number;
  writing_score: number;
  vocabulary_score: number;
  grammar_score: number;
  comprehension_score: number;
  level_assigned_id: string;
}

export default function AssessmentAttemptPage() {
  const { id: attemptId } = useParams();
  const router = useRouter();
  const { playPhonicsAudio, targetLanguage, t } = useLanguage();
  const { user, loading: authLoading } = useAuth();

  console.log("Assessment Question Page Mounted");
  console.log("[DEBUG] useParams attemptId:", attemptId);

  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<any>('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ checked: boolean; isCorrect: boolean; correctAns: string } | null>(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const isFetchingRef = useRef(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [authLoading, user, router]);

  const targetLangCode = targetLanguage?.code || 'en';

  const fetchNextQuestion = async () => {
    if (!attemptId) {
      console.log("[DEBUG] fetchNextQuestion aborted: attemptId is undefined/null");
      return;
    }
    console.log("[DEBUG] fetchNextQuestion called, attemptId =", attemptId, "user =", user?.email);
    if (!user) {
      console.log("[DEBUG] fetchNextQuestion aborted: user is null");
      return;
    }
    if (isFetchingRef.current) {
      console.log("[DEBUG] fetchNextQuestion aborted: isFetchingRef.current is true");
      return;
    }
    isFetchingRef.current = true;
    setLoading(true);
    setSelectedOption('');
    setFeedback(null);
    try {
      const url = `/assessments/attempts/${attemptId}/next-question`;
      console.log("[DEBUG] fetchNextQuestion making GET request to:", url);
      const response = await api.get(url);
      const nextQ = response.data;
      console.log("[DEBUG] fetchNextQuestion GET response.data:", JSON.stringify(nextQ));
      if (!nextQ) {
        console.log("[DEBUG] fetchNextQuestion: no next question, completing assessment");
        await handleComplete();
      } else {
        setQuestion(nextQ);
        console.log("[DEBUG] fetchNextQuestion: set question:", nextQ.id);
        // Synthesize prompt text cleanly using SpeechService
        speechService.speak(nextQ.prompt_text, targetLangCode);
      }
    } catch (error: any) {
      console.log("[DEBUG] fetchNextQuestion error status:", error.response?.status, "error message:", error.message);
      if (error.response?.status === 404) {
        await handleComplete();
      } else {
        console.error('Failed to fetch next question', error);
      }
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
      console.log("[DEBUG] fetchNextQuestion finished, loading = false");
    }
  };

  useEffect(() => {
    if (user) {
      fetchNextQuestion();
    }
  }, [attemptId, user]);

  if (authLoading || (user && loading)) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
        <span className="text-xs font-semibold text-text-muted mt-2">Loading placement tests...</span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSubmitAnswer = async () => {
    if (!selectedOption || !question) return;
    setSubmitting(true);
    let payload: any = {
      question_id: question.id,
      time_taken_seconds: 10
    };

    if (typeof selectedOption === 'object') {
      payload = { ...payload, ...selectedOption };
    } else {
      payload.user_answer = selectedOption;
    }

    try {
      const response = await api.post(`/assessments/attempts/${attemptId}/answers`, payload);
      const data = response.data;
      setFeedback({
        checked: true,
        isCorrect: data.is_correct,
        correctAns: data.correct_answer || (typeof selectedOption === 'string' ? selectedOption : 'Correct Answer')
      });

      if (data.is_correct) {
        speechService.speak("Correct!", 'en');
      } else {
        speechService.speak("Good try. Let's learn together next time!", 'en');
      }
    } catch (error) {
      console.error('Failed to submit answer', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePronunciationSubmit = async (recognizedText: string, computedScore: number, isSkippedOrManual: boolean) => {
    if (!question) return;
    setSubmitting(true);
    try {
      const response = await api.post(`/assessments/attempts/${attemptId}/answers`, {
        question_id: question.id,
        user_answer: isSkippedOrManual ? question.prompt_text : recognizedText,
        time_taken_seconds: 10,
        recognized_text: recognizedText,
        pronunciation_score: computedScore
      });
      const data = response.data;
      setFeedback({
        checked: true,
        isCorrect: data.is_correct,
        correctAns: question.prompt_text
      });

      if (data.is_correct) {
        speechService.speak("Correct!", 'en');
      } else {
        speechService.speak("Good try. Let's learn together next time!", 'en');
      }
    } catch (error) {
      console.error('Failed to submit pronunciation answer', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomSubmit = async (payload: any) => {
    if (!question) return;
    setSubmitting(true);
    try {
      const response = await api.post(`/assessments/attempts/${attemptId}/answers`, {
        question_id: question.id,
        time_taken_seconds: 10,
        ...payload
      });
      const data = response.data;
      setFeedback({
        checked: true,
        isCorrect: data.is_correct,
        correctAns: data.correct_answer || 'Correct answer'
      });

      if (data.is_correct) {
        speechService.speak("Correct!", 'en');
      } else {
        speechService.speak("Good try. Let's learn together next time!", 'en');
      }
    } catch (error) {
      console.error('Failed to submit custom answer', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    setQuestionNumber(prev => prev + 1);
    fetchNextQuestion();
  };

  const handleComplete = async () => {
    console.log("[DEBUG] handleComplete called, attemptId =", attemptId);
    setLoading(true);
    try {
      const response = await api.post(`/assessments/attempts/${attemptId}/complete`);
      console.log("[DEBUG] handleComplete POST response.data:", JSON.stringify(response.data));
      setResult(response.data);
      setIsCompleted(true);
      speechService.speak("Placement test completed successfully! Let's check your results.", 'en');
    } catch (error) {
      console.error('Failed to complete assessment', error);
    } finally {
      setLoading(false);
      console.log("[DEBUG] handleComplete finished, loading = false");
    }
  };

  const speakQuestion = () => {
    if (question) {
      speechService.speak(question.prompt_text, targetLangCode);
    }
  };

  const getSkillLabel = (type: string) => {
    switch (type.toLowerCase()) {
      case 'alphabet':
      case 'alphabet_recognition':
        return 'Alphabet Recognition';
      case 'listening':
        return 'Listening & Phonics';
      case 'pronunciation':
      case 'speaking':
        return 'Speaking & Pronunciation';
      case 'image_based':
      case 'picture':
      case 'picture_identification':
        return 'Vocabulary & Identification';
      case 'vocabulary':
      case 'translation':
      case 'match_word':
        return 'Vocabulary Matching';
      case 'grammar':
        return 'Grammar Checking';
      case 'sentence_ordering':
        return 'Syntax & Sentence Ordering';
      case 'fill_blank':
      case 'fill_in_the_blanks':
        return 'Comprehension & Vocabulary';
      default:
        return 'General Literacy';
    }
  };

  const getDifficultyLabel = (rating?: number) => {
    if (rating === undefined) return 'Adaptive Check';
    if (rating <= 0.2) return 'Level 0 - Alphabets & Sound';
    if (rating <= 0.4) return 'Level 1 - Simple Words';
    if (rating <= 0.6) return 'Level 2 - Sentence Matching';
    if (rating <= 0.8) return 'Level 3 - Intermediate Syntax';
    return 'Level 4 - Advanced Grammar';
  };

  // Max diagnostic question length is 12 under our new stabilization rules
  const totalSteps = 12;
  const progressPercent = Math.min(100, Math.round(((questionNumber - 1) / totalSteps) * 100));
  const estRemainingMinutes = Math.max(1, Math.ceil((totalSteps - questionNumber + 1) * 0.6));

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="relative z-10 text-center space-y-4">
          <Loader2 className="h-10 w-10 text-indigo-600 animate-spin mx-auto" />
          <span className="text-xs font-bold text-text-muted mt-2 block tracking-wider uppercase animate-pulse">
            Analyzing Performance...
          </span>
        </div>
      </div>
    );
  }

  // Display Completion results screen
  if (isCompleted && result) {
    const levelTitle = result.overall_score >= 81 ? 'Expert' 
                     : result.overall_score >= 61 ? 'Advanced'
                     : result.overall_score >= 41 ? 'Intermediate'
                     : result.overall_score >= 21 ? 'Elementary'
                     : 'Beginner';

    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden">


        <div className="max-w-xl w-full glass-panel rounded-3xl p-8 text-center space-y-8 relative z-10 shadow-2xl">
          <div className="inline-flex h-20 w-20 rounded-full bg-emerald-500/10 text-emerald-500 items-center justify-center border border-emerald-500/20 shadow-md">
            <Award className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black">Placement Complete!</h1>
            <p className="text-text-muted text-xs font-bold tracking-wide">We calculated your literacy proficiency levels</p>
          </div>

          {/* Level Result Display */}
          <div className="p-6 rounded-2xl bg-indigo-500/5 border border-card-border max-w-sm mx-auto shadow-inner">
            <span className="block text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Assigned Level</span>
            <span className="block text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-2">{levelTitle}</span>
            <span className="block text-xs text-text-muted mt-1 font-semibold">Proficiency Score: {Math.round(result.overall_score)}/100</span>
          </div>

          {/* Category Scores Grid */}
          <div className="grid grid-cols-2 gap-4 text-left max-w-md mx-auto bg-slate-500/5 p-6 rounded-2xl border border-card-border shadow-sm">
            <div>
              <span className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider">Vocabulary</span>
              <span className="text-base font-extrabold text-foreground">{Math.round(result.vocabulary_score)}%</span>
            </div>
            <div>
              <span className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider">Grammar</span>
              <span className="text-base font-extrabold text-foreground">{Math.round(result.grammar_score)}%</span>
            </div>
            <div>
              <span className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider">Reading</span>
              <span className="text-base font-extrabold text-foreground">{Math.round(result.reading_score)}%</span>
            </div>
            <div>
              <span className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider">Comprehension</span>
              <span className="text-base font-extrabold text-foreground">{Math.round(result.comprehension_score)}%</span>
            </div>
          </div>

          {/* Proceed button */}
          <div className="pt-2">
            <button
              onClick={() => router.push('/profile-setup?step=3')}
              className="w-full sm:w-auto inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95 cursor-pointer text-xs"
            >
              <Home className="h-4 w-4" />
              <span>{t('nav.dashboard')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderQuestionComponent = () => {
    if (!question) return null;

    const qProps = {
      question,
      selectedOption,
      onSelectOption: setSelectedOption,
      isAnswered: !!feedback,
      submitting,
      onSubmit: handleSubmitAnswer,
      feedback,
    };

    switch (question.question_type.toLowerCase()) {
      case 'pronunciation':
      case 'speaking':
        return (
          <PronunciationQuestion
            question={question}
            onSubmit={handlePronunciationSubmit}
            submitting={submitting}
            isAnswered={!!feedback}
          />
        );
      case 'listening':
        return <ListeningQuestion {...qProps} />;
      case 'alphabet':
      case 'alphabet_recognition':
        return <AlphabetQuestion {...qProps} />;
      case 'image_based':
      case 'picture':
      case 'picture_identification':
        return <PictureQuestion {...qProps} />;
      case 'vocabulary':
      case 'vocabulary_matching':
      case 'translation':
        return <VocabularyQuestion {...qProps} />;
      case 'word_completion':
      case 'completion':
        return <WordCompletionQuestion {...qProps} />;
      case 'reading':
      case 'comprehension':
      case 'reading_comprehension':
        return <ReadingComprehensionQuestion {...qProps} />;
      case 'grammar':
        return <GrammarQuestion {...qProps} />;
      case 'writing':
      case 'handwriting':
        return <WritingQuestion {...qProps} />;
      case 'sentence_ordering':
        return <SentenceOrderingQuestion {...qProps} />;
      case 'match_word':
      case 'drag_drop_matching':
        return <DragDropMatchingQuestion {...qProps} />;
      case 'fill_blank':
      case 'fill_in_the_blanks':
        return <FillBlanksQuestion {...qProps} />;
      default:
        return <VocabularyQuestion {...qProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-[#0b0f19] text-foreground flex flex-col justify-between p-6 relative overflow-hidden transition-colors duration-300">
      


      {/* Top Navbar */}
      <header className="max-w-2xl mx-auto w-full z-10 space-y-4">
        {/* Progress Bar Container */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold text-text-muted tracking-wider uppercase">
            <span>Progress: {progressPercent}%</span>
            <span>{estRemainingMinutes} min remaining</span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Adaptive Badges Header Row */}
        <div className="flex items-center justify-between py-2 border-b border-card-border/10">
          <div className="flex flex-col">
            <span className="font-extrabold text-[11px] text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">
              Question {questionNumber}
            </span>
            <span className="text-[10px] text-text-muted font-bold">
              {question ? getSkillLabel(question.question_type) : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Glowing Active AI Indicator */}
            <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[9px] font-extrabold uppercase animate-pulse">
              <Activity className="h-3 w-3 animate-spin" style={{ animationDuration: '3s' }} />
              <span>AI Adaptive Active</span>
            </div>

            {question && question.question_type !== 'listening' && (
              <button
                onClick={speakQuestion}
                className="p-2 rounded-xl border border-card-border hover:bg-slate-500/5 text-indigo-600 dark:text-indigo-400 shadow-sm cursor-pointer active:scale-95 transition-all outline-none"
                title="Hear question"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Question Display */}
      <main className="flex-1 max-w-2xl mx-auto w-full flex items-center justify-center py-4 z-10">
        <div className="w-full glass-panel rounded-3xl p-8 flex flex-col justify-between min-h-[420px] shadow-xl relative">
          
          {renderQuestionComponent()}

          {/* Footer Action Card */}
          <div className="border-t border-card-border/10 pt-6 mt-6">
            {feedback ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs md:text-sm font-bold">
                  {feedback.isCorrect ? (
                    <div className="flex items-center gap-2 text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="h-4.5 w-4.5" />
                      Correct! Great job.
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-rose-600 bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20">
                      <AlertTriangle className="h-4.5 w-4.5" />
                      Keep going! You are doing great.
                    </div>
                  )}
                </div>
                
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-500/10 active:scale-95 transition-all cursor-pointer text-xs"
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              (!question || (question.question_type.toLowerCase() !== 'pronunciation' && question.question_type.toLowerCase() !== 'speaking')) && (
                <button
                  disabled={!selectedOption || submitting}
                  onClick={handleSubmitAnswer}
                  className="w-full py-3.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/10 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <span>Submit Answer</span>
                  )}
                </button>
              )
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-[10px] text-text-muted font-bold py-4 z-10 tracking-widest uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
        <span>NeoLearner Adaptive Studio</span>
      </footer>
    </div>
  );
}
