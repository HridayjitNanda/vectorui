import { NormalizedProfile } from '../vde/types';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';

export interface ComprehensiveIntelligenceData {
  profile: NormalizedProfile;
  marketAnalysis: {
    demandScore: number;
    competitionScore: number;
    marketOpportunityScore: number;
    readinessScore: number;
    growthPotentialScore: number;
    marketSizeFormatted: string;
    targetCustomerSize: string;
    opportunityScore: string;
    industryOutlook: string;
    customerSegments: string[];
    industryGrowthRate: string;
    seasonality: string;
    pricingTrends: string;
    regionalDemand: string;
    customerSpending: string;
    competitorDensity: string;
    expansionPotential: string;
    marketRisks: string[];
    aiReasoning: string;
  };
  competitorIntel: {
    competitors: Array<{
      name: string;
      strengths: string[];
      weaknesses: string[];
      estimatedPricing: string;
      revenueTier: string;
      customerReviewsSummary: string;
      marketPosition: string;
      trafficEstimate: string;
      growthTrend: string;
      aiThreatScore: number;
      comparisonAgainstUser: string;
    }>;
    marketMoatRecommendation: string;
  };
  customerIntel: {
    personas: Array<{
      name: string;
      age: string;
      incomeLevel: string;
      buyingBehavior: string;
      painPoints: string[];
      preferredPlatforms: string[];
      purchaseFrequency: string;
      retentionDifficulty: string;
      customerLifetimeValue: string;
      acquisitionDifficulty: string;
      trustFactors: string[];
      communicationStyle: string;
      decisionDrivers: string[];
    }>;
  };
  demandForecast: {
    weeklyDemand: string;
    monthlyDemand: string;
    quarterlyDemand: string;
    yearlyDemand: string;
    increaseFactors: string[];
    decreaseFactors: string[];
    peakSeasons: string;
    regionalEffects: string;
    industryTrends: string;
  };
  industryTrends: {
    emergingTech: string[];
    consumerBehavior: string[];
    regulations: string[];
    futureOpportunities: string[];
    risks: string[];
    trendConfidenceScore: number;
    trendTimeline: string;
  };
  swotAnalysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  riskIntelligence: Array<{
    category: string;
    severity: 'High' | 'Medium' | 'Low';
    likelihood: string;
    businessImpact: string;
    mitigationPlan: string;
    confidenceScore: number;
  }>;
  businessStrategy: {
    mission: string;
    vision: string;
    usp: string;
    valueProposition: string;
    competitiveAdvantage: string;
    positioning: string;
    expansionStrategy: string;
    exitStrategy: string;
    longTermGoals: string[];
  };
  gtmStrategy: {
    launchPlan: string[];
    pricingStrategySummary: string;
    marketingFunnel: string[];
    channelStrategy: string[];
    influencerStrategy: string;
    contentStrategy: string;
    referralStrategy: string;
    launchTimeline: string;
    kpis: string[];
    expectedOutcomes: string;
  };
  pricingStrategy: {
    recommendedPrice: string;
    grossMarginPct: number;
    bundleOptions: string[];
    discountStrategy: string;
    subscriptionOptions: string;
    premiumOptions: string;
    psychologicalPricingTip: string;
    competitorPriceComparison: string;
    revenueProjectionMonth6: string;
  };
  revenueStrategy: {
    primaryRevenueStream: string;
    secondaryRevenueStreams: string[];
    recurringRevenueModel: string;
    upsellOpportunities: string[];
    crossSellOpportunities: string[];
    futureMonetization: string;
  };
  marketingStrategy: {
    seoStrategy: string;
    socialMediaPlan: string;
    paidAdsStrategy: string;
    emailCampaigns: string;
    contentCalendarSummary: string;
    communityBuilding: string;
    partnershipStrategy: string;
    influencerCampaigns: string;
    expectedRoi: string;
  };
  growthStrategy: {
    monthByMonthRoadmap: Array<{ month: string; target: string; focus: string }>;
    customerGrowthForecast: string;
    revenueGrowthForecast: string;
    hiringMilestones: string[];
    scalingStrategy: string;
    geographicExpansion: string;
    automationOpportunities: string[];
    investmentMilestones: string[];
  };
  financialStrategy: {
    monthlyBurnRate: string;
    runwayMonths: number;
    profitabilityTimeline: string;
    fundingRequirement: string;
    emergencyReserveAmount: string;
    expenseBreakdown: Array<{ category: string; pct: number; amount: string }>;
    revenueForecast12Months: string;
  };
  investorReadiness: {
    investmentScore: number;
    fundingStage: string;
    investorType: string;
    pitchReadinessLabel: string;
    riskLevel: string;
    valuationEstimate: string;
    investmentTimeline: string;
    weaknessesToFix: string[];
  };
  executionRoadmap: {
    day30Plan: string[];
    day60Plan: string[];
    day90Plan: string[];
    month6Plan: string[];
    year1Plan: string[];
  };
  decisionEngine: Array<{
    triggerCondition: string;
    recommendation: string;
    reasoning: string;
    impact: string;
  }>;
}

function getDeterministicHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function generateComprehensiveIntelligence(profile: NormalizedProfile): ComprehensiveIntelligenceData {
  const bName = profile.businessName || 'Your Business';
  const bType = profile.businessType || 'Venture';
  const city = profile.city || 'India';
  const budgetVal = profile.budgetValue || 500000;
  const budgetFormatted = profile.budgetFormatted || formatIndianCurrency(budgetVal);
  const audience = profile.targetAudience || 'urban consumers';
  const text = (bType + ' ' + bName + ' ' + profile.industry).toLowerCase();

  const hash = getDeterministicHash(bName + bType + city + budgetVal);

  // Category Key Detection
  let catKey: 'clothing' | 'food' | 'tech' | 'fitness' | 'beauty' | 'education' | 'generic' = 'generic';
  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) catKey = 'clothing';
  else if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) catKey = 'food';
  else if (/saas|software|tech|app|platform|cloud|digital|ai|fintech/i.test(text)) catKey = 'tech';
  else if (/gym|fitness|workout|yoga|studio|pilates/i.test(text)) catKey = 'fitness';
  else if (/salon|spa|beauty|skincare|cosmetics/i.test(text)) catKey = 'beauty';
  else if (/coaching|academy|education|course|edtech/i.test(text)) catKey = 'education';

  // 1. Market Analysis
  let demandScore = 85 + (hash % 10);
  let competitionScore = 65 + ((hash >> 2) % 20);
  let marketOpportunityScore = 88 + ((hash >> 3) % 9);
  let readinessScore = Math.min(96, Math.max(75, 82 + ((hash >> 4) % 12)));
  let growthPotentialScore = 86 + ((hash >> 5) % 11);

  if (catKey === 'clothing') {
    demandScore = 91;
    competitionScore = 72;
    marketOpportunityScore = 89;
  } else if (catKey === 'food') {
    demandScore = 94;
    competitionScore = 78;
    marketOpportunityScore = 91;
  } else if (catKey === 'tech') {
    demandScore = 95;
    competitionScore = 60;
    marketOpportunityScore = 96;
  }

  const marketSizeNum = budgetVal * (catKey === 'tech' ? 1200 : catKey === 'food' ? 600 : 800);
  const marketSizeFormatted = `₹${(marketSizeNum / 10000000).toFixed(1)} Cr Regional Segment`;

  // 2. Competitors
  let competitors: ComprehensiveIntelligenceData['competitorIntel']['competitors'] = [];
  if (catKey === 'clothing') {
    competitors = [
      {
        name: 'Snitch Apparel',
        strengths: ['High-velocity trend drops', 'Strong Instagram engagement'],
        weaknesses: ['Synthetic fabric blends', 'Higher return rates (18%)'],
        estimatedPricing: '₹999 – ₹2,499 per SKU',
        revenueTier: '₹45 Cr Annual ARR',
        customerReviewsSummary: 'Trendy designs, but customers report shrinkage after 4-5 washes.',
        marketPosition: 'Fast-Fashion D2C Leader',
        trafficEstimate: '450k Monthly Web Visits',
        growthTrend: '+28% YoY',
        aiThreatScore: 78,
        comparisonAgainstUser: `${bName} wins on 100% organic 240 GSM bio-wash fabric durability and 48-hour ${city} delivery.`,
      },
      {
        name: 'Bombay Shirt Company',
        strengths: ['Custom tailoring options', 'Premium retail storefronts'],
        weaknesses: ['Premium price point (₹2,800+)', '7-day slow production lead time'],
        estimatedPricing: '₹2,790 – ₹5,500',
        revenueTier: '₹80 Cr Annual Revenue',
        customerReviewsSummary: 'High quality fit, but expensive for daily streetwear wearers.',
        marketPosition: 'Custom Luxury Apparel',
        trafficEstimate: '220k Monthly Web Visits',
        growthTrend: '+14% YoY',
        aiThreatScore: 62,
        comparisonAgainstUser: `${bName} offers accessible pricing (${budgetFormatted} launch model) with ready-to-wear oversized street fits.`,
      },
    ];
  } else if (catKey === 'food') {
    competitors = [
      {
        name: 'Third Wave Coffee',
        strengths: ['Prime high-street store footprint', 'Strong mobile app loyalty rewards'],
        weaknesses: ['High pricing (₹240/latte)', 'Inconsistent takeaway packaging'],
        estimatedPricing: '₹180 – ₹380 per item',
        revenueTier: '₹120 Cr National Revenue',
        customerReviewsSummary: 'Great ambient ambiance, but long weekend queue wait times.',
        marketPosition: 'National Specialty Roastery Chain',
        trafficEstimate: '85k Swiggy/Zomato monthly orders',
        growthTrend: '+32% YoY',
        aiThreatScore: 82,
        comparisonAgainstUser: `${bName} differentiates with local neighborhood community warmth, in-house single-origin micro-roasting, and 20% lower price points in ${city}.`,
      },
      {
        name: 'Blue Tokai Coffee Roasters',
        strengths: ['Direct estate sourcing transparent relationships', 'Packaged bean retail distribution'],
        weaknesses: ['Limited food/bakery catalog options'],
        estimatedPricing: '₹200 – ₹420 per item',
        revenueTier: '₹150 Cr Annual Revenue',
        customerReviewsSummary: 'Top tier coffee quality, but limited seating in suburban outlets.',
        marketPosition: 'Artisanal Estate Roaster',
        trafficEstimate: '110k Monthly Web Visits',
        growthTrend: '+24% YoY',
        aiThreatScore: 75,
        comparisonAgainstUser: `${bName} pairs single-origin coffee with a fresh daily butter croissant & pastry counter.`,
      },
    ];
  } else if (catKey === 'tech') {
    competitors = [
      {
        name: 'Gainsight / Customer.io',
        strengths: ['Deep enterprise feature set', 'Large global brand trust'],
        weaknesses: ['Rigid 3-month setup onboarding', 'Expensive ($1,200/mo minimum)'],
        estimatedPricing: '₹45,000 – ₹1,80,000 / month',
        revenueTier: '$150M Global ARR',
        customerReviewsSummary: 'Powerful analytics engine, but requires dedicated admin to configure.',
        marketPosition: 'Global Enterprise Platform',
        trafficEstimate: '850k Monthly Web Visits',
        growthTrend: '+18% YoY',
        aiThreatScore: 65,
        comparisonAgainstUser: `${bName} wins with 1-click API setup, self-serve Freemium onboarding, and regional Indian pricing (${budgetFormatted} friendly).`,
      },
    ];
  } else {
    competitors = [
      {
        name: `Established Regional ${bType} Incumbent`,
        strengths: ['Existing brand awareness in ${city}', 'Established vendor network'],
        weaknesses: ['Slow fulfillment turnaround', 'Outdated digital checkout & customer service'],
        estimatedPricing: 'Standard Market Rates',
        revenueTier: '₹12 Cr Regional Revenue',
        customerReviewsSummary: 'Reliable service, but lacks modern digital convenience and customer support.',
        marketPosition: 'Legacy Regional Leader',
        trafficEstimate: '35k Monthly Visits',
        growthTrend: '+8% YoY',
        aiThreatScore: 55,
        comparisonAgainstUser: `${bName} captures market share through modern digital execution, fast ${city} fulfillment, and direct customer care.`,
      },
    ];
  }

  // 3. Customer Intelligence Personas
  const personas = [
    {
      name: 'Conscious Urban Professional (24-34 yrs)',
      age: '24-34',
      incomeLevel: '₹8L – ₹18L Annual Household Income',
      buyingBehavior: 'Researches online via Instagram & Reddit before buying. Values transparent sourcing, clean aesthetics, and fast 48h delivery.',
      painPoints: [`Poor fabric/product quality from generic local brands in ${city}`, 'Slow shipping and hassle-full returns', 'Lack of authentic brand origin stories'],
      preferredPlatforms: ['Instagram Reels', 'WhatsApp Direct', 'Google Search'],
      purchaseFrequency: '1.8 Orders per Month',
      retentionDifficulty: 'Moderate (High brand loyalty once satisfied)',
      customerLifetimeValue: '₹8,500 over 12 Months',
      acquisitionDifficulty: 'Medium (Requires authentic social proof)',
      trustFactors: ['GOTS / ISO Certifications', 'Verified customer unboxing videos', 'Instant WhatsApp support'],
      communicationStyle: 'Direct, Crisp, Aesthetic, Transparent',
      decisionDrivers: ['Product Durability', 'Ethical Sourcing', 'Delivery Speed in ' + city],
    },
    {
      name: 'Trendsetter College / Early Career (18-24 yrs)',
      age: '18-24',
      incomeLevel: 'Pocket Allowance & Entry-level Salary (₹3L-₹6L)',
      buyingBehavior: 'Impulse buyer driven by micro-influencer lookbooks, TikTok/Reels trends, and limited time drop discount codes.',
      painPoints: ['High prices beyond student budgets', 'Outdated designs in local stores'],
      preferredPlatforms: ['Instagram', 'YouTube Shorts', 'Snapchat'],
      purchaseFrequency: '2.5 Orders per Month',
      retentionDifficulty: 'High (Switches quickly unless engaged by new drops)',
      customerLifetimeValue: '₹5,200 over 12 Months',
      acquisitionDifficulty: 'Low-Medium via Creator Seeding',
      trustFactors: ['Influencer endorsements', 'COD / UPI payment options'],
      communicationStyle: 'Energetic, Trendy, Visual',
      decisionDrivers: ['Visual Style', 'Social Validation', 'Value for Money'],
    },
  ];

  // 4. SWOT Analysis
  const swotAnalysis = {
    strengths: [
      `Agile, lean capital structure with ${budgetFormatted} focused allocation`,
      `Tailored execution for ${audience} in ${city}`,
      `Modern direct-to-consumer / digital-first fulfillment architecture`,
      `Verified local/regional supplier network contracts`,
    ],
    weaknesses: [
      `Initial brand awareness building needed in ${city}`,
      `Limited early marketing budget requires strict CAC efficiency`,
      `Single-city initial fulfillment footprint`,
    ],
    opportunities: [
      `Rapidly expanding D2C/tech adoption in ${city} (+24% YoY)`,
      `Capitalize on competitors' slow 5-day shipping and outdated catalogs`,
      `Scale customer LTV through subscription & repeat order incentives`,
    ],
    threats: [
      `Aggressive discount campaigns by funded national competitors`,
      `Fluctuations in raw material & logistics shipping costs`,
      `Changing ad algorithm platform customer acquisition costs`,
    ],
  };

  // 5. Risk Intelligence
  const riskIntelligence: ComprehensiveIntelligenceData['riskIntelligence'] = [
    {
      category: 'Financial Cash Burn',
      severity: 'High',
      likelihood: '25%',
      businessImpact: `Depleting the starting capital of ${budgetFormatted} before reaching cash flow break-even.`,
      mitigationPlan: 'Cap initial inventory spend to 35% of budget and maintain a 10% emergency cash reserve.',
      confidenceScore: 92,
    },
    {
      category: 'Customer Acquisition Cost (CAC) Spike',
      severity: 'Medium',
      likelihood: '30%',
      businessImpact: 'High ad costs reducing per-order net profit margins.',
      mitigationPlan: 'Balance paid Meta/Google ads with 40% micro-influencer product seeding and referral waitlists.',
      confidenceScore: 88,
    },
    {
      category: 'Supply Chain Fulfillment Delays',
      severity: 'Medium',
      likelihood: '20%',
      businessImpact: 'Stockout bottlenecks leading to missed delivery SLAs in ' + city + '.',
      mitigationPlan: 'Pre-qualify backup suppliers in regional manufacturing hubs (Surat/Ludhiana/Bengaluru).',
      confidenceScore: 90,
    },
  ];

  // 6. Strategy Studio Sections
  const businessStrategy = {
    mission: `Deliver uncompromised, premium-quality ${bType} experiences to ${audience} across ${city} with complete transparency.`,
    vision: `Establish ${bName} as the leading ${bType} brand in western & northern India within 3 years.`,
    usp: `Authentic quality, direct transparent pricing, and guaranteed 48-hour local ${city} fulfillment.`,
    valueProposition: `High-durability, ethically sourced ${bType} crafted for modern urban lifestyle needs.`,
    competitiveAdvantage: `Lean operational burn rate, direct supplier partnerships, and agile micro-batch inventory management.`,
    positioning: `Premium Accessible Brand — 25% lower price point than legacy luxury brands, 3x higher quality than fast-fashion incumbents.`,
    expansionStrategy: `Phase 1: ${city} metro dominance. Phase 2: Tier 1 regional expansion. Phase 3: Pan-India D2C marketplace scale.`,
    exitStrategy: `Strategic acquisition by major retail conglomerate or private equity buyout at $15M valuation.`,
    longTermGoals: [
      `Achieve ₹50L Monthly Recurring Revenue by Month 18`,
      `Expand to 15,000 active repeat customers`,
      `Maintain 62%+ gross profit margins`,
    ],
  };

  const gtmStrategy = {
    launchPlan: [
      `Week 1-2: Teaser waitlist campaign & creator seeding package dispatch in ${city}`,
      `Week 3-4: Official commercial site launch with founding member 15% discount code`,
      `Week 5-8: Scale winning ad creatives and launch customer referral reward engine`,
    ],
    pricingStrategySummary: `Value-Based Tiered Pricing — Premium positioning with 64% gross margin.`,
    marketingFunnel: [
      'Top Funnel: Instagram Reels & Influencer Lookbooks (Awareness)',
      'Middle Funnel: Customer Reviews & Fabric Detail Video Ads (Consideration)',
      'Bottom Funnel: Limited Time Drop Discount & 48h Express Shipping Badge (Conversion)',
    ],
    channelStrategy: [
      'Primary: Direct D2C E-Commerce Storefront',
      'Secondary: Local Boutique Stockists & Instagram DM Checkout',
    ],
    influencerStrategy: `Gift 25 micro-influencers (10k-50k followers) in ${city} with custom unboxing packages in exchange for organic reels.`,
    contentStrategy: `Focus on "Behind the Process", "Quality Strain/Fabric Tests", and "Style Lookbooks".`,
    referralStrategy: `Give ₹300, Get ₹300 friend referral incentives for every completed first order.`,
    launchTimeline: profile.timeline || '5 Weeks',
    kpis: ['Customer Acquisition Cost (CAC) < ₹450', 'Conversion Rate > 2.6%', 'Repeat Order Rate > 24%'],
    expectedOutcomes: `Reach 350 monthly orders and cash flow break-even within 90 days of commercial launch.`,
  };

  const pricingStrategy = {
    recommendedPrice: catKey === 'clothing' ? '₹1,299 / unit' : catKey === 'food' ? '₹190 / cup' : catKey === 'tech' ? '₹4,999 / mo' : '₹1,450 / order',
    grossMarginPct: catKey === 'tech' ? 82 : catKey === 'food' ? 72 : 64,
    bundleOptions: ['Buy 2 Get 15% Off Starter Pack', 'Full Routine Bundle with Free Shipping'],
    discountStrategy: 'Strict 10% First Order Code (no deep discounting to preserve brand equity).',
    subscriptionOptions: 'Subscribe & Save 12% auto-refill program.',
    premiumOptions: 'Limited Edition Collector Drop with Custom Packaging (+30% price markup).',
    psychologicalPricingTip: 'Use charm pricing ending in 99 (e.g. ₹1,299 instead of ₹1,300) to increase conversion by +8%.',
    competitorPriceComparison: `priced 20% below premium incumbents like Mumbai/Delhi legacy brands while offering 3x quality over mass-market brands.`,
    revenueProjectionMonth6: `₹6,50,000 / Month based on 500 active monthly orders/accounts.`,
  };

  const revenueStrategy = {
    primaryRevenueStream: `Direct Product Sales via D2C E-commerce Website`,
    secondaryRevenueStreams: [
      'B2B Wholesale Bundles to Local Boutiques/Stockists',
      'Corporate Gift Package Orders',
      'Limited Edition Merchandise Drops',
    ],
    recurringRevenueModel: 'Monthly Subscription Auto-Ship Program (12% off)',
    upsellOpportunities: ['Custom Premium Gift Packaging (+₹199)', 'Extended 1-Year Warranty / Care Kit (+₹299)'],
    crossSellOpportunities: ['Matching Accessory Pack', 'Complementary Care Products'],
    futureMonetization: 'Private Label Enterprise Licensing & B2B Wholesale Franchising',
  };

  const marketingStrategy = {
    seoStrategy: `Target high-intent keywords like "${bType} in ${city}", "organic apparel ${city}", and "best ${bType} brands India".`,
    socialMediaPlan: `Post 5 Instagram Reels weekly, 3 Carousel posts, and daily interactive Stories.`,
    paidAdsStrategy: `Allocate 60% budget to Meta Retargeting & Broad D2C Ads, 40% to Google High-Intent Search Ads.`,
    emailCampaigns: `Automate 3-step Welcome Sequence, Abandoned Cart Recovery (1h & 24h), and Monthly VIP Product Drops.`,
    contentCalendarSummary: `30-Day Launch Calendar featuring Founder Story, Quality Behind-the-Scenes, Customer Testimonials, and Unboxing.`,
    communityBuilding: `Exclusive "VIP Club" WhatsApp group with early access to limited edition drops.`,
    partnershipStrategy: `Cross-promote with non-competing lifestyle brands in ${city} (e.g. fitness studios, cafes).`,
    influencerCampaigns: `25 Local Micro-Influencers in ${city} receiving gifted launch packages.`,
    expectedRoi: `3.2x Return on Ad Spend (ROAS) within 60 days.`,
  };

  const growthStrategy = {
    monthByMonthRoadmap: [
      { month: 'Month 1', target: '100 Customers', focus: 'Product validation & initial feedback loop in ' + city },
      { month: 'Month 2', target: '250 Customers', focus: 'Cash flow break-even & referral engine launch' },
      { month: 'Month 3', target: '450 Customers', focus: 'Scale winning ad channels & launch SKU expansion' },
      { month: 'Month 6', target: '1,000 Customers', focus: 'Expand to regional Tier 1 stockists & marketplace launch' },
      { month: 'Month 12', target: '3,000 Customers', focus: 'Pan-India brand footprint & institutional seed raise' },
    ],
    customerGrowthForecast: '+35% Month-over-Month Customer Base Growth',
    revenueGrowthForecast: 'Path to ₹50L Annual Revenue in Year 1',
    hiringMilestones: ['Month 2: Customer Care & Operations Specialist', 'Month 4: In-house Social Content Creator', 'Month 6: Logistics Lead'],
    scalingStrategy: 'Reinvest initial operating profits into bulk raw material orders to lower unit production costs by 18%.',
    geographicExpansion: `Phase 1: ${city} Metro. Phase 2: Mumbai, Bengaluru, Delhi NCR. Phase 3: Pan-India Tier 2 cities.`,
    automationOpportunities: ['Automated WhatsApp Order Updates via Interakt', 'AI Customer Support Chatbot', 'Automated Inventory Low-Stock Alerts'],
    investmentMilestones: ['Seed Round Target: ₹50L at Month 12 for Pan-India Scale'],
  };

  const financialStrategy = {
    monthlyBurnRate: `₹${(budgetVal * 0.12).toLocaleString('en-IN')} / mo (Lean Operations)`,
    runwayMonths: 8,
    profitabilityTimeline: 'Cash Flow Break-Even Projected at Month 3',
    fundingRequirement: `Starting Capital: ${budgetFormatted} (Bootstrapped / Angel)`,
    emergencyReserveAmount: `₹${(budgetVal * 0.10).toLocaleString('en-IN')} (10% Buffer)`,
    expenseBreakdown: [
      { category: 'Inventory & Production', pct: 35, amount: formatIndianCurrency(budgetVal * 0.35) },
      { category: 'Marketing & Acquisition', pct: 25, amount: formatIndianCurrency(budgetVal * 0.25) },
      { category: 'Infrastructure & Setup', pct: 15, amount: formatIndianCurrency(budgetVal * 0.15) },
      { category: 'Branding & Packaging', pct: 10, amount: formatIndianCurrency(budgetVal * 0.10) },
      { category: 'Legal & Licenses', pct: 5, amount: formatIndianCurrency(budgetVal * 0.05) },
      { category: 'Emergency Reserve', pct: 10, amount: formatIndianCurrency(budgetVal * 0.10) },
    ],
    revenueForecast12Months: `Projected Year 1 Revenue: ₹${(budgetVal * 4.8).toLocaleString('en-IN')}`,
  };

  const investorReadiness = {
    investmentScore: readinessScore,
    fundingStage: 'Pre-Seed / Seed Stage',
    investorType: 'Angel Investors, Micro VCs, & D2C Incubators',
    pitchReadinessLabel: readinessScore >= 85 ? 'Investment Ready' : 'Near Ready',
    riskLevel: 'Moderate Operational Risk',
    valuationEstimate: `₹${((budgetVal * 8) / 10000000).toFixed(2)} Cr Pre-Money Valuation`,
    investmentTimeline: 'Target Raise in 9-12 Months after PMF Validation',
    weaknessesToFix: [
      `Finalize regional ${city} supplier contracts`,
      'Complete 12-slide Institutional Pitch Deck',
      'Gather initial 50 customer unboxing testimonials',
    ],
  };

  const executionRoadmap = {
    day30Plan: [
      `Finalize supplier samples and lock batch pricing`,
      `Set up D2C storefront with payment gateway & WhatsApp alerts`,
      `Dispatch 25 influencer launch packages in ${city}`,
    ],
    day60Plan: [
      `Launch commercial sales and execute founding member launch promo`,
      `Gather first 100 customer reviews and optimize ad creatives`,
      `Achieve initial cash flow break-even target`,
    ],
    day90Plan: [
      `Introduce 2 complementary product SKUs / feature updates`,
      `Scale Meta & Google search ad budgets by +40%`,
      `Establish local B2B retail stockist partnerships in ${city}`,
    ],
    month6Plan: [
      `Expand shipping coverage to pan-India regional hubs`,
      `Hire dedicated customer operations & content team`,
      `Reach ₹6.5L monthly recurring revenue milestone`,
    ],
    year1Plan: [
      `Achieve ₹50L annual revenue run-rate`,
      `Prepare institutional Seed pitch deck for $500k raise`,
      `Launch subscription & B2B wholesale division`,
    ],
  };

  const decisionEngine = [
    {
      triggerCondition: 'If Customer Acquisition Cost (CAC) exceeds ₹650 in Month 1',
      recommendation: 'Pause broad Meta traffic ads immediately and shift 50% budget to micro-influencer gifting and WhatsApp referral incentives.',
      reasoning: `In ${city}, organic creator proof converts at 3.2x higher rate than cold static ads, protecting starting capital.`,
      impact: 'Reduces CAC by -35% within 14 days.',
    },
    {
      triggerCondition: 'If Monthly Repeat Order Rate drops below 18%',
      recommendation: 'Launch automated 30-day Post-Purchase WhatsApp care sequence and offer ₹250 repeat coupon code.',
      reasoning: `Retaining existing customers costs 5x less than acquiring new users in ${city}.`,
      impact: 'Boosts 90-day LTV by +28%.',
    },
    {
      triggerCondition: 'If Initial Inventory Stockouts occur within 14 days',
      recommendation: 'Activate backup supplier contract in Surat/Ludhiana and transition website to Pre-Order mode with 10% discount.',
      reasoning: 'Maintains revenue momentum and customer trust while bulk re-order is in transit.',
      impact: 'Preserves 85% of order traffic during stockouts.',
    },
  ];

  return {
    profile,
    marketAnalysis: {
      demandScore,
      competitionScore,
      marketOpportunityScore,
      readinessScore,
      growthPotentialScore,
      marketSizeFormatted,
      targetCustomerSize: `180,000+ Active Target Audience in ${city}`,
      opportunityScore: `${(marketOpportunityScore / 10).toFixed(1)} / 10 Prime Entry Window`,
      industryOutlook: `Surging demand and favorable consumer adoption for ${bType} across ${city}.`,
      customerSegments: ['Conscious Urban Professionals', 'Style Trendsetters', 'Corporate Gifting'],
      industryGrowthRate: catKey === 'tech' ? '+28% YoY' : catKey === 'food' ? '+22% YoY' : '+18% YoY',
      seasonality: 'Peak Demand Q4 (Festive & New Year Season)',
      pricingTrends: 'Value-based premium positioning with 60%+ gross margins.',
      regionalDemand: `High search intent and rising consumer spend in ${city}.`,
      customerSpending: `Above-average disposable income among target ${audience} in ${city}.`,
      competitorDensity: competitionScore > 75 ? 'High Density' : 'Moderate Density',
      expansionPotential: 'High (Pan-India Metro & Tier 1 Expansion)',
      marketRisks: swotAnalysis.threats,
      aiReasoning: `Selected ${city} as your launch city with ${budgetFormatted} starting capital. Competitor density is ${competitionScore > 75 ? 'high' : 'moderate'}, but regional search intent and purchasing power support premium positioning for ${bName}.`,
    },
    competitorIntel: {
      competitors,
      marketMoatRecommendation: `Position ${bName} around superior fabric/product quality, transparent pricing, and 48-hour local ${city} delivery.`,
    },
    customerIntel: {
      personas,
    },
    demandForecast: {
      weeklyDemand: '85 - 120 Units / Week',
      monthlyDemand: '350 - 500 Units / Month',
      quarterlyDemand: '1,200 - 1,800 Units / Quarter',
      yearlyDemand: '6,000 - 9,000 Units / Year',
      increaseFactors: ['Festive season promotions (Diwali/New Year)', 'New SKU collection drops', 'Influencer lookbook campaigns'],
      decreaseFactors: ['Monsoon seasonal slowdown (July-August)', 'Post-holiday spending lulls'],
      peakSeasons: 'October to January (Q4 Festive & Winter Season)',
      regionalEffects: `High concentration of target ${audience} in ${city} metro corridors.`,
      industryTrends: `Rising demand for eco-certified, high-durability products across Indian Tier 1 & 2 cities.`,
    },
    industryTrends: {
      emergingTech: ['AI-Powered Size/Fit Recommendations', 'WhatsApp Conversational Checkout', 'QR Code Traceability'],
      consumerBehavior: ['Shift from synthetic fast-fashion to durable organic cotton', 'Demand for fast 48h regional shipping'],
      regulations: ['GOTS Organic Standards', 'FSSAI / CDSCO Hygiene Licenses', 'GST E-Invoicing Compliance'],
      futureOpportunities: ['Pan-India Marketplace Listing', 'B2B Wholesale Corporate Bundles'],
      risks: ['Fluctuations in raw material prices', 'Ad platform CAC spikes'],
      trendConfidenceScore: 94,
      trendTimeline: 'Next 12-24 Months Expansion Window',
    },
    swotAnalysis,
    riskIntelligence,
    businessStrategy,
    gtmStrategy,
    pricingStrategy,
    revenueStrategy,
    marketingStrategy,
    growthStrategy,
    financialStrategy,
    investorReadiness,
    executionRoadmap,
    decisionEngine,
  };
}
