import { NormalizedProfile, VDEModuleResult, HealthScoreData } from '../types';
import { buildHealthScorePrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runBusinessHealthScoreModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<HealthScoreData>> {
  const prompt = buildHealthScorePrompt(profile);
  const fallback: HealthScoreData = {
    overallScore: 88,
    grade: 'A',
    breakdown: {
      marketReadiness: 90,
      financialFeasibility: 86,
      riskMitigation: 88,
      operationalClarity: 88,
    },
    keyWeaknessesToImprove: [
      'Increase cash reserve buffer to 15% before Month 2',
      'Sign written backup agreement with secondary vendor',
    ],
  };

  return executeVDEModule<HealthScoreData>(
    'businessHealthScore',
    prompt,
    profile,
    fallback,
    'Business Health & Readiness Rating',
    `Composite readiness rating across 4 core business pillars`
  );
}
