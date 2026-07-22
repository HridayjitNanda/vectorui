import { InvestorQuestionSim, InvestorReadinessScore } from './types';
import { NormalizedProfile } from '../vde/types';

export function getInvestorSimulatorQuestions(profile: NormalizedProfile): InvestorQuestionSim[] {
  return [
    {
      id: 'q-1',
      category: 'Moat & Competition',
      questionText: `Why will customers choose ${profile.businessName} over established competitors in ${profile.city}?`,
      hintText: 'Highlight your 24-hour city delivery, transparent material sourcing, or superior customer unboxing experience.',
      sampleAnswer: `Established competitors suffer from 5-day shipping delays and outdated inventory catalogs. ${profile.businessName} offers 24-hour city fulfillment with premium eco-friendly packaging.`,
    },
    {
      id: 'q-2',
      category: 'Go-To-Market',
      questionText: 'What is your Customer Acquisition Cost (CAC) strategy for Month 1?',
      hintText: 'Focus on performance Meta ad testing, creator seeding packages, and organic word-of-mouth waitlists.',
      sampleAnswer: `We are targeting an initial CAC of ₹350 by leveraging micro-influencer product seeding and targeted Meta ads, backed by a pre-launch waitlist.`,
    },
    {
      id: 'q-3',
      category: 'Financials',
      questionText: 'When do you project reaching cash flow break-even?',
      hintText: 'Reference Month 3 break-even timeline with 62% target gross margins.',
      sampleAnswer: `Based on our unit economics model and 62% gross margins, we project reaching cash flow break-even at Month 3 with 350 monthly orders.`,
    },
    {
      id: 'q-4',
      category: 'Business Model',
      questionText: `Why is now the right time to launch ${profile.businessType} in ${profile.city}?`,
      hintText: 'Mention rising D2C penetration in Tier 1/2 Indian cities and regional consumer spending growth.',
      sampleAnswer: `Consumer spending in ${profile.city} is growing at +14.8% YoY while Tier 2 city D2C penetration is expanding at 22% CAGR.`,
    },
  ];
}

export function computeInvestorReadinessScore(_profile: NormalizedProfile): InvestorReadinessScore {
  return {
    overallScore: 84,
    businessModelScore: 88,
    marketUnderstandingScore: 92,
    financialPlanningScore: 82,
    executionReadinessScore: 78,
    competitivePositionScore: 80,
    readinessLabel: 'Near Ready',
    improvementSteps: [
      'Finalize regional supplier contract terms',
      'Complete 12-slide Pitch Deck PDF export',
      'Practice AI Investor Simulator Q&A sessions',
    ],
  };
}
