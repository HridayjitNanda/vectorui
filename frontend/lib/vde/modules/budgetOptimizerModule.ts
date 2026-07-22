import { NormalizedProfile, VDEModuleResult, BudgetOptimizerData } from '../types';
import { buildBudgetPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';
import { formatIndianCurrency } from '@/lib/utils/budgetUtils';

export async function runBudgetOptimizerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<BudgetOptimizerData>> {
  const prompt = buildBudgetPrompt(profile);
  const total = profile.budgetValue || 500000;
  const fmt = (pct: number) => formatIndianCurrency((total * pct) / 100);

  const fallback: BudgetOptimizerData = {
    totalBudgetFormatted: profile.budgetFormatted,
    items: [
      { category: 'Inventory & Production', percentage: 35, amount: fmt(35), description: 'Raw materials & initial batch run', color: '#FF6B35' },
      { category: 'Marketing & Acquisition', percentage: 25, amount: fmt(25), description: 'Paid ads, influencer seeding, PR launch', color: '#60A5FA' },
      { category: 'Infrastructure & Tech', percentage: 15, amount: fmt(15), description: 'Store/Website setup, POS, domains', color: '#34D399' },
      { category: 'Branding & Packaging', percentage: 10, amount: fmt(10), description: 'Unboxing experience & brand collaterals', color: '#F472B6' },
      { category: 'Legal & Licenses', percentage: 5, amount: fmt(5), description: 'GST, trade license, accounting setup', color: '#818CF8' },
      { category: 'Emergency Reserve', percentage: 10, amount: fmt(10), description: 'Month 2 working capital buffer', color: '#FFD166' },
    ],
    suggestedImprovements: [
      'Maintain at least 10% uncommitted cash reserve for month 2',
      'Defer custom software dev; use standard turnkey SaaS',
    ],
  };

  return executeVDEModule<BudgetOptimizerData>(
    'budgetOptimizer',
    prompt,
    profile,
    fallback,
    'Capital & Budget Allocation Strategy',
    `Optimized distribution of ${profile.budgetFormatted} capital`
  );
}
