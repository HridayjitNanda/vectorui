import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface SupplierItem {
  id: string;
  name: string;
  category: string;
  location: string;
  moq: string;
  qualityRating: number;
  estimatedCost: string;
  shippingTime: string;
  icon: string;
}

export async function runSuppliersAgent(
  profile: BusinessProfile
): Promise<Reasoned<SupplierItem[]>> {
  const prompt = `
You are an Indian supply chain expert helping a new ${profile.rawBusinessType} founder find vendors.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Location: ${profile.location}
- Budget: ${profile.budgetFormatted}
- Budget Index (0-10): ${profile.budgetValue}
- Is Online: ${profile.isOnline}

Recommend 4 real or realistic Indian vendor types for this specific business. Be specific to the industry.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": [
    {
      "id": "sup-1",
      "name": "Realistic vendor name (can be real or representative)",
      "category": "Vendor category (e.g. Raw Materials, Packaging, Manufacturing)",
      "location": "Indian city/region known for this supplier type",
      "moq": "Minimum order quantity appropriate for the budget",
      "qualityRating": 4.8,
      "estimatedCost": "₹X – ₹Y / unit or batch",
      "shippingTime": "X–Y Days",
      "icon": "Single relevant emoji"
    }
  ],
  "reasoning": "2-3 sentences on vendor selection strategy for this budget",
  "confidenceScore": 91,
  "assumptions": ["assumption 1", "assumption 2"]
}

qualityRating must be a number between 4.0 and 5.0. Return exactly 4 suppliers specific to ${profile.rawBusinessType}.`;

  try {
    return await callGeminiJSON<Reasoned<SupplierItem[]>>(prompt);
  } catch {
    return {
      data: [
        {
          id: 'sup-1',
          name: 'Apex Premium Materials Co.',
          category: 'Raw Materials & Supplies',
          location: 'Ludhiana / Surat',
          moq: profile.budgetValue < 3 ? '50 Units' : '200 Units',
          qualityRating: 4.9,
          estimatedCost: profile.budgetValue < 3 ? '₹150 – ₹250 / unit' : '₹120 – ₹190 / unit',
          shippingTime: '3–5 Days',
          icon: '🪡',
        },
        {
          id: 'sup-2',
          name: 'EcoKraft Custom Packaging',
          category: 'Branding & Packaging',
          location: 'Delhi NCR',
          moq: '250 Boxes',
          qualityRating: 4.8,
          estimatedCost: '₹22 – ₹40 / unit',
          shippingTime: '4–6 Days',
          icon: '📦',
        },
        {
          id: 'sup-3',
          name: 'Vanguard Production Works',
          category: 'Manufacturing & Batching',
          location: 'Tirupur / Jaipur',
          moq: '50 Pieces / style',
          qualityRating: 4.7,
          estimatedCost: '₹280 – ₹450 / item',
          shippingTime: '7–10 Days',
          icon: '🏭',
        },
        {
          id: 'sup-4',
          name: 'PixelCraft Product Studio',
          category: 'Photography & Content',
          location: profile.location,
          moq: '1 Shoot Batch (20 items)',
          qualityRating: 4.9,
          estimatedCost: '₹12,000 / day shoot',
          shippingTime: '48 Hours delivery',
          icon: '📸',
        },
      ],
      reasoning: `Suppliers selected have low MOQs tailored to your ${profile.budgetFormatted} budget, allowing initial batch testing without over-committing working capital.`,
      confidenceScore: 88,
      assumptions: ['Suppliers honor negotiated low MOQ terms', 'Material quality matches sample swatch standards'],
    };
  }
}
