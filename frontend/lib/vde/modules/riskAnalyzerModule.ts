import { NormalizedProfile, VDEModuleResult, RiskAnalyzerData } from '../types';
import { buildRiskPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runRiskAnalyzerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<RiskAnalyzerData>> {
  const prompt = buildRiskPrompt(profile);
  const fallback: RiskAnalyzerData = [
    {
      category: 'Financial / Cash Flow',
      level: 'High',
      probability: '30%',
      prevention: 'Cap initial inventory spend to 35% of total budget and hold 10% emergency reserve.',
    },
    {
      category: 'Supply Chain Delay',
      level: 'Medium',
      probability: '20%',
      prevention: 'Pre-qualify backup vendor before launch to prevent stockout bottlenecks.',
    },
    {
      category: 'Customer Acquisition Cost',
      level: 'Medium',
      probability: '25%',
      prevention: 'Combine influencer product seeding with targeted paid ads to diversify channels.',
    },
    {
      category: 'Legal Compliance',
      level: 'Low',
      probability: '10%',
      prevention: 'Complete GST and basic local business registration prior to commercial sales.',
    },
  ];

  return executeVDEModule<RiskAnalyzerData>(
    'riskAnalyzer',
    prompt,
    profile,
    fallback,
    'Risk Analyzer & Mitigation Framework',
    `Risk identification and mitigation guidelines for ${profile.businessType}`
  );
}
