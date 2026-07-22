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
    localStorage.removeItem(STORAGE_KEY);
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

  /* ── Restore from localStorage on mount ─── */
  useEffect(() => {
    const saved = loadFromStorage();
    if (
      saved &&
      saved.businessCategory &&
      saved.answers &&
      saved.flowPhase &&
      saved.flowPhase !== 'complete' &&
      saved.flowPhase !== 'analyzing' // restart from interview if refreshed during analyzing
    ) {
      const questions = getActiveQuestions(saved.businessCategory, saved.answers);
      setState({
        ...initialState,
        ...saved,
        questions,
        flowPhase: saved.flowPhase,
      });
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
    setState((prev) => ({ ...prev, flowPhase: 'interview' }));
  }, []);

  /** Set an answer and recalculate active questions (for conditional logic) */
  const setAnswer = useCallback((questionId: string, value: AnswerValue) => {
    setState((prev) => {
      const newAnswers: AnswerMap = { ...prev.answers, [questionId]: value };

      // Recalculate active questions — conditions may change
      const newQuestions: Question[] = prev.businessCategory
        ? getActiveQuestions(prev.businessCategory, newAnswers)
        : prev.questions;

      // Keep currentQuestionIndex pointing to the same question by ID
      const currentQId = prev.questions[prev.currentQuestionIndex]?.id;
      const newIndex = currentQId
        ? Math.max(0, newQuestions.findIndex((q) => q.id === currentQId))
        : 0;

      return {
        ...prev,
        answers: newAnswers,
        questions: newQuestions,
        currentQuestionIndex: newIndex,
      };
    });
  }, []);

  /** Move to next question or transition to analyzing */
  const goNext = useCallback(() => {
    setState((prev) => {
      if (prev.currentQuestionIndex >= prev.questions.length - 1) {
        return { ...prev, flowPhase: 'analyzing', direction: 'forward' };
      }
      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        direction: 'forward',
      };
    });
  }, []);

  /** Move to previous question */
  const goPrev = useCallback(() => {
    setState((prev) => {
      if (prev.currentQuestionIndex === 0) return prev;
      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1,
        direction: 'backward',
      };
    });
  }, []);

  /** Full reset */
  const resetInterview = useCallback(() => {
    clearInterviewStorage();
    setState(initialState);
  }, []);

  /* ── Derived values ───────────────────────── */
  const currentQuestion: Question | null =
    state.questions[state.currentQuestionIndex] ?? null;

  const currentAnswer: AnswerValue =
    currentQuestion ? (state.answers[currentQuestion.id] ?? null) : null;

  return {
    state,
    isHydrated,
    currentQuestion,
    currentAnswer,
    startInterview,
    beginQuestions,
    setAnswer,
    goNext,
    goPrev,
    resetInterview,
  };
}
