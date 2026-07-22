import { NormalizedProfile, VDEModuleResult, AlternativeStrategiesData } from '../types';
import { buildAlternativesPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runAlternativeStrategiesModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<AlternativeStrategiesData>> {
  const prompt = buildAlternativesPrompt(profile);
  const fallback: AlternativeStrategiesData = [
    {
      name: 'Conservative (Bootstrapped Local Model)',
      pros: ['Zero external debt', '100% equity retention', 'Immediate profitability focus'],
      cons: ['Slower expansion speed', 'Lower initial reach'],
      tradeoffs: 'Trades scale speed for zero cash burn risk',
      bestFor: 'First-time founders seeking minimal financial risk',
    },
    {
      name: 'Balanced (Recommended Growth Path)',
      pros: ['Optimal risk-reward balance', 'Combines digital ads with local pop-ups', 'Strong capital efficiency'],
      cons: ['Requires strict weekly budget monitoring'],
      tradeoffs: 'Balanced distribution across inventory, marketing, and reserves',
      bestFor: 'Growth-focused founders targeting sustainable expansion',
    },
    {
      name: 'Aggressive (Blitzscale & Rapid Expansion)',
      pros: ['Fast market share acquisition', 'Dominates social feeds & local awareness', 'High brand equity'],
      cons: ['Higher cash burn rate', 'Inventory risk if sales lag'],
      tradeoffs: 'Allocates 50%+ capital to paid marketing and influencer seeding',
      bestFor: 'Capitalized founders aiming for rapid category dominance',
    },
  ];

  return executeVDEModule<AlternativeStrategiesData>(
    'alternativeStrategies',
    prompt,
    profile,
    fallback,
    'Strategic Alternatives Comparison',
    `Evaluation of Conservative, Balanced, and Aggressive strategic paths`
  );
}
