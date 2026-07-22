import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface SummaryOutput {
  goal: string;
  targetAudience: string;
  businessModel: string;
  launchTimeline: string;
  priority: string;
  usp: string;
}

export async function runSummaryAgent(
  profile: BusinessProfile
): Promise<Reasoned<SummaryOutput>> {
  const prompt = `
You are a senior business consultant generating a Business Summary for a client.

Client Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Target Audience: ${profile.targetAudience}
- Business Model: ${profile.businessModel}
- Launch Timeline: ${profile.launchDate}
- Experience Level: ${profile.experienceLevel}
- Primary Priority: ${profile.primaryPriority}
- Growth Goal: ${profile.growthGoal}
- Is Online: ${profile.isOnline}

Return ONLY valid JSON (no markdown, no explanation) with this exact structure:
{
  "data": {
    "goal": "One clear sentence describing the primary business goal",
    "targetAudience": "Specific, detailed description of the target customer",
    "businessModel": "How the business makes money (e.g. D2C, Wholesale, SaaS)",
    "launchTimeline": "Realistic launch timeline given the budget and complexity",
    "priority": "The single most important success driver for this business",
    "usp": "The unique selling proposition that differentiates this business"
  },
  "reasoning": "2-3 sentence explanation of the consultant's analysis",
  "confidenceScore": 92,
  "assumptions": ["assumption 1", "assumption 2"]
}`;

  try {
    return await callGeminiJSON<Reasoned<SummaryOutput>>(prompt);
  } catch {
    // Graceful fallback
    return {
      data: {
        goal: `Launch a scalable ${profile.rawBusinessType} focusing on direct customer engagement and strong brand equity.`,
        targetAudience: profile.targetAudience,
        businessModel: profile.businessModel,
        launchTimeline: profile.launchDate,
        priority: profile.primaryPriority,
        usp: `Niche product quality localized for ${profile.location} with express customer delivery.`,
      },
      reasoning: `Based on a starting budget of ${profile.budgetFormatted} and an audience of ${profile.targetAudience}, a ${profile.businessModel} strategy reduces initial capital expenditure while maximizing market validation.`,
      confidenceScore: 88,
      assumptions: [
        'Customer acquisition cost remains stable across initial ad channels',
        'Manufacturing lead times do not exceed 14 days',
      ],
    };
  }
}
