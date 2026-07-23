import { NormalizedProfile, VDEModuleResult, AlternativeStrategiesData } from '../types';
import { buildAlternativesPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export async function runAlternativeStrategiesModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<AlternativeStrategiesData>> {
  const prompt = buildAlternativesPrompt(profile);
  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();

  let fallback: AlternativeStrategiesData;

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    fallback = [
      {
        name: 'Conservative (Pre-Order Micro-Batches)',
        pros: ['Zero unsold inventory risk', '100% organic cotton focus', 'Low capital requirements'],
        cons: ['Longer customer fulfillment time (10 days)', 'Slower initial revenue growth'],
        tradeoffs: 'Trades speed of delivery for zero deadstock risk',
        bestFor: 'First-time fashion founders validating initial style demand',
        budgetDiff: '-30% Initial Budget',
        riskDiff: 'Low Risk',
        expectedOutcome: 'Achieve profitability at 150 pre-orders with zero inventory waste.'
      },
      {
        name: 'Balanced (Recommended Direct-to-Consumer Path)',
        pros: ['Optimal 50-piece micro-batches per style', 'Surat CMT factory + Ludhiana fabric mills', 'Instagram lookbook & influencer seeding'],
        cons: ['Requires strict 48-hour local fulfillment monitoring'],
        tradeoffs: 'Balanced capital split across fabric inventory (35%), packaging (10%), and ad seeding (25%)',
        bestFor: 'D2C apparel brands aiming for fast customer acquisition in urban hubs',
        budgetDiff: 'Standard Allocation',
        riskDiff: 'Moderate Risk',
        expectedOutcome: 'Generate 350 monthly orders with 64% gross margins by Month 3.'
      },
      {
        name: 'Aggressive (Full Season Collection Drop & Ad Scale)',
        pros: ['12-SKU full wardrobe launch', 'Celebrity lookbook shoot & pan-India Meta ads', 'Maximum brand impact & press coverage'],
        cons: ['Higher upfront fabric commitment', 'Requires minimum ₹2.5L ad spend in Month 1'],
        tradeoffs: 'Allocates 50%+ capital to digital ad acquisition & influencer gifting',
        bestFor: 'Well-capitalized founders aiming for immediate pan-India brand recognition',
        budgetDiff: '+50% Marketing Budget',
        riskDiff: 'High Growth Risk',
        expectedOutcome: 'Reach ₹8L monthly revenue by Month 3 with rapid market penetration.'
      },
    ];
  } else if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    fallback = [
      {
        name: 'Conservative (Swiggy/Zomato Cloud Kitchen First)',
        pros: ['Minimal store fit-out costs', 'Low monthly rental overhead', 'Focus on delivery optimization'],
        cons: ['25%+ delivery aggregator commissions', 'No physical brand footfall presence'],
        tradeoffs: 'Trades high-street brand visibility for low initial CAPEX',
        bestFor: 'Culinary founders testing recipes with minimal rent risk',
        budgetDiff: '-40% CAPEX Budget',
        riskDiff: 'Low Risk',
        expectedOutcome: 'Break-even at 200 monthly delivery orders with low fixed overhead.'
      },
      {
        name: 'Balanced (Artisanal Boutique Cafe & Roastery)',
        pros: ['High-street commercial placement', 'Single-origin estate roasts + fresh bakery', '72% gross margin QSR model'],
        cons: ['Requires daily inventory par-level management'],
        tradeoffs: 'Optimal split across commercial espresso equipment (40%), fit-out (25%), and launch PR (20%)',
        bestFor: 'Founders building a premium neighborhood coffee brand',
        budgetDiff: 'Standard Allocation',
        riskDiff: 'Moderate Risk',
        expectedOutcome: '120 daily coffee & pastry transactions with Month 2 cash flow break-even.'
      },
      {
        name: 'Aggressive (Flagship Experience Center + Express Kiosks)',
        pros: ['Dominates local coffee mindshare', 'Dual revenue from dine-in & packaged bean retail', 'Rapid multi-outlet expansion'],
        cons: ['High upfront lease & staffing commitments'],
        tradeoffs: 'Allocates 60% capital to multi-site fit-out & high-street commercial rent',
        bestFor: 'Experienced operators building a multi-city coffee chain',
        budgetDiff: '+60% CAPEX Budget',
        riskDiff: 'High Growth Risk',
        expectedOutcome: 'Establish 3 profitable outlets across regional hubs within 12 months.'
      },
    ];
  } else if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
    fallback = [
      {
        name: 'Conservative (Self-Serve Product-Led Growth)',
        pros: ['Organic developer word-of-mouth', 'Low sales headcount costs', 'High gross margins (85%)'],
        cons: ['Slower enterprise contract velocity'],
        tradeoffs: 'Trades aggressive direct sales for organic product adoption',
        bestFor: 'Technical founders building self-serve developer tools',
        budgetDiff: '-35% Sales Spend',
        riskDiff: 'Low Risk',
        expectedOutcome: 'Reach 50 paying self-serve workspaces with near-zero CAC.'
      },
      {
        name: 'Balanced (Freemium + Mid-Market Outbound Sales)',
        pros: ['Optimal mix of free tier acquisition & B2B sales', 'AWS cloud compute credits', 'High Net Revenue Retention (118%)'],
        cons: ['Requires disciplined 30-day trial conversion pipeline'],
        tradeoffs: 'Balanced investment in AI cloud infrastructure (40%) and B2B growth (30%)',
        bestFor: 'SaaS founders targeting SMB & mid-market enterprise accounts',
        budgetDiff: 'Standard Allocation',
        riskDiff: 'Moderate Risk',
        expectedOutcome: 'Reach ₹6.5L Monthly Recurring Revenue (MRR) by Month 6.'
      },
      {
        name: 'Aggressive (Enterprise Sales Blitz & Paid Ads)',
        pros: ['Direct enterprise contract closing', 'High ACV deals (₹2.5L+ per year)', 'Dominates Google & LinkedIn search ads'],
        cons: ['High customer acquisition cost upfront'],
        tradeoffs: 'Allocates 55%+ budget to SDR sales hiring & sponsored LinkedIn campaigns',
        bestFor: 'Funded SaaS teams targeting large enterprise accounts',
        budgetDiff: '+45% Growth Budget',
        riskDiff: 'High Growth Risk',
        expectedOutcome: 'Hit $1M ARR run-rate within 14 months with top-tier enterprise clients.'
      },
    ];
  } else {
    fallback = [
      {
        name: 'Conservative (Bootstrapped Local Model)',
        pros: ['Zero external debt', '100% equity retention', 'Immediate cash flow focus'],
        cons: ['Slower expansion speed', 'Lower initial reach'],
        tradeoffs: 'Trades scale speed for zero cash burn risk',
        bestFor: 'First-time founders seeking minimal financial risk',
        budgetDiff: '-25% Capital Requirement',
        riskDiff: 'Low Risk',
        expectedOutcome: 'Achieve profitability with zero debt and low fixed overhead.'
      },
      {
        name: 'Balanced (Recommended Growth Path)',
        pros: ['Optimal risk-reward balance', 'Combines digital ads with local presence', 'Strong capital efficiency'],
        cons: ['Requires strict weekly budget monitoring'],
        tradeoffs: 'Balanced distribution across inventory, marketing, and reserves',
        bestFor: 'Growth-focused founders targeting sustainable expansion',
        budgetDiff: 'Standard Allocation',
        riskDiff: 'Moderate Risk',
        expectedOutcome: 'Reach steady cash flow break-even by Month 3.'
      },
      {
        name: 'Aggressive (Blitzscale & Rapid Expansion)',
        pros: ['Fast market share acquisition', 'Dominates social feeds & local awareness', 'High brand equity'],
        cons: ['Higher cash burn rate', 'Inventory risk if sales lag'],
        tradeoffs: 'Allocates 50%+ capital to paid marketing and influencer seeding',
        bestFor: 'Capitalized founders aiming for rapid category dominance',
        budgetDiff: '+40% Marketing Spend',
        riskDiff: 'High Growth Risk',
        expectedOutcome: 'Capture top market share across regional hubs within 6 months.'
      },
    ];
  }

  return executeVDEModule<AlternativeStrategiesData>(
    'alternativeStrategies',
    prompt,
    profile,
    fallback,
    'Strategic Alternatives Comparison',
    `Evaluation of Conservative, Balanced, and Aggressive strategic paths for ${profile.businessName}`
  );
}
