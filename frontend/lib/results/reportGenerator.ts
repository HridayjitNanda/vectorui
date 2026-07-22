import { AnswerMap } from '@/types/interview';

export interface BusinessReportData {
  businessName: string;
  businessType: string;
  category: string;
  location: string;
  budgetFormatted: string;
  budgetValue: number;
  readinessScore: number;
  isOnline: boolean;
  
  // Section 1: Summary
  summary: {
    goal: string;
    targetAudience: string;
    businessModel: string;
    launchTimeline: string;
    priority: string;
    usp: string;
    reasoning: string;
  };

  // Section 2: Market Research
  marketResearch: {
    demandScore: number;
    growthTrend: string;
    marketSaturation: string;
    targetCustomerSize: string;
    industryOutlook: string;
    opportunityScore: string;
    reasoning: string;
  };

  // Section 3: Location Intel
  locationIntel: {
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
    reasoning: string;
  };

  // Section 4: Suppliers
  suppliers: Array<{
    id: string;
    name: string;
    category: string;
    location: string;
    moq: string;
    qualityRating: number;
    estimatedCost: string;
    shippingTime: string;
    icon: string;
  }>;

  // Section 5: Budget Allocation
  budgetItems: Array<{
    category: string;
    percentage: number;
    amount: string;
    description: string;
    color: string;
  }>;
  budgetReasoning: string;

  // Section 6: Competition
  competition: {
    competitors: Array<{
      name: string;
      rating: number;
      strengths: string[];
      weaknesses: string[];
      complaints: string;
      expectations: string;
    }>;
    biggestOpportunity: string;
    reasoning: string;
  };

  // Section 7: Risk Analysis
  risks: Array<{
    category: string;
    level: 'High' | 'Medium' | 'Low';
    probability: string;
    prevention: string;
  }>;

  // Section 8: Roadmap
  roadmap: Array<{
    week: string;
    title: string;
    milestone: string;
    tasks: string[];
  }>;

  // Section 9: Recommendations
  recommendations: Array<{
    id: string;
    title: string;
    description: string;
    impact: 'High' | 'Critical' | 'Medium';
    priority: 'P1' | 'P2' | 'P3';
    reasoning: string;
  }>;

  // Section 10: If I Were You
  ifIWereYou: string;

  // Section 11: Alternatives
  alternatives: Array<{
    name: string;
    pros: string[];
    cons: string[];
    budgetDiff: string;
    riskDiff: string;
    expectedOutcome: string;
  }>;
}

