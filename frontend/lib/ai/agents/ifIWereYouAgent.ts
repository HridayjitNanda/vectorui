import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export async function runIfIWereYouAgent(
  profile: BusinessProfile
): Promise<Reasoned<string>> {
  const prompt = `
You are an experienced entrepreneur and mentor who has built multiple successful Indian businesses.
Write a personal, direct, first-person message of advice to someone about to start this business.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Target Audience: ${profile.targetAudience}
- Business Model: ${profile.businessModel}
- Experience Level: ${profile.experienceLevel}
- Is Online: ${profile.isOnline}
- Growth Goal: ${profile.growthGoal}

Write as if you are a trusted advisor speaking directly to this specific founder. Be honest, specific, and motivating.
Start with "If I were starting this ${profile.rawBusinessType} with ${profile.budgetFormatted} in ${profile.location}, I would..."

Return ONLY valid JSON (no markdown, no explanation):
{
  "data": "Your full personal advice message here (3-5 sentences, specific to this business type and context)",
  "reasoning": "2 sentences explaining the philosophy behind this advice",
  "confidenceScore": 95,
  "assumptions": ["assumption 1"]
}`;

  try {
    return await callGeminiJSON<Reasoned<string>>(prompt);
  } catch {
    return {
      data: `If I were starting this ${profile.rawBusinessType} with ${profile.budgetFormatted} in ${profile.location}, I would launch online first. I'd source raw materials directly from vetted regional manufacturers, skip opening a physical store for the first 6 months, and spend 70% of my initial energy on creating short-form video content. Your target audience (${profile.targetAudience}) buys into the brand identity before the product itself. Ship fast, respond instantly on DMs, and re-invest your first month's profits straight back into inventory velocity.`,
      reasoning: `This advice synthesizes low-risk capital management with high-velocity marketing tailored to ${profile.targetAudience} in ${profile.location}.`,
      confidenceScore: 92,
      assumptions: ['Direct-to-consumer brand positioning remains strongest channel for your budget size'],
    };
  }
}
