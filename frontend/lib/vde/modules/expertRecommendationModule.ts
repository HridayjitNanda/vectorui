import { NormalizedProfile, VDEModuleResult, ExpertRecommendationData } from '../types';
import { buildExpertPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runExpertRecommendationModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<ExpertRecommendationData>> {
  const prompt = buildExpertPrompt(profile);
  const fallback: ExpertRecommendationData = {
    headline: 'Launch Lean, Validate Demand First, Then Scale Inventory',
    advice: `If I were starting ${profile.businessName} with ${profile.budgetFormatted} in ${profile.city}, I would focus on a curated initial catalog and pre-launch waitlist to validate demand before committing capital to large inventory runs.`,
    keyDirectives: [
      'Directive 1: Secure a low 100-unit MOQ with vendors to preserve liquidity.',
      'Directive 2: Build a pre-launch waitlist of 200+ leads before ad scaling.',
      'Directive 3: Treat unboxing packaging as your primary organic marketing engine.',
    ],
    actionPlan: [
      'Week 1: Legal setup & sample ordering',
      'Week 2: Storefront & catalog photoshoot',
      'Week 3: Inventory QC & package assembly',
      'Week 4-5: Pre-launch waitlist & commercial launch',
    ],
  };

  return executeVDEModule<ExpertRecommendationData>(
    'expertRecommendation',
    prompt,
    profile,
    fallback,
    'Expert Mentor Directives & Recommendations',
    `High-impact directives from startup advisory panel`
  );
}
