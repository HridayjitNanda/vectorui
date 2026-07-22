import { NormalizedProfile, ChangeLogEntry } from './types';
import { getAffectedModulesForFields } from './registry';

/**
 * Compares two profiles and generates audit log entries mapping parameter edits to affected VDE modules.
 */
export function buildChangeLogEntries(
  oldProfile: NormalizedProfile,
  newProfile: NormalizedProfile,
  changedFields: string[]
): ChangeLogEntry[] {
  const affectedModules = getAffectedModulesForFields(changedFields);

  return changedFields.map((field) => {
    const oldVal = String(
      ((oldProfile as unknown) as Record<string, unknown>)[field] ??
      ((oldProfile.rawAnswers as unknown) as Record<string, unknown>)[field] ??
      'Initial'
    );
    const newVal = String(
      ((newProfile as unknown) as Record<string, unknown>)[field] ??
      ((newProfile.rawAnswers as unknown) as Record<string, unknown>)[field] ??
      'Updated'
    );

    return {
      id: `change-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      field,
      oldValue: oldVal,
      newValue: newVal,
      affectedModules,
      summary: `Updating '${field}' from '${oldVal}' to '${newVal}' triggered recomputation of ${affectedModules.length} VDE modules: ${affectedModules.join(', ')}.`,
    };
  });
}
