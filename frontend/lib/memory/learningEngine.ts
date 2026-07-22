import { loadMemoryStore } from './memoryStore';
import { ConfidenceMetrics } from './types';

export function computeConfidenceMetrics(): ConfidenceMetrics {
  const store = loadMemoryStore();
  const decisionCount = store.decisions.length;
  const activePrefCount = store.preferences.filter((p) => p.status === 'Active').length;

  const knowledgeLevelScore = Math.min(60 + decisionCount * 5 + activePrefCount * 4, 98);
  const recommendationAccuracy = Math.min(75 + decisionCount * 3, 96);

  return {
    knowledgeLevelScore,
    recommendationAccuracy,
    totalDecisionsTracked: decisionCount,
    confidenceTrend: 'Improving',
    learningVelocity: `Fast (+${Math.min(decisionCount * 2 + 5, 20)}% this week)`,
  };
}
