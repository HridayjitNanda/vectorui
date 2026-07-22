import { loadMemoryStore } from './memoryStore';

export function getRecommendationExplanation(recommendationTitle: string): {
  recommendationTitle: string;
  rationale: string;
  referencedDecisions: string[];
  referencedPreferences: string[];
} {
  const store = loadMemoryStore();
  const activePrefs = store.preferences.filter((p) => p.status === 'Active');
  const acceptedDecs = store.decisions.filter((d) => d.status === 'Accepted');

  const prefText = activePrefs.length > 0 ? activePrefs[0].label.toLowerCase() : 'prioritized quality over cost';
  const decText = acceptedDecs.length > 0 ? acceptedDecs[0].decisionTitle : 'Online Storefront First';

  return {
    recommendationTitle,
    rationale: `We recommend ${recommendationTitle} because your previous decisions consistently (${prefText}) and adopted "${decText}". This aligns with your current capital allocation strategy.`,
    referencedDecisions: acceptedDecs.map((d) => d.decisionTitle),
    referencedPreferences: activePrefs.map((p) => p.label),
  };
}
