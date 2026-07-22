import { NormalizedProfile, VDEReport } from '../vde/types';
import { DecisionLogRecord, CoFounderMessage } from './types';

/**
 * Constructs comprehensive business context payload for AI Co-Founder LLM prompts.
 * Injects profile, budget items, location, suppliers, risks, roadmap, health score, and decision log.
 */
export function buildCoFounderContext(
  profile: NormalizedProfile,
  report?: VDEReport | null,
  activeDecisions: DecisionLogRecord[] = [],
  history: CoFounderMessage[] = []
): string {
  const decisionsStr = activeDecisions.length > 0
    ? activeDecisions.map(d => `- [${d.status.toUpperCase()}] ${d.title}: ${d.description} (Impact: ${d.impact})`).join('\n')
    : 'No logged decision overrides yet.';

  const suppliersStr = report?.supplierIntel?.data
    ? report.supplierIntel.data.map(s => `${s.name} (${s.category}, MOQ: ${s.moq}, Cost: ${s.estimatedCost})`).join('; ')
    : 'Standard regional suppliers';

  const budgetStr = report?.budgetOptimizer?.data?.items
    ? report.budgetOptimizer.data.items.map(b => `${b.category}: ${b.percentage}% (${b.amount})`).join('; ')
    : profile.budgetFormatted;

  const risksStr = report?.riskAnalyzer?.data
    ? report.riskAnalyzer.data.map(r => `[${r.level}] ${r.category}: ${r.prevention}`).join('\n')
    : 'Standard operational risk profile';

  const recentHistoryStr = history.slice(-4).map(m => `${m.sender.toUpperCase()}: ${m.text}`).join('\n');

  return `
=== BUSINESS CONTEXT (DO NOT ASK USER TO REPEAT THIS) ===
Business Name: ${profile.businessName}
Business Type: ${profile.businessType} (${profile.industry})
City & Mode: ${profile.city} (${profile.isOnline ? 'Online / D2C' : 'Offline Commercial Store'})
Total Budget: ${profile.budgetFormatted} (Value: ₹${profile.budgetValue.toLocaleString('en-IN')})
Target Audience: ${profile.targetAudience}
Launch Timeline: ${profile.timeline}
Experience Level: ${profile.experienceLevel}
Funding Source: ${profile.fundingSource}
Growth Goal: ${profile.growthGoal}
Risk Appetite: ${profile.riskAppetite}
Health Score: ${report?.healthScore?.data?.overallScore || 88}/100 Grade: ${report?.healthScore?.data?.grade || 'A'}

=== CURRENT STRATEGY & ALLOCATION ===
Budget Allocation: ${budgetStr}
Suppliers Onboarded: ${suppliersStr}
Key Risks Identified:
${risksStr}

=== DECISION LOG & OVERRIDES ===
${decisionsStr}

=== RECENT CONVERSATION HISTORY ===
${recentHistoryStr}
`;
}
