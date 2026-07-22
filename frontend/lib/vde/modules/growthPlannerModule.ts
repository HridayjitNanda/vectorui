import { NormalizedProfile, VDEModuleResult, GrowthPlannerData } from '../types';
import { buildGrowthPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runGrowthPlannerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<GrowthPlannerData>> {
  const prompt = buildGrowthPrompt(profile);
  const fallback: GrowthPlannerData = {
    primaryChannel: 'Meta/Social Commerce & Micro-Influencers',
    scalabilityRating: 'High (8.8/10)',
    milestones: [
      {
        phase: 'Phase 1: PMF (Months 1-3)',
        targetMetric: '100 Happy Customers & 25% Repeat Rate',
        actionItems: ['Collect testimonials', 'Optimize conversion rate > 2%', 'Launch referral incentives'],
        estimatedTimeframe: '90 Days',
      },
      {
        phase: 'Phase 2: Channel Scale (Months 4-6)',
        targetMetric: '₹2,00,000 Monthly Revenue',
        actionItems: ['Scale winning ad creatives', 'Introduce 2 complementary SKUs', 'Expand local stockists'],
        estimatedTimeframe: '180 Days',
      },
      {
        phase: 'Phase 3: Omnichannel (Months 7-12)',
        targetMetric: 'Pan-India Distribution',
        actionItems: ['List on quick-commerce marketplaces', 'Explore B2B bulk orders', 'Reinvest operating profits'],
        estimatedTimeframe: '365 Days',
      },
    ],
  };

  return executeVDEModule<GrowthPlannerData>(
    'growthPlanner',
    prompt,
    profile,
    fallback,
    'Post-Launch Growth & Scaling Blueprint',
    `Post-launch growth trajectory to reach ${profile.growthGoal || 'Market Leadership'}`
  );
}
