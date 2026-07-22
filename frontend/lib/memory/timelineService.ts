import { loadMemoryStore, saveMemoryStore } from './memoryStore';
import { BusinessTimelineEvent, TimelineEventCategory } from './types';

export function logTimelineEvent(
  title: string,
  category: TimelineEventCategory,
  description: string,
  metadata?: Record<string, unknown>
): BusinessTimelineEvent[] {
  const store = loadMemoryStore();
  const newEvent: BusinessTimelineEvent = {
    id: `event-${Date.now()}`,
    timestamp: 'Just now',
    title,
    category,
    description,
    metadata,
  };
  const updatedTimeline = [newEvent, ...store.timeline];
  const updatedStore = { ...store, timeline: updatedTimeline };
  saveMemoryStore(updatedStore);
  return updatedTimeline;
}
