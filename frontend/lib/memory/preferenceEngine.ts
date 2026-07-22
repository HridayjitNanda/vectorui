import { loadMemoryStore, saveMemoryStore } from './memoryStore';
import { UserPreferencePattern, DecisionMemoryRecord } from './types';

export function forgetUserPreference(preferenceId: string): UserPreferencePattern[] {
  const store = loadMemoryStore();
  const updatedPrefs = store.preferences.map((p) =>
    p.id === preferenceId ? { ...p, status: 'Forgotten' as const } : p
  );
  saveMemoryStore({ ...store, preferences: updatedPrefs });
  return updatedPrefs;
}

export function deleteDecisionRecord(decisionId: string): DecisionMemoryRecord[] {
  const store = loadMemoryStore();
  const updatedDecs = store.decisions.filter((d) => d.id !== decisionId);
  saveMemoryStore({ ...store, decisions: updatedDecs });
  return updatedDecs;
}

export function resetAllMemory(): void {
  try {
    localStorage.removeItem('vector_vme_store_v1');
    localStorage.removeItem('vector_workspace_decisions_v1');
  } catch { /* ignore */ }
}
