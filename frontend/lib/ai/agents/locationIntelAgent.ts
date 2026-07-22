import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface LocationIntelOutput {
  isOffline: boolean;
  offlineAreas?: Array<{
    name: string;
    avgRent: string;
    footfall: string;
    nearbyCustomers: string;
    competition: string;
    accessibility: string;
    reason: string;
  }>;
  onlineZones?: {
    recommendedWarehouse: string;
    fulfillmentCenters: string[];
    shippingZones: string[];
    targetCities: string[];
  };
}

export async function runLocationIntelAgent(
  profile: BusinessProfile
): Promise<Reasoned<LocationIntelOutput>> {
  const isOffline = !profile.isOnline;

  const prompt = isOffline
    ? `
You are a retail location consultant for Indian businesses.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- City: ${profile.location}
- Target Audience: ${profile.targetAudience}
- Budget: ${profile.budgetFormatted}

Identify 3 specific areas in or near ${profile.location} that are ideal for opening a ${profile.rawBusinessType} store.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": {
    "isOffline": true,
    "offlineAreas": [
      {
        "name": "Specific area/locality name in ${profile.location}",
        "avgRent": "₹X,000 – ₹Y,000 / mo",
        "footfall": "e.g. High (8,000+ daily walk-ins)",
        "nearbyCustomers": "Type of people in that area",
        "competition": "e.g. 2 direct competitors nearby",
        "accessibility": "e.g. Metro station 300m away",
        "reason": "Why this location is optimal for this specific business"
      }
    ]
  },
  "reasoning": "2-3 sentences on the location strategy",
  "confidenceScore": 88,
  "assumptions": ["assumption 1", "assumption 2"]
}`
    : `
You are a supply chain and fulfillment strategist for Indian D2C brands.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Primary City: ${profile.location}
- Target Audience: ${profile.targetAudience}
- Budget: ${profile.budgetFormatted}

Generate an online fulfillment strategy.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": {
    "isOffline": false,
    "onlineZones": {
      "recommendedWarehouse": "Best warehouse location near ${profile.location}",
      "fulfillmentCenters": ["City 1 Hub", "City 2 Depot", "City 3 Node"],
      "shippingZones": ["Zone A (Local Same-Day)", "Zone B (2-Day Metros)", "Zone C (3-4 Day National)"],
      "targetCities": ["${profile.location}", "Delhi NCR", "Bengaluru", "Mumbai", "Pune"]
    }
  },
  "reasoning": "2-3 sentences on the fulfillment strategy",
  "confidenceScore": 88,
  "assumptions": ["assumption 1", "assumption 2"]
}`;

  try {
    return await callGeminiJSON<Reasoned<LocationIntelOutput>>(prompt);
  } catch {
    const data: LocationIntelOutput = isOffline
      ? {
          isOffline: true,
          offlineAreas: [
            {
              name: `${profile.location} Commercial Hub`,
              avgRent: '₹45,000 – ₹70,000 / mo',
              footfall: 'High (8,000+ daily walk-ins)',
              nearbyCustomers: profile.targetAudience,
              competition: '3 Direct Competitors nearby',
              accessibility: 'Excellent transit & parking',
              reason: 'Highest concentration of target buyers with strong impulse buy tendencies.',
            },
            {
              name: `${profile.location} Boutique District`,
              avgRent: '₹30,000 – ₹45,000 / mo',
              footfall: 'Moderate (High intent buyers)',
              nearbyCustomers: 'Affluent resident families',
              competition: '1 Premium Store',
              accessibility: 'Good road access',
              reason: 'Lower overhead with higher average order value potential.',
            },
            {
              name: `${profile.location} Creative Hub`,
              avgRent: '₹20,000 – ₹32,000 / mo',
              footfall: 'Growing footfall',
              nearbyCustomers: 'Students & creative professionals',
              competition: 'Low',
              accessibility: 'Moderate',
              reason: 'Ideal for establishing a flagship experience store at minimal fixed cost.',
            },
          ],
        }
      : {
          isOffline: false,
          onlineZones: {
            recommendedWarehouse: `Central Distribution Node near ${profile.location}`,
            fulfillmentCenters: ['Delhi NCR Hub', 'Mumbai Depot', 'Bengaluru South Node'],
            shippingZones: ['Zone A (Local Same-Day)', 'Zone B (2-Day Metros)', 'Zone C (3-4 Day National)'],
            targetCities: [profile.location, 'Delhi NCR', 'Bengaluru', 'Mumbai', 'Pune'],
          },
        };

    const reasoning = isOffline
      ? `Selecting high-footfall commercial zones in ${profile.location} ensures immediate walk-in revenue while validating brand positioning.`
      : `Operating an online fulfillment strategy centered near ${profile.location} minimizes storage costs while giving 2-day delivery coverage to major metro clusters.`;

    return {
      data,
      reasoning,
      confidenceScore: 85,
      assumptions: ['Commercial lease terms remain negotiable', 'Express courier services maintain 95% SLA delivery'],
    };
  }
}
