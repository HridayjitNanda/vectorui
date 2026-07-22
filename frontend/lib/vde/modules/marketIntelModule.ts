import { NormalizedProfile, VDEModuleResult, MarketIntelData } from '../types';
import { buildMarketPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runMarketIntelModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<MarketIntelData>> {
  const prompt = buildMarketPrompt(profile);
  const fallback: MarketIntelData = {
    demandScore: 82,
    growthTrend: '+15% YoY Segment Growth',
    marketSaturation: 'Medium',
    targetCustomerSize: `Targeting 100,000+ active buyers in ${profile.city}`,
    industryOutlook: 'Positive expansion phase across tier 1/2 hubs',
    opportunityScore: '8.2 / 10 Strong Market Entry Window',
  };

  return executeVDEModule<MarketIntelData>(
    'marketIntel',
    prompt,
    profile,
    fallback,
    'Market Intelligence & Demand Analysis',
    `Market size, growth velocity, and consumer demand in ${profile.city}`
  );
}
