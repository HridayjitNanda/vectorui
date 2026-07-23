import { InvestorQuestionSim, InvestorReadinessScore } from './types';
import { NormalizedProfile } from '../vde/types';

export function getInvestorSimulatorQuestions(profile: NormalizedProfile): InvestorQuestionSim[] {
  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    return [
      {
        id: 'q-1',
        category: 'Moat & Fabric Sourcing',
        questionText: `How will ${profile.businessName} prevent fabric inventory write-offs and manage seasonal fashion SKUs?`,
        hintText: 'Reference your Ludhiana/Surat CMT supplier partnership, 100-meter MOQ micro-batches, and pre-order waitlists.',
        sampleAnswer: `We mitigate inventory risk by manufacturing in tight 50-piece micro-batches via our Surat CMT factory. We test demand using Instagram pre-orders before running 240 GSM organic cotton production runs.`,
      },
      {
        id: 'q-2',
        category: 'Unit Economics & CAC',
        questionText: 'What is your Target CAC and Customer Lifetime Value (LTV) payback period?',
        hintText: 'Focus on ₹320 initial CAC via influencer seeding, 64% gross margins, and repeat order LTV.',
        sampleAnswer: `Our unit gross margin is 64%. With an initial CAC of ₹320 driven by micro-influencer gifting and a 28% repeat purchase rate within 90 days, our LTV:CAC payback period is under 45 days.`,
      },
      {
        id: 'q-3',
        category: 'Logistics & Returns',
        questionText: 'How do you handle garment size exchanges and return logistics costs in India?',
        hintText: 'Highlight clear fit guides, 48-hour local exchange partners, and eco-friendly poly-mailer packaging.',
        sampleAnswer: `We minimize returns to under 7% using detailed 3D fit charts. Return logistics are handled via regional 3PL partners with instant reverse pickups in ${profile.city}.`,
      },
      {
        id: 'q-4',
        category: 'Market Timing',
        questionText: `Why is now the right time for Sustainable Organic Apparel in ${profile.city}?`,
        hintText: 'Mention the +24% YoY surge in conscious urban consumer spending and demand for premium bio-washed cotton.',
        sampleAnswer: `Consumer spending on premium sustainable D2C apparel in ${profile.city} is expanding at +24% YoY as urban millennials shift away from synthetic fast fashion towards bio-washed organic cotton.`,
      },
    ];
  }

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    return [
      {
        id: 'q-1',
        category: 'Location & Footfall Moat',
        questionText: `What is your location strategy to secure high daily footfall in ${profile.city}?`,
        hintText: 'Reference commercial high-street placement near tech parks or student hubs with 15-minute Swiggy/Zomato radius.',
        sampleAnswer: `Our location analysis targets high-street commercial hubs in ${profile.city} surrounded by corporate tech parks and universities, capturing both morning commuter footfall and afternoon delivery orders.`,
      },
      {
        id: 'q-2',
        category: 'Gross Margin & Food Waste',
        questionText: 'How do you maintain 70%+ gross margins while minimizing daily food wastage?',
        hintText: 'Highlight coffee beverage margins (90%+), daily par-level bakery inventory, and fresh dairy supply contracts.',
        sampleAnswer: `Beverages deliver a 90% gross margin (espresso costs ₹18, sells at ₹180). Bakery items are supplied on daily net-30 vendor consignment, keeping food wastage under 3%.`,
      },
      {
        id: 'q-3',
        category: 'Competition',
        questionText: `How will ${profile.businessName} defend against established national coffee chains?`,
        hintText: 'Emphasize single-origin local estate roasts, warmer neighborhood community vibe, and lower price-to-quality ratio.',
        sampleAnswer: `Unlike rigid commercial chains, ${profile.businessName} roasts single-origin Indian estate beans in-house and offers artisanal pastries at 20% lower price points, building strong daily customer loyalty.`,
      },
      {
        id: 'q-4',
        category: 'Scalability',
        questionText: 'What is your 3-year store expansion playbook?',
        hintText: 'Mention Month 2 flagship break-even followed by satellite cloud kitchen express units.',
        sampleAnswer: `Once our flagship cafe reaches cash flow break-even at Month 2, we will deploy 2 low-CAPEX express kiosks in secondary commercial hubs, funded by flagship cash flows.`,
      },
    ];
  }

  return [
    {
      id: 'q-1',
      category: 'Moat & Competition',
      questionText: `Why will customers choose ${profile.businessName} over established competitors in ${profile.city}?`,
      hintText: 'Highlight your fast city fulfillment, transparent material sourcing, or superior customer unboxing experience.',
      sampleAnswer: `Established competitors suffer from slow fulfillment and outdated catalogs. ${profile.businessName} offers fast regional delivery with premium quality and direct customer support.`,
    },
    {
      id: 'q-2',
      category: 'Go-To-Market & CAC',
      questionText: 'What is your Customer Acquisition Cost (CAC) strategy for Month 1?',
      hintText: 'Focus on performance Meta ad testing, creator seeding packages, and organic word-of-mouth waitlists.',
      sampleAnswer: `We are targeting an initial CAC of ₹350 by leveraging micro-influencer product seeding and targeted digital ads, backed by a pre-launch waitlist.`,
    },
    {
      id: 'q-3',
      category: 'Financial Planning',
      questionText: 'When do you project reaching cash flow break-even?',
      hintText: 'Reference Month 3 break-even timeline with 62% target gross margins.',
      sampleAnswer: `Based on our unit economics model and 62% gross margins, we project reaching cash flow break-even at Month 3 with 350 monthly customer transactions.`,
    },
    {
      id: 'q-4',
      category: 'Market Timing',
      questionText: `Why is now the right time to launch ${profile.businessType} in ${profile.city}?`,
      hintText: 'Mention rising D2C/tech penetration in Tier 1/2 Indian cities and regional consumer spending growth.',
      sampleAnswer: `Consumer spending in ${profile.city} is growing at +14.8% YoY while Tier 2 city D2C/tech penetration is expanding at 22% CAGR.`,
    },
  ];
}

export function computeInvestorReadinessScore(profile: NormalizedProfile): InvestorReadinessScore {
  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();

  let readinessLabel = 'Near Ready';
  let overallScore = 84;

  if (profile.budgetValue >= 1000000) {
    overallScore = 88;
    readinessLabel = 'Investor Ready';
  }

  return {
    overallScore,
    businessModelScore: 88,
    marketUnderstandingScore: 92,
    financialPlanningScore: 82,
    executionReadinessScore: 85,
    competitivePositionScore: 80,
    readinessLabel,
    improvementSteps: [
      `Finalize ${profile.city} regional supplier contract terms`,
      'Complete 12-slide Pitch Deck PDF export',
      'Practice AI Investor Simulator Q&A sessions',
    ],
  };
}
