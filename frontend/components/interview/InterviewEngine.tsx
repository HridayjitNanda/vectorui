'use client';

import { useEffect } from 'react';
import { useInterviewState } from '@/hooks/useInterviewState';
import BusinessSearch from './BusinessSearch';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import AnalyzingScreen from './AnalyzingScreen';
import { getCurrentPhase, getOverallProgress } from '@/lib/interview/questionEngine';

export default function InterviewEngine() {
  const {
    state,
    isHydrated,
    currentQuestion,
    currentAnswer,
    startInterview,
    beginQuestions,
    setAnswer,
    goNext,
    goPrev,
  } = useInterviewState();

  // Handle 'loading' phase transition
  useEffect(() => {
    if (state.flowPhase === 'loading') {
      const timer = setTimeout(() => {
        beginQuestions();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [state.flowPhase, beginQuestions]);

  if (!isHydrated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-brand-coral border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Phase 1: Search / Idea Input
  if (state.flowPhase === 'search') {
    return (
      <div className="py-12 px-4 sm:px-6">
        <BusinessSearch onSubmit={(business) => startInterview(business)} />
      </div>
    );
  }

  // Phase 2: Brief AI Preparation Loading
  if (state.flowPhase === 'loading') {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-gradient-coral flex items-center justify-center text-2xl shadow-coral animate-bounce mb-6">
          🧠
        </div>
        <h2 className="font-heading font-extrabold text-2xl text-brand-blue mb-2">
          Building your custom interview...
        </h2>
        <p className="font-body text-text-secondary text-sm">
          Adapting questions for &ldquo;{state.businessType}&rdquo;
        </p>
      </div>
    );
  }

  // Phase 3: Analyzing Screen
  if (state.flowPhase === 'analyzing') {
    return <AnalyzingScreen />;
  }

  // Phase 4: Interview Questions
  if (state.flowPhase === 'interview' && currentQuestion) {
    const currentPhase = getCurrentPhase(state.questions, state.currentQuestionIndex);
    const progressPercent = getOverallProgress(state.questions, state.currentQuestionIndex);

    return (
      <div className="py-8 px-4 sm:px-6">
        <ProgressBar
          businessType={state.businessType}
          currentPhase={currentPhase}
          progressPercent={progressPercent}
        />

        <QuestionCard
          question={currentQuestion}
          questionIndex={state.currentQuestionIndex}
          totalQuestions={state.questions.length}
          answer={currentAnswer ?? ''}
          direction={state.direction}
          onAnswerChange={(val) => setAnswer(currentQuestion.id, val)}
          onNext={goNext}
          onPrev={goPrev}
          canPrev={state.currentQuestionIndex > 0}
        />
      </div>
    );
  }

  return null;
}