export function generateReportFromInterview(
  businessType: string,
  answers: AnswerMap
): BusinessReportData {
  const name = businessType || 'Streetwear Clothing Brand';
  const location = (answers['city'] as string) || 'Chandigarh';
  const rawBudget = (answers['budget'] as number) ?? 3;
  const isOnline = answers['business_model'] === 'online' || answers['sales_channel'] === 'online';
  
  const budgetFormattedMap = [
    '₹40,000', '₹80,000', '₹1,50,000', '₹3,50,000', '₹7,50,000',
    '₹18,000,00', '₹35,00,000', '₹75,00,000', '₹1.5 Crore', '₹3.5 Crore', '₹8 Crore+'
  ];
  const budgetFormatted = budgetFormattedMap[rawBudget] || '₹5,00,000';

  return {
    businessName: name,
    businessType: name,
    category: 'Startup Execution',
    location: location,
    budgetFormatted: budgetFormatted,
    budgetValue: rawBudget,
    readinessScore: 89,
    isOnline: Boolean(isOnline),

    summary: {
      goal: `Launch a high-margin ${name} with sustainable growth and direct-to-consumer reach.`,
      targetAudience: (answers['target_age'] as string) || 'Gen Z & Young Professionals (18–32 years)',
      businessModel: isOnline ? 'Direct-To-Consumer (D2C) E-commerce' : 'Omnichannel Retail + Walk-in Boutique',
      launchTimeline: '8–12 Weeks',
      priority: 'Brand Identity & Product Quality Validation',
      usp: 'Unique urban design aesthetic with localized fast order fulfillment.',
      reasoning: `Based on your chosen budget (${budgetFormatted}) and primary market focus in ${location}, a focused D2C or hybrid approach minimizes initial overhead while allowing rapid iteration on customer feedback.`
    },

    marketResearch: {
      demandScore: 88,
      growthTrend: '+24% YoY Regional Growth',
      marketSaturation: 'Medium (High demand, fragmented supply)',
      targetCustomerSize: '1.2M potential local & regional buyers',
      industryOutlook: 'Extremely Favorable',
      opportunityScore: 'Excellent (92/100)',
      reasoning: 'Customer buying patterns show a strong shift toward independent niche brands over generic mass market products. The rise of social-commerce allows low acquisition costs if visual branding is strong.'
    },

    locationIntel: {
      isOffline: !isOnline,
      offlineAreas: [
        {
          name: `${location} Main Commercial Hub (Sector 17 / Ind Area)`,
          avgRent: '₹45,000 – ₹70,000 / mo',
          footfall: 'High (8,000+ daily weekend walk-ins)',
          nearbyCustomers: 'College students, young professionals',
          competition: '3 Direct Competitors within 1.5km',
          accessibility: 'Excellent public transport & parking',
          reason: 'Highest density of your primary demographic with strong impulse purchase tendencies.'
        },
        {
          name: `${location} Boutique High Street`,
          avgRent: '₹30,000 – ₹45,000 / mo',
          footfall: 'Moderate (High intent buyers)',
          nearbyCustomers: 'Affluent residential families',
          competition: '1 Premium Boutique',
          accessibility: 'Good road connectivity',
          reason: 'Lower rental overhead with higher ticket size potential per transaction.'
        },
        {
          name: `${location} Emerging Creative District`,
          avgRent: '₹20,000 – ₹32,000 / mo',
          footfall: 'Growing rapid footfall',
          nearbyCustomers: 'Designers, freelancers, students',
          competition: 'None',
          accessibility: 'Moderate',
          reason: 'Ideal for establishing a flagship studio-cum-cafe concept at minimal fixed cost.'
        }
      ],
      onlineZones: {
        recommendedWarehouse: `Central Hub in ${location} outskirts (Zero GST friction)`,
        fulfillmentCenters: ['Delhi NCR Micro-Hub', 'Mumbai Regional Depot', 'Bengaluru South Node'],
        shippingZones: ['Zone A (Same Day Local)', 'Zone B (2-Day Tier-1 Metros)', 'Zone C (3-4 Day Pan India)'],
        targetCities: [location, 'Delhi NCR', 'Bengaluru', 'Mumbai', 'Pune']
      },
      reasoning: 'Logistics data indicates that fulfillment speed directly correlates with repeat purchase rates. Locating your hub near regional express transit reduces courier costs by up to 18%.'
    },

    suppliers: [
      {
        id: 'sup-1',
        name: 'Apex Premium Textiles & Mills',
        category: 'Fabric & Material Supply',
        location: 'Ludhiana / Surat',
        moq: '100 Meters',
        qualityRating: 4.9,
        estimatedCost: '₹180 - ₹320 / meter',
        shippingTime: '3-5 Days',
        icon: '🪡'
      },
      {
        id: 'sup-2',
        name: 'EcoKraft Custom Packaging Co.',
        category: 'Packaging & Unboxing',
        location: 'Delhi NCR',
        moq: '500 Units',
        qualityRating: 4.8,
        estimatedCost: '₹22 - ₹45 / box',
        shippingTime: '4-6 Days',
        icon: '📦'
      },
      {
        id: 'sup-3',
        name: 'Vanguard Garment Works',
        category: 'Manufacturing & Stitching',
        location: 'Tirupur / Jaipur',
        moq: '50 Pieces / style',
        qualityRating: 4.7,
        estimatedCost: '₹280 - ₹450 / finished unit',
        shippingTime: '7-10 Days',
        icon: '🏭'
      },
      {
        id: 'sup-4',
        name: 'PixelCraft Product Studio',
        category: 'Photography & Creative',
        location: location,
        moq: '1 Shoot Batch (20 items)',
        qualityRating: 4.9,
        estimatedCost: '₹12,000 / day shoot',
        shippingTime: '48 Hours delivery',
        icon: '📸'
      }
    ],

    budgetItems: [
      { category: 'Initial Inventory / Production', percentage: 35, amount: '₹1,75,000', description: 'Raw materials, sample development & initial production batch', color: '#FF6B35' },
      { category: 'Marketing & Influencer Ads', percentage: 25, amount: '₹1,25,000', description: 'Meta & Instagram performance ads, influencer seeding', color: '#60A5FA' },
      { category: 'Website & Digital Setup', percentage: 12, amount: '₹60,000', description: 'Shopify theme customization, domain, payment gateway & tools', color: '#34D399' },
      { category: 'Packaging & Branding Assets', percentage: 10, amount: '₹50,000', description: 'Custom boxes, poly-mailers, tags & thank you cards', color: '#FFD166' },
      { category: 'Photography & Content Creation', percentage: 8, amount: '₹40,000', description: 'Lookbook shoot, studio rental & model charges', color: '#F472B6' },
      { category: 'Legal, GST & Business Setup', percentage: 5, amount: '₹25,000', description: 'GST registration, trademark filing & accounting setup', color: '#818CF8' },
      { category: 'Emergency Contingency Fund', percentage: 5, amount: '₹25,000', description: 'Buffer for unexpected shipping delays or rework', color: '#9CA3AF' }
    ],
    budgetReasoning: 'Allocating 35% to initial production ensures clean product execution without over-leveraging capital before customer validation. Keeping 25% for marketing guarantees launch momentum.',

    competition: {
      competitors: [
        {
          name: 'UrbanThread Co.',
          rating: 4.3,
          strengths: ['Strong Instagram presence', 'Large SKU catalog'],
          weaknesses: ['Slow 7-day delivery', 'Poor customer support turnaround'],
          complaints: 'Customers complain about sizing inconsistency and delayed refunds.',
          expectations: 'Fast dispatch and transparent sizing guides.'
        },
        {
          name: 'NicheVibe Apparel',
          rating: 4.1,
          strengths: ['Low price point', 'Frequent discount promos'],
          weaknesses: ['Thin fabric quality', 'Generic unboxing experience'],
          complaints: 'Fabric shrinks after first wash; unboxing feels cheap.',
          expectations: 'Durable materials with premium tactile packaging.'
        }
      ],
      biggestOpportunity: 'Most competitors in your space suffer from slow delivery times (5–8 days) and mediocre unboxing presentation. Offering 48-hour local dispatch with premium unboxing will instantly differentiate your brand.',
      reasoning: 'Analyzing customer complaint logs of key competitors reveals that post-purchase satisfaction drops heavily during fulfillment delays. Solving this builds immediate word-of-mouth loyalty.'
    },

    risks: [
      { category: 'Cash Flow Lock-up', level: 'High', probability: 'Medium', prevention: 'Negotiate 30% advance / 70% delivery payment terms with manufacturers.' },
      { category: 'Supply Chain Bottlenecks', level: 'Medium', probability: 'High', prevention: 'Keep 2 backup suppliers vetted for core raw materials.' },
      { category: 'Customer Acquisition Cost (CAC) Spike', level: 'High', probability: 'Medium', prevention: 'Build an organic micro-influencer network before turning on paid ads.' },
      { category: 'Inventory Overstock', level: 'Medium', probability: 'Low', prevention: 'Produce small test batches of 30-50 units per design before full production runs.' }
    ],

    roadmap: [
      { week: 'Week 1', title: 'Brand & Legal Setup', milestone: 'GST & Trademark Submitted', tasks: ['Finalize brand name & logo', 'Register GST & Business entity', 'Order sample swatches from 3 suppliers'] },
      { week: 'Week 2', title: 'Sample Validation & Tech', milestone: 'Shopify Store Built & Tested', tasks: ['Approve final garment samples', 'Setup Shopify store & payment gateway', 'Order custom packaging boxes'] },
      { week: 'Week 3', title: 'Content & Photography', milestone: 'Lookbook Shoot Completed', tasks: ['Hire models & photographer', 'Conduct product shoot in studio', 'Create 20+ short video reels for launch'] },
      { week: 'Week 4', title: 'Batch Production & Teaser', milestone: 'Inventory Received in Warehouse', tasks: ['Receive bulk inventory batch', 'Quality check & tag garments', 'Launch Instagram teaser campaign'] },
      { week: 'Week 5', title: 'Official Launch & Ads', milestone: 'First 50 Orders Dispatched', tasks: ['Go live on website', 'Turn on Meta targeted ad campaigns', 'Send seeding kits to 15 micro-influencers'] }
    ],

    recommendations: [
      {
        id: 'rec-1',
        title: 'Launch D2C First, Delay Physical Retail',
        description: 'Testing designs online minimizes fixed lease liabilities while allowing real-time revenue validation.',
        impact: 'Critical',
        priority: 'P1',
        reasoning: 'Saving ₹45k/month in rent allows you to funnel capital directly into performance marketing and inventory iteration.'
      },
      {
        id: 'rec-2',
        title: 'Leverage Local Micro-Influencer Seeding',
        description: 'Gift 20 local regional creators lookbook items prior to launch date to build authentic social proof.',
        impact: 'High',
        priority: 'P1',
        reasoning: 'Micro-influencers under 25k followers carry 4x higher engagement rates than macro celebrities at a fraction of the cost.'
      },
      {
        id: 'rec-3',
        title: 'Implement Express Local Dispatch',
        description: 'Partner with local hyper-local couriers (Dunzo/Porter/Delhivery Direct) for 24-hour delivery in your primary city.',
        impact: 'High',
        priority: 'P2',
        reasoning: 'Local express delivery boosts checkout conversion rates by up to 32% among impulse shoppers.'
      }
    ],

    ifIWereYou: `If I were starting this ${name} with ${budgetFormatted} in ${location}, I would launch online first. I'd source high-gsm cotton fabrics directly from vetted Ludhiana mills, skip the physical store rent for the first 6 months, and focus 80% of my initial energy on creating captivating reel content for Instagram. Your audience buys into the aesthetic first and the product second. Make unboxing memorable, ship fast, and re-invest your first month's profits straight back into inventory.`,

    alternatives: [
      {
        name: 'Strategy A: Pure D2C E-Commerce (Recommended)',
        pros: ['Lowest fixed overhead', 'Pan-India customer reach', 'Fast iteration'],
        cons: ['Higher initial ad spending required', 'Return handling logistics'],
        budgetDiff: '0% (Standard Budget)',
        riskDiff: 'Lowest overall risk profile',
        expectedOutcome: 'Break-even in Month 3 with scalable ad revenue.'
      },
      {
        name: 'Strategy B: Physical Pop-Up & Boutique Partnering',
        pros: ['Instant touch-and-feel trust', 'Zero online ad dependency', 'Local buzz'],
        cons: ['High venue rental costs', 'Limited to single city footprint'],
        budgetDiff: '+35% Budget required for lease security',
        riskDiff: 'Medium-High fixed cost risk',
        expectedOutcome: 'High local brand awareness with steady retail margin.'
      },
      {
        name: 'Strategy C: Marketplace First (Amazon & Flipkart)',
        pros: ['Built-in customer search traffic', 'Simplified logistics handling'],
        cons: ['High marketplace commissions (18-25%)', 'No brand equity ownership'],
        budgetDiff: '-20% Budget (Lower branding expense)',
        riskDiff: 'Price-war dependency risk',
        expectedOutcome: 'Quick initial volume sales but low long-term margin.'
      }
    ]
  };
}
