'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import ActivityProgress from './ActivityProgress';
import MultipleChoiceActivity from './MultipleChoiceActivity';
import FillBlankActivity from './FillBlankActivity';
import MatchingActivity from './MatchingActivity';
import ArrangeSentenceActivity from './ArrangeSentenceActivity';
import ListeningActivity from './ListeningActivity';
import ImageActivity from './ImageActivity';
import ReadingActivity from './ReadingActivity';
import PronunciationActivity from './PronunciationActivity';
import WritingActivity from './WritingActivity';
import FeedbackCard from './FeedbackCard';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

interface ActivityRendererProps {
  lessonId: string;
  onAllCompleted: () => void;
}

export default function ActivityRenderer({ lessonId, onAllCompleted }: ActivityRendererProps) {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<any[]>([]);
  const [activeActivityIndex, setActiveActivityIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; explanation?: string; correctAnswer?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch activities on mount
  useEffect(() => {
    async function loadActivities() {
      if (!lessonId) return;
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/curriculum/activity/lesson/${lessonId}`);
        const data = res.data || [];
        setActivities(data);

        if (data.length > 0) {
          // Fetch progress for first activity
          try {
            const progRes = await api.get(`/curriculum/activity/${data[0].id}/progress`);
            if (progRes.data) {
              setAnswers(progRes.data.answers || {});
            }
          } catch (pErr) {
            console.warn('No existing activity progress:', pErr);
          }
        }
      } catch (err: any) {
        console.error('Failed to fetch activities:', err);
        setError('Failed to load activities for this lesson.');
      } finally {
        setLoading(false);
      }
    }
    loadActivities();
  }, [lessonId]);

  if (loading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center space-y-2">
        <div className="h-6 w-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-semibold text-text-muted">Loading activities...</span>
      </div>
    );
  }

  if (error || activities.length === 0) {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mx-auto">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <h4 className="text-sm font-bold text-foreground">No Activities Found</h4>
        <p className="text-xs text-text-muted">All practice activities have been completed or are unavailable.</p>
        <button
          onClick={onAllCompleted}
          className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
        >
          Proceed to Summary
        </button>
      </div>
    );
  }

  const activeActivity = activities[activeActivityIndex];
  const questions = activeActivity.questions || [];
  const currentQuestion = questions[0]; // Each activity has primary question

  if (!currentQuestion) {
    return (
      <div className="py-6 text-center">
        <p className="text-xs text-text-muted">No questions seeded for activity.</p>
        <button onClick={onAllCompleted} className="mt-4 px-4 py-2 bg-indigo-600 text-white text-xs rounded-xl">
          Next
        </button>
      </div>
    );
  }

  const savedAnswer = answers[currentQuestion.id];
  const isSubmitted = Boolean(feedback !== null || savedAnswer !== undefined);

  // Handle Answer Submission
  const handleAnswerSubmit = async (answer: any, isCorrect: boolean) => {
    // 1. Store answer locally
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));

    // 2. Set feedback banner state
    setFeedback({
      isCorrect,
      explanation: currentQuestion.explanation,
      correctAnswer: currentQuestion.correct_answer
    });

    // 3. Post answer to backend
    try {
      await api.post('/curriculum/activity/answer', {
        activity_id: activeActivity.id,
        question_id: currentQuestion.id,
        answer
      });
    } catch (postErr) {
      console.error('Failed to post activity answer:', postErr);
    }
  };

  // Handle Advancing to Next Activity
  const handleNextActivity = async () => {
    setFeedback(null);

    // Save progress position
    try {
      await api.put('/curriculum/activity/progress', {
        activity_id: activeActivity.id,
        current_question: 1,
        answers
      });
    } catch (putErr) {
      console.error('Failed to update activity progress:', putErr);
    }

    if (activeActivityIndex < activities.length - 1) {
      setActiveActivityIndex(prev => prev + 1);
    } else {
      // All activities completed!
      onAllCompleted();
    }
  };

  return (
    <div className="space-y-6">
      <ActivityProgress
        currentIndex={activeActivityIndex}
        totalActivities={activities.length}
        activityTitle={activeActivity.title}
        activityType={activeActivity.activity_type}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeActivity.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {(() => {
            switch (activeActivity.activity_type) {
              case 'MULTIPLE_CHOICE':
                return (
                  <MultipleChoiceActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'FILL_BLANK':
                return (
                  <FillBlankActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'MATCHING':
                return (
                  <MatchingActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'ARRANGE_SENTENCE':
                return (
                  <ArrangeSentenceActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'LISTENING':
                return (
                  <ListeningActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'IMAGE_IDENTIFY':
                return (
                  <ImageActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'READING':
                return (
                  <ReadingActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'PRONUNCIATION':
                return (
                  <PronunciationActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              case 'WRITING':
                return (
                  <WritingActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
              default:
                return (
                  <MultipleChoiceActivity
                    question={currentQuestion}
                    onAnswerSubmit={handleAnswerSubmit}
                    isSubmitted={isSubmitted}
                    savedAnswer={savedAnswer}
                  />
                );
            }
          })()}

          {/* Feedback Card Banner */}
          {feedback && (
            <FeedbackCard
              isCorrect={feedback.isCorrect}
              explanation={feedback.explanation}
              correctAnswer={feedback.correctAnswer}
              onNext={handleNextActivity}
              nextText={activeActivityIndex === activities.length - 1 ? 'Finish Activities' : 'Next Activity'}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
