import { AnswerMap } from '@/types/interview';
import { BusinessProfile } from './types';
import { detectBusinessCategory } from '@/lib/interview/businessCategories';

const BUDGET_FORMAT_MAP = [
  'Under ₹50,000',
  '₹50K – ₹1 Lakh',
  '₹1 – 2 Lakhs',
  '₹2 – 5 Lakhs',
  '₹5 – 10 Lakhs',
  '₹10 – 25 Lakhs',
  '₹25 – 50 Lakhs',
  '₹50L – ₹1 Crore',
  '₹1 – 2 Crore',
  '₹2 – 5 Crore',
  '₹5 Crore+',
];

export function transformAnswersToProfile(
  rawBusinessType: string,
  answers: AnswerMap
): BusinessProfile {
  const category = detectBusinessCategory(rawBusinessType);
  const budgetIdx = (answers['budget'] as number) ?? 3;
  const budgetFormatted = BUDGET_FORMAT_MAP[budgetIdx] || '₹5,00,000';

  const isOnline =
    answers['business_model'] === 'online' ||
    answers['sales_channel'] === 'online' ||
    answers['teaching_format'] === 'online' ||
    answers['location_model'] === 'online';

  const targetAudience =
    (answers['target_audience'] as string) ||
    (answers['target_age'] as string) ||
    (answers['target_customers'] as string) ||
    'Gen Z & Young Professionals (18–32 years)';

  const location =
    (answers['city'] as string) ||
    'Chandigarh';

  const launchDate =
    (answers['launch_date'] as string) ||
    'In 1–3 Months';

  const businessModel = isOnline
    ? 'Direct-To-Consumer (D2C) E-Commerce'
    : 'Omnichannel Retail & Local Outlet';

  const experience = answers['prior_experience'] === true ? 'Experienced Founder' : 'First-time Entrepreneur';

  return {
    rawBusinessType: rawBusinessType || 'Streetwear Clothing Brand',
    industryCategory: category,
    budgetValue: budgetIdx,
    budgetFormatted,
    targetAudience,
    location,
    launchDate,
    businessModel,
    isOnline: Boolean(isOnline),
    experienceLevel: experience,
    primaryPriority: 'Brand Identity & Initial Market Validation',
    growthGoal: 'Achieve positive unit economics within 90 days',
    manufacturingPreference: (answers['manufacturing'] as string) || 'Vetted Factory Partner',
    riskTolerance: budgetIdx < 2 ? 'Conservative' : budgetIdx > 6 ? 'Aggressive' : 'Moderate',
    marketingPreference: Array.isArray(answers['marketing_channels'])
      ? (answers['marketing_channels'] as string[])
      : ['Instagram', 'Micro-Influencers', 'WhatsApp'],
    rawAnswers: answers,
  };
}
