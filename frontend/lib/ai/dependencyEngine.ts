import { AgentKey, BusinessProfile, VersionDiff } from './types';

const PARAMETER_DEPENDENCIES: Record<string, AgentKey[]> = {
  budget: ['budgetAllocation', 'suppliers', 'roadmap', 'recommendations', 'alternatives'],
  budgetFormatted: ['budgetAllocation', 'suppliers', 'roadmap', 'recommendations', 'alternatives'],
  budgetValue: ['budgetAllocation', 'suppliers', 'roadmap', 'recommendations', 'alternatives'],
  location: ['locationIntel', 'competition', 'marketResearch', 'suppliers', 'ifIWereYou'],
  city: ['locationIntel', 'competition', 'marketResearch', 'suppliers', 'ifIWereYou'],
  targetAudience: ['marketResearch', 'competition', 'recommendations', 'ifIWereYou'],
  target_age: ['marketResearch', 'competition', 'recommendations', 'ifIWereYou'],
  target_customers: ['marketResearch', 'competition', 'recommendations', 'ifIWereYou'],
  businessModel: ['summary', 'locationIntel', 'budgetAllocation', 'roadmap', 'alternatives'],
  isOnline: ['summary', 'locationIntel', 'budgetAllocation', 'roadmap', 'alternatives'],
  launchDate: ['roadmap', 'recommendations'],
  timeline: ['roadmap', 'recommendations'],
};

export function getAffectedAgents(changedFields: string[]): AgentKey[] {
  const affectedSet = new Set<AgentKey>();

  for (const field of changedFields) {
    const agents = PARAMETER_DEPENDENCIES[field];
    if (agents) {
      agents.forEach((a) => affectedSet.add(a));
    } else {
      // Default fallback if unknown parameter field: update summary and recommendations
      affectedSet.add('summary');
      affectedSet.add('recommendations');
    }
  }

  return Array.from(affectedSet);
}

export function buildVersionDiff(
  oldProfile: BusinessProfile,
  newProfile: BusinessProfile,
  changedFields: string[]
): VersionDiff {
  const affectedAgents = getAffectedAgents(changedFields);

  const details = changedFields.map((field) => {
    const oldVal = String(((oldProfile as unknown) as Record<string, unknown>)[field] ?? ((oldProfile.rawAnswers as unknown) as Record<string, unknown>)[field] ?? 'Default');
    const newVal = String(((newProfile as unknown) as Record<string, unknown>)[field] ?? ((newProfile.rawAnswers as unknown) as Record<string, unknown>)[field] ?? 'Updated');

    return {
      field,
      oldValue: oldVal,
      newValue: newVal,
      impactDescription: `Triggered partial regeneration of ${affectedAgents.join(', ')}.`,
    };
  });

  const summary = `Parameter update (${changedFields.join(', ')}) triggered smart partial recalculation for ${affectedAgents.length} AI strategy agents.`;

  return {
    changedFields,
    affectedAgents,
    summary,
    details,
  };
}
