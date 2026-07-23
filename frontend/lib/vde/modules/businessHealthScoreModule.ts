import { NormalizedProfile, VDEModuleResult, HealthScoreData } from '../types';
import { buildHealthScorePrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

function computeDynamicHealthScore(profile: NormalizedProfile): HealthScoreData {
  let baseScore = 82;
  const ind = (profile.industry || profile.businessType || '').toLowerCase();
  
  if (ind.includes('saas') || ind.includes('ai') || ind.includes('tech') || ind.includes('software')) {
    baseScore = 89;
  } else if (ind.includes('fashion') || ind.includes('apparel') || ind.includes('d2c')) {
    baseScore = 84;
  } else if (ind.includes('cafe') || ind.includes('food') || ind.includes('restaurant')) {
    baseScore = 78;
  } else if (ind.includes('fitness') || ind.includes('gym')) {
    baseScore = 81;
  }

  if (profile.budgetValue >= 1000000) baseScore += 4;
  else if (profile.budgetValue >= 500000) baseScore += 2;
  else if (profile.budgetValue < 150000) baseScore -= 5;

  let hash = 0;
  for (let i = 0; i < profile.businessName.length; i++) {
    hash = (hash << 5) - hash + profile.businessName.charCodeAt(i);
  }
  const variance = (Math.abs(hash) % 7) - 3;
  const overallScore = Math.min(96, Math.max(68, baseScore + variance));

  const grade = overallScore >= 90 ? 'A+' : overallScore >= 82 ? 'A' : overallScore >= 75 ? 'B' : 'C';

  return {
    overallScore,
    grade,
    breakdown: {
      marketReadiness: Math.min(98, overallScore + 2),
      financialFeasibility: Math.max(65, overallScore - 4),
      riskMitigation: overallScore - 1,
      operationalClarity: overallScore + 1,
    },
    keyWeaknessesToImprove: [
      `Increase cash reserve buffer for ${profile.businessName} to 18% before Month 2`,
      `Finalize secondary vendor contracts in ${profile.city}`,
    ],
  };
}

export async function runBusinessHealthScoreModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<HealthScoreData>> {
  const prompt = buildHealthScorePrompt(profile);
  const fallback = computeDynamicHealthScore(profile);

  return executeVDEModule<HealthScoreData>(
    'businessHealthScore',
    prompt,
    profile,
    fallback,
    'Business Health & Readiness Rating',
    `Composite readiness rating across 4 core business pillars for ${profile.businessName}`
  );
}
