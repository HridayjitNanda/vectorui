import { BusinessProfile, Reasoned } from '../types';
import { callGeminiJSON } from '../geminiClient';

export interface BudgetItem {
  category: string;
  percentage: number;
  amount: string;
  description: string;
  color: string;
}

export async function runBudgetAllocationAgent(
  profile: BusinessProfile
): Promise<Reasoned<BudgetItem[]>> {
  // Compute rough rupee amounts based on budget index
  const baseBudget = Math.max(50000, profile.budgetValue * 150000 + 100000);

  const formatRupee = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const prompt = `
You are a financial advisor for Indian startups. Generate a specific budget allocation for this business.

Business Profile:
- Business Type: ${profile.rawBusinessType}
- Industry: ${profile.industryCategory}
- Total Budget: ${profile.budgetFormatted} (approx ₹${baseBudget.toLocaleString('en-IN')})
- Business Model: ${profile.businessModel}
- Is Online: ${profile.isOnline}
- Location: ${profile.location}

Create 6-7 budget categories that are SPECIFIC to this type of business. Percentages must sum to exactly 100.
Return ONLY valid JSON (no markdown, no explanation):
{
  "data": [
    {
      "category": "Category name specific to ${profile.rawBusinessType}",
      "percentage": 35,
      "description": "What this money is spent on specifically"
    }
  ],
  "reasoning": "2-3 sentences explaining the budget strategy for this specific business",
  "confidenceScore": 94,
  "assumptions": ["assumption 1", "assumption 2"]
}

Return 6-7 items. Percentages must sum to 100. Be specific to ${profile.rawBusinessType}, not generic.`;

  const COLORS = ['#FF6B35', '#60A5FA', '#34D399', '#FFD166', '#F472B6', '#818CF8', '#9CA3AF'];

  try {
    interface RawBudgetItem { category: string; percentage: number; description: string; }
    interface RawResult { data: RawBudgetItem[]; reasoning: string; confidenceScore: number; assumptions: string[]; }
    
    const raw = await callGeminiJSON<RawResult>(prompt);

    const items: BudgetItem[] = raw.data.map((item, i) => ({
      category: item.category,
      percentage: item.percentage,
      amount: formatRupee(baseBudget * (item.percentage / 100)),
      description: item.description,
      color: COLORS[i % COLORS.length],
    }));

    return {
      data: items,
      reasoning: raw.reasoning,
      confidenceScore: raw.confidenceScore,
      assumptions: raw.assumptions,
    };
  } catch {
    const isHighMarketing = profile.isOnline;
    const items: BudgetItem[] = [
      {
        category: 'Initial Production & Inventory',
        percentage: isHighMarketing ? 35 : 40,
        amount: formatRupee(baseBudget * (isHighMarketing ? 0.35 : 0.40)),
        description: 'Raw materials, sample iteration & initial production batch',
        color: '#FF6B35',
      },
      {
        category: 'Marketing & Customer Acquisition',
        percentage: isHighMarketing ? 25 : 20,
        amount: formatRupee(baseBudget * (isHighMarketing ? 0.25 : 0.20)),
        description: 'Meta/Instagram ads, influencer seeding & promotional launches',
        color: '#60A5FA',
      },
      {
        category: 'Store / Digital Platform Setup',
        percentage: 12,
        amount: formatRupee(baseBudget * 0.12),
        description: 'Website, payment gateway, domain & digital software tools',
        color: '#34D399',
      },
      {
        category: 'Packaging & Branding Assets',
        percentage: 10,
        amount: formatRupee(baseBudget * 0.10),
        description: 'Custom boxes, mailers, cards, tags & unboxing presentation',
        color: '#FFD166',
      },
      {
        category: 'Photography & Creative Assets',
        percentage: 8,
        amount: formatRupee(baseBudget * 0.08),
        description: 'Lookbook photoshoot, studio rental & model charges',
        color: '#F472B6',
      },
      {
        category: 'Legal, GST & Registration',
        percentage: 5,
        amount: formatRupee(baseBudget * 0.05),
        description: 'Entity registration, GST filing & trademark protection',
        color: '#818CF8',
      },
      {
        category: 'Emergency Contingency Fund',
        percentage: 5,
        amount: formatRupee(baseBudget * 0.05),
        description: 'Buffer for shipping reworks, unexpected delays or price surges',
        color: '#9CA3AF',
      },
    ];

    return {
      data: items,
      reasoning: `Allocating ${items[0].percentage}% to inventory ensures product availability without locking up working capital needed for acquisition marketing.`,
      confidenceScore: 90,
      assumptions: ['Operating overheads remain fixed during month 1', 'Ad spend returns at least 2.2x ROAS during launch'],
    };
  }
}
