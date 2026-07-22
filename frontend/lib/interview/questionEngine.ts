import type { Question, AnswerMap, BusinessCategory, InterviewPhase } from '@/types/interview';
import { questionBank } from './questionBank';

/** Filter questions whose conditions pass given the current answers */
export function getActiveQuestions(category: BusinessCategory, answers: AnswerMap): Question[] {
  const questions = questionBank[category] ?? questionBank.generic;
  return questions.filter((q) => !q.condition || q.condition(answers));
}

/** Returns the phase of a given question index */
export function getCurrentPhase(
  questions: Question[],
  index: number,
): InterviewPhase {
  return questions[index]?.phase ?? 'details';
}

/** Overall progress 0-100 */
export function getOverallProgress(questions: Question[], index: number): number {
  if (questions.length === 0) return 0;
  return Math.round(((index + 1) / questions.length) * 100);
}

/** Maps a phase to its display order (0-indexed, idea=0 always done) */
export const PHASE_ORDER: Record<InterviewPhase, number> = {
  details: 1,
  operations: 2,
  marketing: 3,
  goals: 4,
};

export const PHASE_LABELS: Record<InterviewPhase, string> = {
  details: 'Business Details',
  operations: 'Operations',
  marketing: 'Marketing',
  goals: 'Goals',
};
