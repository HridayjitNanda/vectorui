import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface RiskItem {
  category: string;
  level: 'High' | 'Medium' | 'Low';
  probability: string;
  prevention: string;
}

export async function runRiskAssessmentAgent(
  profile: BusinessProfile
): Promise<Reasoned<RiskItem[]>> {
  const prompt = `
You are a risk management consultant for Indian startups.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Budget Index (0-10, higher = more budget): ${profile.budgetValue}
- Business Model: ${profile.businessModel}
- Is Online: ${profile.isOnline}
- Risk Tolerance: ${profile.riskTolerance || 'Moderate'}

Identify 4-5 key risks specific to launching a ${profile.rawBusinessType} in India with this budget.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": [
    {
      "category": "Risk category name specific to this business",
      "level": "High",
      "probability": "High",
      "prevention": "Specific, actionable prevention strategy"
    }
  ],
  "reasoning": "2-3 sentences on overall risk profile for this business",
  "confidenceScore": 87,
  "assumptions": ["assumption 1", "assumption 2"]
}

level must be exactly "High", "Medium", or "Low".
probability must be exactly "High", "Medium", or "Low".
Be specific to ${profile.rawBusinessType} risks in India. Return 4-5 risks.`;

  try {
    return await callGeminiJSON<Reasoned<RiskItem[]>>(prompt);
  } catch {
    return {
      data: [
        {
          category: 'Cash Flow Lock-up',
          level: profile.budgetValue < 3 ? 'High' : 'Medium',
          probability: 'Medium',
          prevention: 'Negotiate 30% deposit / 70% post-delivery terms with suppliers.',
        },
        {
          category: 'Supply Chain Delay',
          level: 'Medium',
          probability: 'High',
          prevention: 'Maintain 2 secondary vetted suppliers for core raw materials.',
        },
        {
          category: 'Customer Acquisition Cost (CAC) Spike',
          level: 'High',
          probability: 'Medium',
          prevention: 'Build an organic micro-influencer network before turning on paid performance ads.',
        },
        {
          category: 'Overstock Inventory',
          level: 'Medium',
          probability: 'Low',
          prevention: 'Produce small test batches of 30–50 units per design before full production.',
        },
      ],
      reasoning: `Risk evaluation prioritizes cash flow conservation during month 1. Staggering production deposits prevents liquidity crunches before revenue streams materialize.`,
      confidenceScore: 84,
      assumptions: ['Supplier lead times remain under 14 days', 'Initial ad campaign conversion rates meet baseline targets'],
    };
  }
}
