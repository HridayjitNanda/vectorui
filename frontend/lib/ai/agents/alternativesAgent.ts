import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface AlternativeItem {
  name: string;
  pros: string[];
  cons: string[];
  budgetDiff: string;
  riskDiff: string;
  expectedOutcome: string;
}

export async function runAlternativesAgent(
  profile: BusinessProfile
): Promise<Reasoned<AlternativeItem[]>> {
  const prompt = `
You are a startup strategy consultant comparing business strategy alternatives for an Indian founder.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Current Business Model: ${profile.businessModel}
- Is Online: ${profile.isOnline}

Generate 3 alternative go-to-market strategies for ${profile.rawBusinessType}, comparing different approaches.
One should be D2C/online, one physical/local, and one marketplace/aggregator. Label the recommended one.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": [
    {
      "name": "Strategy A: Strategy Name (Recommended)",
      "pros": ["pro 1", "pro 2", "pro 3"],
      "cons": ["con 1", "con 2"],
      "budgetDiff": "e.g. '0% (Standard Baseline)' or '+35% Lease Deposit Required'",
      "riskDiff": "e.g. 'Lowest overall financial risk' or 'Medium-High fixed cost liability'",
      "expectedOutcome": "Expected business outcome in 6-12 months"
    }
  ],
  "reasoning": "2-3 sentences on why these are the key strategic choices for this business type",
  "confidenceScore": 91,
  "assumptions": ["assumption 1", "assumption 2"]
}

Be specific to ${profile.rawBusinessType}. Return exactly 3 strategies.`;

  try {
    return await callGeminiJSON<Reasoned<AlternativeItem[]>>(prompt);
  } catch {
    return {
      data: [
        {
          name: 'Strategy A: Pure D2C E-Commerce (Recommended)',
          pros: ['Lowest fixed overhead', 'Pan-India audience reach', 'Rapid product testing'],
          cons: ['Higher initial ad spending required', 'Reverse shipping logistics'],
          budgetDiff: '0% (Standard Baseline)',
          riskDiff: 'Lowest overall financial risk',
          expectedOutcome: 'Break-even in Month 3 with scalable revenue growth.',
        },
        {
          name: `Strategy B: Physical Store & Pop-up in ${profile.location}`,
          pros: ['Instant touch-and-feel trust', 'Zero digital ad reliance', 'Local buzz'],
          cons: ['High venue rental deposit', 'Geographically limited to one city'],
          budgetDiff: '+35% Lease Deposit Capital Required',
          riskDiff: 'Medium-High fixed cost liability',
          expectedOutcome: 'High local brand presence with steady offline margins.',
        },
        {
          name: 'Strategy C: Marketplace First (Amazon / Flipkart / Meesho)',
          pros: ['Built-in customer search traffic', 'Simplified shipping handling'],
          cons: ['High marketplace commissions (18–25%)', 'Zero customer relationship ownership'],
          budgetDiff: '-20% Budget (Lower initial branding cost)',
          riskDiff: 'High price-war risk',
          expectedOutcome: 'Quick volume sales but low long-term brand valuation.',
        },
      ],
      reasoning: `Comparing digital D2C against physical retail and marketplace channels highlights the optimal balance between gross profit margin and long-term brand equity.`,
      confidenceScore: 88,
      assumptions: ['Marketplace commission structures remain standard', 'D2C ad conversion rates perform at industry average'],
    };
  }
}
