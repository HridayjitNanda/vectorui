import { NormalizedProfile } from '@/lib/vde/types';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toNormalizedProfile(profile: any, report?: any): NormalizedProfile {
  const bName = report?.businessName || profile?.businessName || profile?.rawBusinessType || 'Your Business';
  const bType = profile?.rawBusinessType || profile?.businessType || report?.businessType || 'Business';
  const city = profile?.location || profile?.city || report?.location || 'India';

  const rawBudget = profile?.budgetValue !== undefined ? profile.budgetValue : profile?.budget || report?.budgetValue || report?.budgetFormatted;
  const budgetVal = parseIndianBudget(rawBudget);
  const budgetFormatted = formatIndianCurrency(budgetVal);

  return {
    businessName: bName,
    businessType: bType,
    industry: profile?.industryCategory || profile?.industry || bType,
    budgetValue: budgetVal,
    budgetFormatted,
    targetAudience: profile?.targetAudience || 'Target Market',
    city,
    isOnline: profile?.isOnline !== undefined ? Boolean(profile.isOnline) : true,
    businessModel: profile?.businessModel || 'Direct-to-Consumer (D2C)',
    timeline: profile?.launchDate || profile?.timeline || '5 Weeks',
    experienceLevel: profile?.experienceLevel || 'Intermediate',
    fundingSource: 'Bootstrapped',
    growthGoal: profile?.growthGoal || 'Regional Market Leadership',
    manufacturingType: profile?.manufacturingPreference || 'Domestic Sourcing',
    marketingGoals: profile?.marketingPreference || ['Performance Marketing'],
    riskAppetite: profile?.riskTolerance === 'Conservative' ? 'Low' : profile?.riskTolerance === 'Aggressive' ? 'High' : 'Medium',
    expansionGoals: 'Pan-India Distribution',
    rawAnswers: profile?.rawAnswers || {},
  };
}
