import { NormalizedProfile, VDEModuleResult, CompetitionIntelData } from '../types';
import { buildCompetitionPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runCompetitionIntelModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<CompetitionIntelData>> {
  const prompt = buildCompetitionPrompt(profile);
  const fallback: CompetitionIntelData = {
    competitors: [
      {
        name: 'Established Legacy Brand A',
        rating: 4.4,
        strengths: ['Brand Heritage', 'Wide Distribution'],
        weaknesses: ['High Price Markup', 'Slow Customer Service'],
        complaints: 'Customers cite poor post-purchase communication',
        expectations: 'Want faster delivery and modern customer support',
      },
      {
        name: 'Regional Competitor B',
        rating: 4.1,
        strengths: ['Local Presence', 'Competitive Price'],
        weaknesses: ['Inconsistent Packaging Quality'],
        complaints: 'Stock out delays during peak demand',
        expectations: 'Consistent product quality and transparent shipping',
      },
    ],
    biggestOpportunity: `Position as the fastest, most reliable premium alternative in ${profile.city}`,
  };

  return executeVDEModule<CompetitionIntelData>(
    'competitionIntel',
    prompt,
    profile,
    fallback,
    'Competitive Intelligence & Market Gap Analysis',
    `Competitor matrix and differentiation opportunity for ${profile.businessName}`
  );
}
