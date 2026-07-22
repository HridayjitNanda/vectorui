import { NormalizedProfile, VDEModuleResult, BusinessSummaryData } from '../types';
import { buildSummaryPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runBusinessSummaryModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<BusinessSummaryData>> {
  const prompt = buildSummaryPrompt(profile);
  const fallback: BusinessSummaryData = {
    goal: `Establish a market-leading ${profile.businessType} in ${profile.city}`,
    targetAudience: profile.targetAudience,
    businessModel: profile.businessModel,
    launchTimeline: profile.timeline,
    priority: 'Month 1 Product-Market Fit',
    usp: `Premium quality ${profile.businessType} tailored for ${profile.city} customers`,
  };

  return executeVDEModule<BusinessSummaryData>(
    'businessSummary',
    prompt,
    profile,
    fallback,
    'Executive Business Summary',
    `High-level strategic positioning for ${profile.businessName}`
  );
}
