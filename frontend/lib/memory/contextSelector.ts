import { loadMemoryStore } from './memoryStore';
import { MemoryStore } from './types';

/**
 * Context Selector — filters and selects ONLY the most relevant memories for AI prompts
 * to maintain fast performance and focused context windows.
 */
export function getSelectedMemoryContext(_queryOrTopic?: string): Partial<MemoryStore> {
  const store = loadMemoryStore();

  // Filter relevant decisions
  const relevantDecisions = store.decisions
    .filter((d) => d.status === 'Accepted')
    .slice(0, 5);

  // Filter active preferences
  const activePreferences = store.preferences
    .filter((p) => p.status === 'Active')
    .slice(0, 4);

  // Recent timeline events
  const recentEvents = store.timeline.slice(0, 5);

  return {
    decisions: relevantDecisions,
    preferences: activePreferences,
    timeline: recentEvents,
    confidence: store.confidence,
  };
}
