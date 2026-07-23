'use client';

import { useState, useEffect, useCallback } from 'react';
import type {
  Question,
  AnswerMap,
  AnswerValue,
  InterviewState,
} from '@/types/interview';
import { detectBusinessCategory } from '@/lib/interview/businessCategories';
import { getActiveQuestions } from '@/lib/interview/questionEngine';

const STORAGE_KEY = 'vector_interview_v1';

function loadFromStorage(): Partial<InterviewState> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<InterviewState>) : null;
  } catch {
    return null;
  }
}

function saveToStorage(state: InterviewState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage not available */
  }
}

export function clearInterviewStorage(): void {
  try {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* ignore */
  }
}

const initialState: InterviewState = {
  businessType: '',
  businessCategory: null,
  currentQuestionIndex: 0,
  answers: {},
  flowPhase: 'search',
  questions: [],
  direction: 'forward',
};

export function useInterviewState() {
  const [state, setState] = useState<InterviewState>(initialState);
  const [isHydrated, setIsHydrated] = useState(false);

  /* ── Initialize fresh state or restore active session ─── */
  useEffect(() => {
    // Check if user came with a resume flag or ongoing session
    const saved = loadFromStorage();
    if (
      saved &&
      saved.businessType &&
      saved.businessCategory &&
      saved.answers &&
      saved.flowPhase === 'interview' &&
      typeof saved.currentQuestionIndex === 'number'
    ) {
      const questions = getActiveQuestions(saved.businessCategory, saved.answers);
      setState({
        ...initialState,
        ...saved,
        questions,
        flowPhase: 'interview',
      });
    } else {
      // Force clean fresh start at Step 1 (Search / Idea Selection)
      clearInterviewStorage();
      setState(initialState);
    }
    setIsHydrated(true);
  }, []);

  /* ── Auto-save on meaningful state changes ─── */
  useEffect(() => {
    if (isHydrated && state.flowPhase !== 'search') {
      saveToStorage(state);
    }
  }, [state, isHydrated]);

  /* ── Actions ─────────────────────────────── */

  /** Restart interview from Step 1 */
  const restartInterview = useCallback(() => {
    clearInterviewStorage();
    setState(initialState);
  }, []);

  /** Step 1 submit: detect category, generate questions, enter loading phase */
  const startInterview = useCallback((businessType: string) => {
    const category = detectBusinessCategory(businessType);
    const questions = getActiveQuestions(category, {});
    setState({
      ...initialState,
      businessType,
      businessCategory: category,
      questions,
      flowPhase: 'loading',
      direction: 'forward',
    });
  }, []);

  /** Called after loading animation completes */
  const beginQuestions = useCallback(() => {
    setState((prev) => ({
      ...prev,
      flowPhase: 'interview',
      currentQuestionIndex: 0,
    }));
  }, []);

  /** Update an answer in state and recompute active questions */
  const setAnswer = useCallback((questionId: string, value: AnswerValue) => {
    setState((prev) => {
      const newAnswers = { ...prev.answers, [questionId]: value };
      const newQuestions = getActiveQuestions(prev.businessCategory || 'generic', newAnswers);
      return {
        ...prev,
        answers: newAnswers,
        questions: newQuestions,
      };
    });
  }, []);

  /** Go to next question or trigger analyzing phase */
  const goNext = useCallback(() => {
    setState((prev) => {
      const nextIdx = prev.currentQuestionIndex + 1;
      if (nextIdx >= prev.questions.length) {
        return { ...prev, flowPhase: 'analyzing', direction: 'forward' };
      }
      return { ...prev, currentQuestionIndex: nextIdx, direction: 'forward' };
    });
  }, []);

  /** Go to previous question or back to search */
  const goPrev = useCallback(() => {
    setState((prev) => {
      const prevIdx = prev.currentQuestionIndex - 1;
      if (prevIdx < 0) {
        return { ...prev, flowPhase: 'search', direction: 'backward' };
      }
      return { ...prev, currentQuestionIndex: prevIdx, direction: 'backward' };
    });
  }, []);

  const currentQuestion: Question | undefined = state.questions[state.currentQuestionIndex];
  const currentAnswer: AnswerValue | undefined = currentQuestion ? state.answers[currentQuestion.id] : undefined;

  return {
    state,
    isHydrated,
    currentQuestion,
    currentAnswer,
    restartInterview,
    startInterview,
    beginQuestions,
    setAnswer,
    goNext,
    goPrev,
  };
}
