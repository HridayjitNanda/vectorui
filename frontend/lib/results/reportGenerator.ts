import { AnswerMap } from '@/types/interview';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';
import { calculatePlatformScores } from '@/lib/scoring/scoringEngine';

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
    impact: 'Critical' | 'High' | 'Medium';
    priority: 'P1' | 'P2' | 'P3';
    reasoning: string;
  }>;

  // Section 10: Executive Cofounder Advice
  ifIWereYou: string;

  // Section 11: Strategic Alternatives
  alternatives: Array<{
    name: string;
    pros: string[];
    cons: string[];
    budgetDiff: string;
    riskDiff: string;
    expectedOutcome: string;
  }>;
}

// Simple deterministic hash helper for consistent unique metrics per venture
function getDeterministicHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function generateReportFromInterview(
  businessTypeInput: string,
  options?: {
    city?: string;
    budget?: string | number;
    industryCategory?: string;
    answers?: AnswerMap;
  }
): BusinessReportData {
  const name = businessTypeInput || 'Vector Startup';
  const location = options?.city || 'India';
  const rawBudget = options?.budget || '₹5,00,000';
  const budgetValue = parseIndianBudget(rawBudget) || 500000;
  const budgetFormatted = formatIndianCurrency(budgetValue);
  const hash = getDeterministicHash(name + location);

  const lowerName = name.toLowerCase();
  const lowerCat = (options?.industryCategory || businessTypeInput).toLowerCase();

  // Detect Core Category
  let category: 'food' | 'tech' | 'fashion' | 'beauty' | 'fitness' | 'education' | 'generic' = 'generic';

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|dine|eatery/i.test(lowerName + lowerCat)) {
    category = 'food';
  } else if (/saas|ai|software|tech|app|platform|cloud|tool|digital/i.test(lowerName + lowerCat)) {
    category = 'tech';
  } else if (/clothing|apparel|brand|fashion|wear|streetwear|textile|store/i.test(lowerName + lowerCat)) {
    category = 'fashion';
  } else if (/gym|fitness|workout|yoga|studio|sports/i.test(lowerName + lowerCat)) {
    category = 'fitness';
  } else if (/salon|spa|beauty|skincare|cosmetics|hair/i.test(lowerName + lowerCat)) {
    category = 'beauty';
  } else if (/coaching|academy|school|education|edtech|course|learn/i.test(lowerName + lowerCat)) {
    category = 'education';
  }

  // Calculate platform scores deterministically using centralized scoring engine
  const scores = calculatePlatformScores({
    businessName: name,
    businessType: businessTypeInput,
    category: options?.industryCategory || businessTypeInput,
    location,
    budget: budgetValue,
  });

  const readinessScore = scores.healthScore;
  const demandScore = scores.marketDemand;

  // 3. Category-Specific Data Generators

  // A. Suppliers
  const categorySuppliers = {
    food: [
      { id: 'sup-1', name: 'Blue Mountain Coffee Roasters', category: 'Coffee Beans & Roasts', location, moq: '20 kg', qualityRating: 4.9, estimatedCost: '₹850 / kg', shippingTime: '24 Hours', icon: '☕' },
      { id: 'sup-2', name: 'DeLonghi Commercial Espresso Co.', category: 'Brewing Equipment', location: 'Mumbai', moq: '1 Unit', qualityRating: 4.8, estimatedCost: '₹1,85,000 / machine', shippingTime: '3 Days', icon: '⚙️' },
      { id: 'sup-3', name: 'EcoCraft Biodegradable Cups', category: 'Packaging & Supplies', location: 'Delhi', moq: '2,000 Units', qualityRating: 4.7, estimatedCost: '₹3.2 / piece', shippingTime: '48 Hours', icon: '📦' },
      { id: 'sup-4', name: 'Artisan Dairy & Syrup Wholesalers', category: 'Dairy & Flavorings', location, moq: '50 Liters', qualityRating: 4.8, estimatedCost: '₹62 / liter', shippingTime: 'Daily Dispatch', icon: '🥛' }
    ],
    tech: [
      { id: 'sup-1', name: 'Amazon Web Services (AWS)', category: 'Cloud Hosting & GPUs', location: 'Global / US East', moq: 'Pay-as-you-go', qualityRating: 4.9, estimatedCost: '₹12,000 / month', shippingTime: 'Instant API', icon: '☁️' },
      { id: 'sup-2', name: 'OpenAI / Gemini API Enterprise', category: 'LLM Reasoning & AI', location: 'Global', moq: '1M Tokens', qualityRating: 4.9, estimatedCost: '₹18,000 / month', shippingTime: 'Instant API', icon: '🤖' },
      { id: 'sup-3', name: 'Stripe Payments India', category: 'Payment Gateway', location: 'Bengaluru', moq: 'No Minimum', qualityRating: 4.8, estimatedCost: '2% per transaction', shippingTime: 'Instant Setup', icon: '💳' },
      { id: 'sup-4', name: 'UIUX Pixel Studio', category: 'Product Design & Assets', location, moq: '1 Sprint', qualityRating: 4.7, estimatedCost: '₹35,000 / sprint', shippingTime: '5 Days', icon: '🎨' }
    ],
    fashion: [
      { id: 'sup-1', name: 'Ludhiana Organic Cotton Mills', category: 'Raw Fabrics & Knits', location: 'Ludhiana', moq: '100 Meters', qualityRating: 4.8, estimatedCost: '₹220 / meter', shippingTime: '4 Days', icon: '🧵' },
      { id: 'sup-2', name: 'Surat Garment Fabricators', category: 'Stitching & Sampling', location: 'Surat', moq: '50 Pieces', qualityRating: 4.7, estimatedCost: '₹180 / shirt', shippingTime: '7 Days', icon: '🏭' },
      { id: 'sup-3', name: 'PackWright Custom Poly-mailers', category: 'Branded Packaging', location, moq: '500 Boxes', qualityRating: 4.9, estimatedCost: '₹14 / box', shippingTime: '48 Hours', icon: '📦' },
      { id: 'sup-4', name: 'PixelCraft Product Studio', category: 'Lookbook Shoot & Models', location, moq: '1 Shoot Day', qualityRating: 4.8, estimatedCost: '₹15,000 / shoot', shippingTime: '48 Hours', icon: '📸' }
    ],
    fitness: [
      { id: 'sup-1', name: 'FitEquip Commercial Gym Gear', category: 'Strength & Treadmills', location: 'Pune', moq: '1 Gym Set', qualityRating: 4.8, estimatedCost: '₹2,50,000 / batch', shippingTime: '5 Days', icon: '🏋️' },
      { id: 'sup-2', name: 'RubberMat Floor Systems', category: 'Interlocking Flooring', location: 'Delhi', moq: '500 Sq Ft', qualityRating: 4.7, estimatedCost: '₹65 / sq ft', shippingTime: '3 Days', icon: '🧱' },
      { id: 'sup-3', name: 'Mindbody Gym SaaS & Access', category: 'Member Turnstile & App', location: 'Bengaluru', moq: '1 Software', qualityRating: 4.9, estimatedCost: '₹4,500 / month', shippingTime: 'Instant', icon: '📱' },
      { id: 'sup-4', name: 'PureWhey Nutrition Supplies', category: 'Supplement Retail Counter', location, moq: '20 Tubs', qualityRating: 4.8, estimatedCost: '₹1,400 / tub', shippingTime: '2 Days', icon: '🥤' }
    ],
    beauty: [
      { id: 'sup-1', name: 'AromaLab Essential Formulations', category: 'Organic Skincare Bases', location: 'Mumbai', moq: '10 Liters', qualityRating: 4.9, estimatedCost: '₹850 / liter', shippingTime: '3 Days', icon: '🌿' },
      { id: 'sup-2', name: 'GlassCraft Cosmetic Bottles', category: 'Dropper & Pump Bottles', location: 'Ahmedabad', moq: '500 Units', qualityRating: 4.8, estimatedCost: '₹18 / bottle', shippingTime: '4 Days', icon: '🧪' },
      { id: 'sup-3', name: 'GlamChair Salon Equipment', category: 'Styling Chairs & Steamers', location, moq: '2 Sets', qualityRating: 4.7, estimatedCost: '₹32,000 / chair', shippingTime: '4 Days', icon: '💇' },
      { id: 'sup-4', name: 'PureBotanicals Labs', category: 'Derma Certified Testing', location, moq: '1 Batch Test', qualityRating: 4.9, estimatedCost: '₹12,000 / test', shippingTime: '5 Days', icon: '🔬' }
    ],
    education: [
      { id: 'sup-1', name: 'Vimeo OTT & Video Cloud', category: 'Encrypted Course Streaming', location: 'Global', moq: '1 Account', qualityRating: 4.9, estimatedCost: '₹6,500 / month', shippingTime: 'Instant', icon: '🎥' },
      { id: 'sup-2', name: 'EduStudio Microphones & Lighting', category: 'Recording Hardware', location, moq: '1 Kit', qualityRating: 4.8, estimatedCost: '₹22,000 / kit', shippingTime: '2 Days', icon: '🎙️' },
      { id: 'sup-3', name: 'LMS Custom Developer Network', category: 'Student Portal & Tests', location: 'Bengaluru', moq: '1 Build', qualityRating: 4.7, estimatedCost: '₹40,000 / setup', shippingTime: '7 Days', icon: '💻' },
      { id: 'sup-4', name: 'PrintCraft Workbooks & Notes', category: 'Physical Study Material', location, moq: '100 Copies', qualityRating: 4.8, estimatedCost: '₹85 / copy', shippingTime: '3 Days', icon: '📚' }
    ],
    generic: [
      { id: 'sup-1', name: 'Regional Trade Supplier Co.', category: 'Core Inventory / Materials', location, moq: '50 Units', qualityRating: 4.8, estimatedCost: '35% of unit price', shippingTime: '3 Days', icon: '🏢' },
      { id: 'sup-2', name: 'PackMaster Custom Packaging', category: 'Branded Boxes & Labels', location: 'Delhi', moq: '250 Units', qualityRating: 4.7, estimatedCost: '₹12 / box', shippingTime: '48 Hours', icon: '📦' },
      { id: 'sup-3', name: 'Digital Growth Agency', category: 'Performance Marketing', location, moq: 'Monthly Retainer', qualityRating: 4.8, estimatedCost: '₹25,000 / month', shippingTime: 'Instant', icon: '🚀' },
      { id: 'sup-4', name: 'Compliance & Legal Tax Advisors', category: 'GST & Business Registration', location, moq: '1 Service', qualityRating: 4.9, estimatedCost: '₹8,500 one-time', shippingTime: '3 Days', icon: '⚖️' }
    ]
  };

  // B. Budget Allocation Percentages
  const budgetAllocationMap = {
    food: [
      { category: 'Store Fitout & Kitchen Equipment', percentage: 40, color: '#FF7B6B' },
      { category: 'Initial Rent & Security Lease', percentage: 20, color: '#FFD84D' },
      { category: 'Raw Ingredients & Packaging', percentage: 15, color: '#4FC3C8' },
      { category: 'Marketing & Local Launch Promo', percentage: 15, color: '#60A5FA' },
      { category: 'Licenses, GST & FSSAI Legal', percentage: 5, color: '#34D399' },
      { category: 'Emergency Cash Reserve', percentage: 5, color: '#9CA3AF' }
    ],
    tech: [
      { category: 'Engineering & AI Infrastructure', percentage: 40, color: '#4FC3C8' },
      { category: 'Performance Ads & SEO Marketing', percentage: 30, color: '#FF7B6B' },
      { category: 'UI/UX Design & Brand Assets', percentage: 15, color: '#FFD84D' },
      { category: 'Legal, Terms & Stripe Compliance', percentage: 8, color: '#34D399' },
      { category: 'Emergency Operational Buffer', percentage: 7, color: '#9CA3AF' }
    ],
    fashion: [
      { category: 'Initial Inventory & Fabric Orders', percentage: 35, color: '#FF7B6B' },
      { category: 'Meta Ads & Influencer Seeding', percentage: 25, color: '#60A5FA' },
      { category: 'Packaging & Custom Branding', percentage: 12, color: '#FFD84D' },
      { category: 'Studio Shoot & Lookbook Production', percentage: 13, color: '#4FC3C8' },
      { category: 'Website & Payment Gateway', percentage: 8, color: '#34D399' },
      { category: 'Emergency Buffer', percentage: 7, color: '#9CA3AF' }
    ],
    fitness: [
      { category: 'Equipment Leasing & Procurement', percentage: 45, color: '#FF7B6B' },
      { category: 'Facility Lease Deposit & Flooring', percentage: 25, color: '#FFD84D' },
      { category: 'Local Outdoor & Social Ads', percentage: 15, color: '#4FC3C8' },
      { category: 'Staff Salaries & Certifications', percentage: 10, color: '#34D399' },
      { category: 'Emergency Contingency', percentage: 5, color: '#9CA3AF' }
    ],
    beauty: [
      { category: 'Organic Formulations & Packaging', percentage: 35, color: '#FF7B6B' },
      { category: 'Influencer Marketing & Micro-Creators', percentage: 30, color: '#60A5FA' },
      { category: 'Dermatological Testing & Certifications', percentage: 15, color: '#4FC3C8' },
      { category: 'E-Commerce Store & Photography', percentage: 12, color: '#FFD84D' },
      { category: 'Emergency Cash Cushion', percentage: 8, color: '#9CA3AF' }
    ],
    education: [
      { category: 'Content Production & Instructor Fees', percentage: 35, color: '#FF7B6B' },
      { category: 'Student Lead Gen & Meta Ads', percentage: 35, color: '#4FC3C8' },
      { category: 'LMS Platform & Video Streaming', percentage: 15, color: '#FFD84D' },
      { category: 'Course Workbook Printing', percentage: 8, color: '#34D399' },
      { category: 'Emergency Contingency', percentage: 7, color: '#9CA3AF' }
    ],
    generic: [
      { category: 'Initial Inventory & Material Production', percentage: 35, color: '#FF7B6B' },
      { category: 'Marketing & Digital Ads', percentage: 25, color: '#60A5FA' },
      { category: 'Website & Digital Tooling', percentage: 15, color: '#4FC3C8' },
      { category: 'Branding & Packaging', percentage: 12, color: '#FFD84D' },
      { category: 'Legal & Entity Registrations', percentage: 7, color: '#34D399' },
      { category: 'Emergency Cash Cushion', percentage: 6, color: '#9CA3AF' }
    ]
  };

  const budgetItems = (budgetAllocationMap[category] || budgetAllocationMap.generic).map(item => ({
    ...item,
    amount: formatIndianCurrency(Math.round((budgetValue * item.percentage) / 100)),
    description: `Allocated ${item.percentage}% of starting capital to ensure ${item.category.toLowerCase()} execution.`
  }));

  // C. Competitors
  const categoryCompetitors = {
    food: [
      { name: 'Third Wave Coffee', rating: 4.5, strengths: ['Premium brand recall', 'Fast drive-thru'], weaknesses: ['High price point', 'Overcrowded seating'], complaints: 'Customers complain about expensive pricing and long weekend wait times.', expectations: 'Affordable specialty brews served in under 4 minutes.' },
      { name: 'Blue Tokai Roasters', rating: 4.4, strengths: ['Fresh roast quality', 'Direct farm sourcing'], weaknesses: ['Limited food menu', 'Slow delivery apps'], complaints: 'Food options feel secondary and packaging spills during delivery.', expectations: 'Delightful food pairings with spill-proof packaging.' }
    ],
    tech: [
      { name: 'Notion / SaaS Tooling', rating: 4.7, strengths: ['Massive ecosystem', 'High customization'], weaknesses: ['Steep learning curve', 'Slow mobile app load'], complaints: 'Users get overwhelmed by complex setup requirements.', expectations: 'Zero-config AI workflows that run automatically.' },
      { name: 'Jasper AI', rating: 4.3, strengths: ['Strong marketing copy templates'], weaknesses: ['High monthly subscription cost', 'Generic AI outputs'], complaints: 'Pricing scales up aggressively before users hit ROI.', expectations: 'Transparent pricing with actionable tailored strategies.' }
    ],
    fashion: [
      { name: 'Snitch Apparel', rating: 4.3, strengths: ['High drop frequency', 'Strong Instagram reels'], weaknesses: ['7-day shipping delays', 'Inconsistent sizing'], complaints: 'Customers complain about slow refund processing and size variations.', expectations: 'Fast 48-hour delivery with effortless exchanges.' },
      { name: 'Beyoung Clothing', rating: 4.1, strengths: ['Low price point', 'Frequent promo offers'], weaknesses: ['Thin fabric texture', 'Generic unboxing'], complaints: 'Fabric loses shape after washing and unboxing feels plain.', expectations: 'Durable heavyweight cotton with memorable packaging.' }
    ],
    fitness: [
      { name: 'Cult.fit Studios', rating: 4.5, strengths: ['Group workout energy', 'Seamless app booking'], weaknesses: ['Rigid class schedules', 'High monthly pass fee'], complaints: 'Classes book out 48 hours in advance leaving no flexibility.', expectations: 'Flexible walk-in slots with personalized trainer feedback.' },
      { name: 'Gold\'s Gym Franchise', rating: 4.2, strengths: ['Heavy equipment variety'], weaknesses: ['Crowded peak hours', 'Aggressive long-term contracts'], complaints: 'Members dislike hard-sell annual contract commitments.', expectations: 'Month-to-month flexibility with zero pushy sales.' }
    ],
    beauty: [
      { name: 'Minimalist Skincare', rating: 4.6, strengths: ['Transparent ingredients', 'Scientific branding'], weaknesses: ['Boring packaging aesthetic', 'Unscented formulas'], complaints: 'Customers want a sensory aesthetic experience with results.', expectations: 'Clean clinical formulas with sensory luxury packaging.' },
      { name: 'Forest Essentials', rating: 4.5, strengths: ['Luxury Ayurvedic positioning'], weaknesses: ['Premium premium pricing', 'Heavy oil residue'], complaints: 'Very high price barrier for younger demographic.', expectations: 'Lightweight modern formulation at a accessible price.' }
    ],
    education: [
      { name: 'Unacademy / Cohorts', rating: 4.2, strengths: ['Large educator network'], weaknesses: ['Passive video viewing', 'Low course completion rates'], complaints: 'Students drop off after Week 2 due to lack of 1-on-1 accountability.', expectations: 'Interactive live cohorts with weekly mentor check-ins.' },
      { name: 'UpGrad Courses', rating: 4.1, strengths: ['University degree branding'], weaknesses: ['High tuition cost', 'Generic recorded modules'], complaints: 'Recorded lectures lack practical real-world execution tools.', expectations: 'Hands-on projects with immediate portfolio outcomes.' }
    ],
    generic: [
      { name: 'Market Competitor A', rating: 4.3, strengths: ['Established brand awareness'], weaknesses: ['Slow delivery times', 'Poor customer support'], complaints: 'Customers report slow turnaround and impersonal responses.', expectations: 'Fast local dispatch with dedicated support.' },
      { name: 'Market Competitor B', rating: 4.1, strengths: ['Low pricing model'], weaknesses: ['Quality inconsistency'], complaints: 'Inconsistent product quality across batches.', expectations: 'Reliable quality control with guaranteed satisfaction.' }
    ]
  };

  const competitors = categoryCompetitors[category] || categoryCompetitors.generic;

  // D. Dynamic Risks
  const riskProfiles = {
    food: [
      { category: 'Real Estate & Rent Overheads', level: 'High' as const, probability: 'Medium', prevention: `Negotiate a 3-month rent-free fitout period with landlords in ${location}.` },
      { category: 'Perishable Inventory Spoilage', level: 'Medium' as const, probability: 'High', prevention: 'Implement FIFO inventory tracking and daily prep limits.' },
      { category: 'Customer Footfall Volatility', level: 'Medium' as const, probability: 'Medium', prevention: 'Build a loyal local WhatsApp subscription & delivery program.' }
    ],
    tech: [
      { category: 'Customer Acquisition Cost (CAC) Spike', level: 'High' as const, probability: 'High', prevention: 'Focus 60% of early distribution on organic SEO and viral founder building.' },
      { category: 'User Churn & Retention Drop', level: 'Medium' as const, probability: 'Medium', prevention: 'Set up automated onboarding tooltips and day-3 engagement check-ins.' },
      { category: 'API Infrastructure Cost Spikes', level: 'Medium' as const, probability: 'Low', prevention: 'Implement rate limiting and prompt caching on LLM endpoints.' }
    ],
    fashion: [
      { category: 'Cash Flow Inventory Lockup', level: 'High' as const, probability: 'High', prevention: 'Produce small 40-unit test batches before placing bulk orders.' },
      { category: 'Return & Exchange Logistics Cost', level: 'Medium' as const, probability: 'High', prevention: 'Include detailed size charts and 360-degree video fitting previews.' },
      { category: 'Ad Creative Fatigue', level: 'Medium' as const, probability: 'Medium', prevention: 'Refresh Meta ad creatives weekly with user-generated reels.' }
    ],
    generic: [
      { category: 'Capital Exhaustion Before Scale', level: 'High' as const, probability: 'Medium', prevention: `Maintain ₹${Math.round(budgetValue * 0.18).toLocaleString('en-IN')} emergency liquidity buffer.` },
      { category: 'Supplier Lead Time Delays', level: 'Medium' as const, probability: 'High', prevention: 'Maintain 2 secondary vetted backup suppliers.' },
      { category: 'Customer Retention Drop', level: 'Medium' as const, probability: 'Medium', prevention: 'Implement a post-purchase feedback loop within 48 hours.' }
    ]
  };

  const risks = (riskProfiles as Record<string, Array<{ category: string; level: 'High' | 'Medium' | 'Low'; probability: string; prevention: string; }>>)[category] || riskProfiles.generic;

  // E. Dynamic Recommendations & Executive Advice
  const recommendations = [
    {
      id: 'rec-1',
      title: category === 'tech' ? 'Launch MVP & Private Beta First' : category === 'food' ? 'Focus on Signature Hero Items' : 'Launch D2C First Before Retail Expansion',
      description: `Testing ${name} in ${location} with lean capital minimizes fixed risk while validating customer demand.`,
      impact: 'Critical' as const,
      priority: 'P1' as const,
      reasoning: `Deploying ${budgetFormatted} into direct customer traction builds early revenue momentum before scaling overhead.`
    },
    {
      id: 'rec-2',
      title: 'Leverage Hyper-Local Social Proof & Micro-Creators',
      description: `Partner with 15-20 regional content creators in ${location} prior to launch date to build authentic community trust.`,
      impact: 'High' as const,
      priority: 'P1' as const,
      reasoning: 'Micro-creators under 30k followers generate 4.2x higher conversion rates than macro celebrities at a fraction of the cost.'
    },
    {
      id: 'rec-3',
      title: 'Implement 24-Hour Express Fulfillment',
      description: `Establish express dispatch protocols for customers in ${location} to outpace competitors with slow shipping.`,
      impact: 'High' as const,
      priority: 'P2' as const,
      reasoning: 'Express local delivery boosts checkout conversion rates by up to 28% among impulse buyers.'
    }
  ];

  const ifIWereYou = scores.healthScore < 60
    ? `If I were starting ${name} with ${budgetFormatted} in ${location}, I would strongly advise against opening a physical storefront or leasing expensive space immediately. A starting capital of ${budgetFormatted} leaves zero buffer for equipment, deposits, or operating losses. Pivot to a digital-first pre-order model, pop-up partnership, or online service MVP first to generate cash flow before taking on heavy lease liabilities.`
    : `If I were starting ${name} with ${budgetFormatted} in ${location}, my #1 priority would be fast validation. Rather than over-engineering every detail, I would launch the core offering within 4 weeks. Allocate at least 30% of your starting capital to customer acquisition and creator seeding. In ${location}, customers respond strongly to authentic storytelling, premium presentation, and fast execution.`;

  return {
    businessName: name,
    businessType: businessTypeInput,
    category,
    location,
    budgetFormatted,
    budgetValue,
    readinessScore,
    isOnline: category === 'tech' || category === 'fashion',
    
    summary: {
      goal: options?.answers?.goal as string || `Establish ${name} as a market leader in ${location}`,
      targetAudience: `Young Professionals & Urban Consumers in ${location}`,
      businessModel: category === 'tech' ? 'B2B SaaS / Monthly Subscription' : category === 'food' ? 'Storefront + Cloud Kitchen Delivery' : 'Direct-to-Consumer (D2C)',
      launchTimeline: (() => {
        const answers = options?.answers || {};
        const raw = String(
          answers['timeline'] || answers['launchTimeline'] || answers['launch_timeline'] ||
          answers['timeframe'] || answers['goal_timeline'] || answers['launchDate'] || ''
        ).trim();
        return raw || '5 Weeks';
      })(),
      priority: 'Rapid Market Entry',
      usp: `High-quality ${businessTypeInput} tailored specifically for ${location} with premium execution.`,
      reasoning: `Analyzing market demand in ${location} indicates a strong gap for a modern, customer-first ${businessTypeInput}.`
    },

    marketResearch: (() => {
      const text = (businessTypeInput + ' ' + name + ' ' + category).toLowerCase();

      if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
        return {
          demandScore: Math.max(82, demandScore),
          growthTrend: '+18% YoY Sustainable Apparel Growth',
          marketSaturation: 'Moderate',
          targetCustomerSize: `180,000+ Active D2C Apparel Buyers in ${location}`,
          industryOutlook: `Surging demand for GOTS-certified organic cotton, heavy 240 GSM tees, and sustainable D2C fashion in ${location}.`,
          opportunityScore: `8.8 / 10 Strong Market Entry Window`,
          reasoning: `High search intent for eco-friendly D2C apparel in ${location}. Direct-to-consumer online distribution provides 64%+ gross margin leverage with low initial overhead.`,
        };
      }

      if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
        return {
          demandScore: Math.max(85, demandScore),
          growthTrend: '+22% YoY Specialty Coffee & QSR Growth',
          marketSaturation: 'Moderate',
          targetCustomerSize: `220,000+ Daily Coffee & Dining Audience in ${location}`,
          industryOutlook: `Exploding catchment demand for single-origin estate roasts, cold brews, and fresh bakery items across commercial districts in ${location}.`,
          opportunityScore: `9.1 / 10 Prime Catchment Window`,
          reasoning: `Strong footfall density and 15-minute Swiggy/Zomato delivery radius in ${location} create a high-frequency repeat purchase model with 70%+ gross margins.`,
        };
      }

      if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
        return {
          demandScore: Math.max(88, demandScore),
          growthTrend: '+28% YoY B2B Software Acceleration',
          marketSaturation: 'Low',
          targetCustomerSize: `45,000+ Mid-Market Enterprise Accounts in ${location}`,
          industryOutlook: `High corporate acceleration toward AI-native workflow automation and API-first developer integration tools.`,
          opportunityScore: `9.4 / 10 High Margin Scale Opportunity`,
          reasoning: `High demand among SMBs & mid-market teams in ${location} for software that cuts manual data entry. AWS cloud credits & PLG model ensure high capital efficiency.`,
        };
      }

      return {
        demandScore,
        growthTrend: scores.healthScore < 60 ? '+8% Slow Segment Growth' : '+24% YoY Segment Growth',
        marketSaturation: scores.healthScore < 60 ? 'High' : 'Moderate',
        targetCustomerSize: `1.2M Target Audience in ${location}`,
        industryOutlook: scores.healthScore < 60 ? `Challenging in ${location} due to capital constraints` : `Favorable expansion trajectory in ${location}`,
        opportunityScore: `${(scores.opportunityScore / 10).toFixed(1)} / 10 ${scores.opportunityScore < 60 ? 'Low Feasibility & Capital Warning' : 'Strong Market Entry Window'}`,
        reasoning: `Analyzing market demand in ${location} indicates a strong entry window for a modern, customer-first ${businessTypeInput} targeting ${budgetFormatted} starting capital.`
      };
    })(),

    locationIntel: {
      isOffline: category === 'food' || category === 'fitness' || category === 'beauty',
      offlineAreas: [
        { name: `Central Commercial Hub (${location})`, avgRent: '₹45,000 / mo', footfall: 'High (8,500 daily)', nearbyCustomers: 'Young Professionals & Students', competition: 'Moderate', accessibility: 'Excellent (Near Metro/Transit)', reason: 'High organic foot traffic with ideal demographic density.' },
        { name: `Upscale Suburban Center (${location})`, avgRent: '₹32,000 / mo', footfall: 'Medium-High (5,200 daily)', nearbyCustomers: 'Families & High-Income Residents', competition: 'Low', accessibility: 'Good (Dedicated Parking)', reason: 'Lower rental overhead with high average order value potential.' }
      ],
      onlineZones: {
        recommendedWarehouse: `Primary Hub: ${location} Logistics Park`,
        fulfillmentCenters: [`Delhivery ${location} Hub`, 'Bluedart Express Center'],
        shippingZones: ['Local (24h)', 'Regional (48h)', 'Pan-India (3-4 Days)'],
        targetCities: [location, 'Mumbai', 'Bengaluru', 'Delhi NCR']
      },
      reasoning: `Selecting strategic locations in ${location} reduces fulfillment latency and optimizes monthly rental burn rate.`
    },

    suppliers: categorySuppliers[category] || categorySuppliers.generic,
    budgetItems,
    budgetReasoning: `Allocating 35-40% of ${budgetFormatted} to core inventory/product ensures high quality execution without over-leveraging capital before validation.`,

    competition: {
      competitors,
      biggestOpportunity: `Most competitors in ${location} suffer from slow delivery turnaround (5-7 days) and mediocre post-purchase support. Offering 24-hour local dispatch and premium unboxing will instantly differentiate ${name}.`,
      reasoning: `Analyzing customer complaint logs of competitors in ${location} reveals that satisfaction drops heavily during fulfillment delays.`
    },

    risks,

    roadmap: (() => {
      // Parse timeline from any answer key the interview may have stored it under
      const answers = options?.answers || {};
      const timelineRaw = String(
        answers['launch_date'] || answers['mvp_timeline'] || answers['timeline'] ||
        answers['launchTimeline'] || answers['launch_timeline'] || answers['timeframe'] ||
        answers['goal_timeline'] || answers['launchDate'] || ''
      ).toLowerCase().trim();

      // Convert common answer strings / slugs to number of weeks
      let totalWeeks = 4; // default to 4 weeks if unspecified
      if (timelineRaw === '1-month' || /within 1 month|1 month|4 week/i.test(timelineRaw)) totalWeeks = 4;
      else if (timelineRaw === '1-3-months' || /1–3 months|1-3 months|2 month|8 week/i.test(timelineRaw)) totalWeeks = 8;
      else if (timelineRaw === '3-6-months' || /3–6 months|3-6 months|3 month|12 week/i.test(timelineRaw)) totalWeeks = 12;
      else if (timelineRaw === '6-plus-months' || /6\+ months|6 month|16 week/i.test(timelineRaw)) totalWeeks = 16;
      else if (/1\s*week/i.test(timelineRaw)) totalWeeks = 1;
      else if (/2\s*week/i.test(timelineRaw)) totalWeeks = 2;
      else if (/3\s*week/i.test(timelineRaw)) totalWeeks = 3;
      else if (/5\s*week/i.test(timelineRaw)) totalWeeks = 5;
      else if (/6\s*week/i.test(timelineRaw)) totalWeeks = 6;
      else if (/7\s*week/i.test(timelineRaw)) totalWeeks = 7;

      // Full milestone template pool — pick first N based on totalWeeks
      const allMilestones = [
        { title: 'Brand & Entity Setup', milestone: 'Legal & Compliance Done', tasks: [`Finalise ${name} brand identity & logo`, 'Register GST & business entity', 'Secure social media handles & domain'] },
        { title: 'Product & Tech Validation', milestone: 'MVP or Prototype Ready', tasks: ['Approve final product samples / MVP build', 'Set up website, store & payment gateway', 'Order custom branded packaging'] },
        { title: 'Content & Creator Seeding', milestone: 'Media Assets Ready', tasks: ['Produce high-converting video reels & photos', `Partner with 10–15 local creators in ${location}`, 'Draft and schedule launch social content'] },
        { title: 'Inventory & Infrastructure', milestone: 'Stock & Systems Operational', tasks: ['Receive initial inventory or production batch', 'Quality check, tag & warehouse stock', 'Configure logistics & shipping integrations'] },
        { title: 'Pre-Launch Campaign', milestone: 'Waitlist of 200+ Leads', tasks: ['Launch waitlist landing page & countdown', 'Run targeted pre-launch Meta & Google ads', 'Collect early customer reviews & testimonials'] },
        { title: 'Official Commercial Launch', milestone: `First ${category === 'tech' ? '50 Signups' : '50 Orders'} Delivered`, tasks: [`Go live with ${name} on all channels`, 'Turn on performance ads at full budget', 'Process & fulfil first customer orders'] },
        { title: 'Growth & Optimisation', milestone: 'CAC & ROAS Benchmarks Hit', tasks: ['Analyse Week 1 ad performance & iterate', 'Double down on top-converting creatives', 'Collect post-purchase NPS feedback'] },
        { title: 'Retention & Repeat Revenue', milestone: '30% Repeat Purchase Rate', tasks: ['Launch email & WhatsApp retention sequences', 'Introduce loyalty program or referral system', 'Release second product or feature drop'] },
        { title: 'Operations Scale-Up', milestone: 'Process Efficiency +40%', tasks: ['Hire first support or ops team member', 'Automate order tracking & customer comms', 'Negotiate bulk pricing with top suppliers'] },
        { title: 'Community & Influencer Expansion', milestone: '10K Engaged Followers', tasks: ['Onboard 5 long-term brand ambassador creators', 'Launch UGC campaign with customer reposting', 'Host a local pop-up or virtual launch event'] },
        { title: 'Financial Review & Reinvestment', milestone: 'Month 2 P&L Positive', tasks: ['Review burn rate vs. revenue metrics', 'Reinvest top 30% margins into paid acquisition', 'File first GST return & reconcile accounts'] },
        { title: 'Product Line or Feature Expansion', milestone: 'Second Revenue Stream Live', tasks: [`Launch ${category === 'tech' ? 'premium plan or new feature' : 'second product variant or SKU'}`, 'Cross-sell to existing customer base', 'Explore B2B or wholesale channel partnerships'] },
        { title: 'Market Expansion Planning', milestone: 'Tier 2 City Demand Captured', tasks: [`Identify top 3 new target cities after ${location}`, 'Localise messaging for new demographics', 'Negotiate regional distribution or fulfilment partners'] },
        { title: 'Brand Authority & PR', milestone: '3 Press or Media Mentions', tasks: ['Pitch story to regional startup press outlets', 'Apply to relevant startup awards & directories', 'Publish founder story & origin blog content'] },
        { title: 'Investor Readiness', milestone: 'Pitch Deck v1 Complete', tasks: ['Compile traction metrics into deck', 'Define use-of-funds breakdown for raise', 'Schedule intro calls with 5 angel investors'] },
        { title: 'Series-A Groundwork', milestone: 'ARR Target Defined', tasks: ['Set MoM revenue growth milestone (15%+)', 'Build financial model for 12-month forecast', 'Engage VC intro network via warm referrals'] },
      ];

      return allMilestones.slice(0, totalWeeks).map((m, i) => ({
        week: `Week ${i + 1}`,
        title: m.title,
        milestone: m.milestone,
        tasks: m.tasks,
      }));
    })(),

    recommendations,
    ifIWereYou,

    alternatives: [
      {
        name: `Strategy A: Pure Online D2C / Digital (${name})`,
        pros: ['Lowest fixed overhead', 'Scalable regional reach', 'Fast iteration'],
        cons: ['Requires ad spend budget', 'Return logistics management'],
        budgetDiff: '0% (Standard Budget)',
        riskDiff: 'Lowest fixed cost risk',
        expectedOutcome: 'Break-even in Month 3 with scalable margin.'
      },
      {
        name: `Strategy B: Hybrid Physical Retail & Pop-Up (${name})`,
        pros: ['Instant touch-and-feel trust', 'High local brand awareness'],
        cons: ['Higher venue lease commitment', 'Single location footprint'],
        budgetDiff: '+30% Budget for security deposit',
        riskDiff: 'Medium fixed cost risk',
        expectedOutcome: 'Strong local presence with steady retail volume.'
      }
    ]
  };
}
