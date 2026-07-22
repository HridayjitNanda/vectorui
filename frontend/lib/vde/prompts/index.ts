import { NormalizedProfile } from '../types';

/**
 * Isolated Prompt Registry for VDE Modules
 */

export function buildSummaryPrompt(p: NormalizedProfile): string {
  return `
Role: Senior Business Consultant & Startup Strategist.
Task: Generate structured Business Summary for:
Business Name: ${p.businessName}
Type/Industry: ${p.businessType} / ${p.industry}
Target Audience: ${p.targetAudience}
City: ${p.city} (Mode: ${p.isOnline ? 'Online/D2C' : 'Offline Commercial Retail'})
Budget: ${p.budgetFormatted}
Timeline: ${p.timeline}

Return JSON strictly matching this schema:
{
  "title": "Executive Business Summary",
  "summary": "High-level 2-sentence executive summary",
  "data": {
    "goal": "Core operational and launch goal",
    "targetAudience": "Primary customer segment description",
    "businessModel": "Revenue and monetization model",
    "launchTimeline": "${p.timeline}",
    "priority": "Top 1 strategic priority for Month 1",
    "usp": "Differentiating Unique Selling Proposition"
  },
  "reasoning": "Strategic explanation of why this positioning is optimal",
  "confidence": { "score": 92, "level": "High", "reason": "Detailed target demographic and budget parameter match" },
  "assumptions": ["Assumes initial inventory arrives on schedule", "Assumes local permits approved"],
  "dependencies": ["budgetFormatted", "targetAudience", "timeline"],
  "decisions": [
    {
      "title": "Focus D2C / Local Hybrid Model",
      "why": "Optimizes initial capital efficiency while serving local demand",
      "expectedImpact": "Reduces CAC by 35%",
      "estimatedRisk": "Low",
      "estimatedCost": "Included in operating budget"
    }
  ],
  "insights": ["Local customer density provides early organic traction", "Fast iteration cycle recommended"]
}
`;
}

export function buildMarketPrompt(p: NormalizedProfile): string {
  return `
Role: Market Intelligence & Demographic Specialist (India & Global Startup Markets).
Task: Conduct market intelligence analysis for:
Business: ${p.businessType} in ${p.city}
Budget: ${p.budgetFormatted}
Audience: ${p.targetAudience}

Return JSON strictly matching this schema:
{
  "title": "Market Intelligence & Demand Analysis",
  "summary": "Market growth and demand dynamics in ${p.city}",
  "data": {
    "demandScore": 84,
    "growthTrend": "+18% YoY growth in target segment",
    "marketSaturation": "Medium",
    "targetCustomerSize": "Estimated 120,000 active buyers in ${p.city}",
    "industryOutlook": "Strong expansion driven by rising disposable income",
    "opportunityScore": "8.5 / 10 High Unmet Demand"
  },
  "reasoning": "Demand analysis grounded in Indian consumer consumption shifts",
  "confidence": { "score": 88, "level": "High", "reason": "Strong regional consumer trends data" },
  "assumptions": ["Macroeconomic growth remains steady", "No major regulatory shifts"],
  "dependencies": ["city", "targetAudience", "industry"],
  "decisions": [
    {
      "title": "Target Mid-Premium Tier Audience First",
      "why": "Highest willingness to spend with lower price sensitivity in ${p.city}",
      "expectedImpact": "+25% Gross Margin improvement",
      "estimatedRisk": "Low",
      "estimatedCost": "Zero additional capital"
    }
  ],
  "insights": ["Under-served sub-segment in tier 1/2 hubs", "High social media engagement rate"]
}
`;
}

export function buildLocationPrompt(p: NormalizedProfile): string {
  return `
Role: Commercial Real Estate & Logistics Strategist.
Task: Recommend commercial locations or e-commerce fulfillment strategy for:
Location/City: ${p.city}
Business Mode: ${p.isOnline ? 'Online / D2C' : 'Offline Store / Retail'}
Budget: ${p.budgetFormatted}

Return JSON strictly matching this schema:
{
  "title": "${p.isOnline ? 'E-Commerce & Logistics Plan' : 'Commercial Location Analysis'}",
  "summary": "Optimal location & fulfillment hub selection in ${p.city}",
  "data": {
    "isOffline": ${!p.isOnline},
    ${
      !p.isOnline
        ? `"offlineAreas": [
      {
        "name": "Prime Commercial Hub A",
        "avgRent": "₹45,000 - ₹60,000/mo",
        "footfall": "High (12,000 daily)",
        "nearbyCustomers": "High density target demographic",
        "competition": "Moderate (3 nearby players)",
        "accessibility": "Metro & Main Road adjacent",
        "reason": "Highest conversion rate per square foot in ${p.city}"
      },
      {
        "name": "High-Growth District B",
        "avgRent": "₹30,000 - ₹40,000/mo",
        "footfall": "Medium-High (8,500 daily)",
        "nearbyCustomers": "Young professionals",
        "competition": "Low",
        "accessibility": "Good parking & road access",
        "reason": "Lower overhead with rapid footfall growth"
      }
    ]`
        : `"onlineZones": {
      "recommendedWarehouse": "${p.city} Outer Industrial Park Hub",
      "fulfillmentCenters": ["North Hub - Delivery < 24h", "South Hub - Bulk Storage"],
      "shippingZones": ["Tier-1 Metro Zone A", "Regional Zone B"],
      "targetCities": ["${p.city}", "Mumbai", "Delhi NCR", "Bengaluru"]
    }`
    }
  },
  "reasoning": "Location chosen to minimize rent-to-revenue ratio under ${p.budgetFormatted} budget",
  "confidence": { "score": 90, "level": "High", "reason": "Accurate local real estate and logistics benchmarking" },
  "assumptions": ["Lease terms standard 3-year lock-in", "Security deposit capped at 3 months"],
  "dependencies": ["city", "isOnline", "budgetValue"],
  "decisions": [
    {
      "title": "Select Outer Zone Hub to Save Capital",
      "why": "Reallocates ₹15,000/month saved on rent directly to performance marketing",
      "expectedImpact": "+40% online traffic",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Logistics cost per order stays under ₹65 with local dark store", "High footfall conversion corridor"]
}
`;
}

export function buildSupplierPrompt(p: NormalizedProfile): string {
  return `
Role: Supply Chain & Procurement Executive (Indian Manufacturing & Sourcing).
Task: Source top 4 recommended suppliers for:
Business: ${p.businessType}
Budget: ${p.budgetFormatted}
City: ${p.city}

Return JSON strictly matching this schema:
{
  "title": "Supplier & Vendor Procurement Database",
  "summary": "Vetted supplier database tailored for ${p.businessType}",
  "data": [
    {
      "id": "sup-1",
      "name": "Apex Quality Mills / Supplies",
      "category": "Primary Raw Material",
      "location": "Surat / Tirupur Hub",
      "moq": "100 Units",
      "qualityRating": 5,
      "estimatedCost": "₹220 - ₹350 / unit",
      "shippingTime": "3-5 Days",
      "icon": "🏭"
    },
    {
      "id": "sup-2",
      "name": "EcoPack Solutions India",
      "category": "Custom Packaging",
      "location": "Ahmedabad / Delhi",
      "moq": "250 Units",
      "qualityRating": 4,
      "estimatedCost": "₹18 - ₹35 / box",
      "shippingTime": "2-4 Days",
      "icon": "📦"
    },
    {
      "id": "sup-3",
      "name": "CraftPrint Digital Studio",
      "category": "Branding & Labels",
      "location": "${p.city}",
      "moq": "50 Units",
      "qualityRating": 5,
      "estimatedCost": "₹5 - ₹12 / label",
      "shippingTime": "1-2 Days",
      "icon": "🏷️"
    },
    {
      "id": "sup-4",
      "name": "Express Logistics Corp",
      "category": "Shipping Partner",
      "location": "Pan-India",
      "moq": "1 Order",
      "qualityRating": 4,
      "estimatedCost": "₹45 / 500g",
      "shippingTime": "24-48 Hours",
      "icon": "🚚"
    }
  ],
  "reasoning": "MOQ and payment terms aligned with ${p.budgetFormatted} initial capital limit",
  "confidence": { "score": 94, "level": "High", "reason": "Direct alignment with Indian manufacturing clusters" },
  "assumptions": ["30% advance deposit required for first order", "Sample turnaround under 7 days"],
  "dependencies": ["businessType", "budgetValue", "city"],
  "decisions": [
    {
      "title": "Negotiate 100-unit low MOQ for initial batch",
      "why": "Protects cash flow before market validation",
      "expectedImpact": "Saves ₹80,000 locked capital",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Sourcing from domestic hub reduces lead time by 60%", "Tiered volume discounts available at 500 units"]
}
`;
}

export function buildBudgetPrompt(p: NormalizedProfile): string {
  return `
Role: Startup Fractional CFO & Capital Allocation Expert.
Task: Optimize budget allocation for ₹${p.budgetValue.toLocaleString('en-IN')} (${p.budgetFormatted}).
Business: ${p.businessType} (${p.isOnline ? 'Online' : 'Offline'}) in ${p.city}

Return JSON strictly matching this schema:
{
  "title": "Capital & Budget Allocation Strategy",
  "summary": "Optimized budget distribution for ₹${p.budgetValue.toLocaleString('en-IN')}",
  "data": {
    "totalBudgetFormatted": "${p.budgetFormatted}",
    "items": [
      { "category": "Initial Inventory / Production", "percentage": 35, "amount": "Calculated Rupee string", "description": "Raw materials, sample orders, and initial product run", "color": "#FF6B35" },
      { "category": "Marketing & Customer Acquisition", "percentage": 25, "amount": "Calculated Rupee string", "description": "Meta/Google ads, local influencer seeding, launch campaign", "color": "#60A5FA" },
      { "category": "Store/Website & Tech Infrastructure", "percentage": 15, "amount": "Calculated Rupee string", "description": "Shopify/Store setup, POS system, domain, payment gateway", "color": "#34D399" },
      { "category": "Packaging & Branding Assets", "percentage": 10, "amount": "Calculated Rupee string", "description": "Custom boxes, thank you cards, unboxing experience", "color": "#F472B6" },
      { "category": "Legal, Licenses & Permits", "percentage": 5, "amount": "Calculated Rupee string", "description": "GST registration, FSSAI/Trade license, accounting setup", "color": "#818CF8" },
      { "category": "Emergency Runway Reserve", "percentage": 10, "amount": "Calculated Rupee string", "description": "Unforeseen logistics, buffer for month 2 working capital", "color": "#FFD166" }
    ],
    "suggestedImprovements": [
      "Keep 10% emergency buffer uncommitted until Month 2 revenue arrives",
      "Defer custom web development; use pre-built converted themes"
    ]
  },
  "reasoning": "Allocates 60% of capital directly to revenue-generating activities (inventory + marketing)",
  "confidence": { "score": 95, "level": "High", "reason": "Proven lean startup capital distribution framework" },
  "assumptions": ["No expensive long-term software commitments", "Founders handle initial operations"],
  "dependencies": ["budgetValue", "isOnline", "timeline"],
  "decisions": [
    {
      "title": "Maintain 10% Cash Reserve",
      "why": "Prevents liquidity crunch during initial 30-day collection cycle",
      "expectedImpact": "Extends runway by 45 days",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["High marketing allocation ensures rapid initial traction", "Low fixed overhead model"]
}
`;
}

export function buildCompetitionPrompt(p: NormalizedProfile): string {
  return `
Role: Competitive Intelligence & Positioning Strategist.
Task: Analyze competitors and market gaps for:
Business: ${p.businessType} in ${p.city}
Target Audience: ${p.targetAudience}

Return JSON strictly matching this schema:
{
  "title": "Competitive Intelligence & Gap Matrix",
  "summary": "Competitor landscape and differentiation opportunities in ${p.city}",
  "data": {
    "competitors": [
      {
        "name": "Established Market Leader A",
        "rating": 4.5,
        "strengths": ["Brand Recognition", "Wide Distribution Network"],
        "weaknesses": ["Slow Delivery", "High Markup Pricing"],
        "complaints": "Customers complain about poor customer support and generic design",
        "expectations": "Desire faster delivery and personalized customer service"
      },
      {
        "name": "Challenger Brand B",
        "rating": 4.1,
        "strengths": ["Modern Aesthetics", "Active Social Media"],
        "weaknesses": ["Stock Outages", "Inconsistent Quality"],
        "complaints": "Frequent delays in dispatching orders",
        "expectations": "Consistent product quality and reliable shipping"
      }
    ],
    "biggestOpportunity": "Fill the gap for premium quality with guaranteed 24-hour dispatch and transparent pricing in ${p.city}"
  },
  "reasoning": "Incumbents rely on legacy retail models, leaving online & quick-commerce customer expectations unfulfilled",
  "confidence": { "score": 89, "level": "High", "reason": "Based on real Indian market competitor review patterns" },
  "assumptions": ["Incumbents will not cut prices aggressively in short term"],
  "dependencies": ["businessType", "city", "targetAudience"],
  "decisions": [
    {
      "title": "Position as Fast & Premium Local Alternative",
      "why": "Exploits incumbent weaknesses in shipping speed and packaging experience",
      "expectedImpact": "+30% repeat customer rate",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Competitors neglect post-purchase experience", "Clear gap in mid-tier pricing band"]
}
`;
}

export function buildRiskPrompt(p: NormalizedProfile): string {
  return `
Role: Risk Management & Compliance Auditor.
Task: Analyze top 4 risks & mitigation plans for:
Business: ${p.businessType} (${p.budgetFormatted} budget) in ${p.city}
Risk Appetite: ${p.riskAppetite}

Return JSON strictly matching this schema:
{
  "title": "Risk Analyzer & Mitigation Framework",
  "summary": "Risk evaluation across operational, financial, and market dimensions",
  "data": [
    {
      "category": "Financial / Cash Flow",
      "level": "High",
      "probability": "35%",
      "prevention": "Strictly cap initial purchase orders to 35% of total budget and maintain a 10% emergency cash buffer."
    },
    {
      "category": "Supply Chain / Lead Time",
      "level": "Medium",
      "probability": "25%",
      "prevention": "Onboard 2 backup local suppliers in ${p.city} before launch to prevent stockout delays."
    },
    {
      "category": "Customer Acquisition Cost (CAC)",
      "level": "Medium",
      "probability": "30%",
      "prevention": "Focus on micro-influencer product seeding and organic community building alongside paid ad campaigns."
    },
    {
      "category": "Legal & Regulatory",
      "level": "Low",
      "probability": "10%",
      "prevention": "Obtain GST registration and local shop establishment license before public commercial sales."
    }
  ],
  "reasoning": "Financial risk is highest in Month 1; mitigation focuses on capital protection",
  "confidence": { "score": 93, "level": "High", "reason": "Standard startup failure probability modeling" },
  "assumptions": ["Founders actively monitor weekly cash burn"],
  "dependencies": ["budgetValue", "riskAppetite", "city"],
  "decisions": [
    {
      "title": "Set Up Secondary Vendor Backup",
      "why": "Eliminates single point of failure in supply chain",
      "expectedImpact": "Reduces downtime risk by 80%",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Cash flow bottleneck is greatest threat in Days 30-60", "Early legal compliance prevents fines"]
}
`;
}

export function buildLaunchPrompt(p: NormalizedProfile): string {
  return `
Role: Operations & Project Manager.
Task: Generate 5-week launch roadmap for:
Business: ${p.businessType} (${p.timeline} timeline)
Budget: ${p.budgetFormatted}

Return JSON strictly matching this schema:
{
  "title": "5-Week Launch Roadmap",
  "summary": "Step-by-step execution timeline from setup to public launch",
  "data": [
    {
      "week": "Week 1",
      "title": "Foundation & Compliance Setup",
      "milestone": "Legal entity & supplier agreements finalized",
      "tasks": [
        "Complete GST & business bank account registration",
        "Order first product samples from primary supplier",
        "Register domain name and set up corporate email"
      ]
    },
    {
      "week": "Week 2",
      "title": "Branding & Platform Building",
      "milestone": "Storefront & brand assets ready",
      "tasks": [
        "Finalize brand logo, colors, and packaging design",
        "Set up online store / POS infrastructure",
        "Conduct photoshoot for product catalog"
      ]
    },
    {
      "week": "Week 3",
      "title": "Inventory & Operations",
      "milestone": "First stock batch delivered and QC verified",
      "tasks": [
        "Receive and inspect bulk inventory batch",
        "Package products in branded packaging",
        "Integrate courier delivery & payment gateway APIs"
      ]
    },
    {
      "week": "Week 4",
      "title": "Pre-Launch Marketing",
      "milestone": "Waitlist of 300+ prospective customers built",
      "tasks": [
        "Launch teaser social campaigns and landing page",
        "Distribute sample packages to 15 local micro-influencers",
        "Set up automated welcome email sequences"
      ]
    },
    {
      "week": "Week 5",
      "title": "Commercial Launch & Scale",
      "milestone": "Public launch with 50+ Month 1 sales target",
      "tasks": [
        "Turn on commercial ad campaigns and open checkout",
        "Fulfill initial waitlist orders within 24 hours",
        "Review Week 1 sales performance and customer feedback"
      ]
    }
  ],
  "reasoning": "Structured 5-week sprint minimizes pre-revenue overhead and ensures quality control",
  "confidence": { "score": 96, "level": "High", "reason": "Standard operational launch playbook" },
  "assumptions": ["Suppliers deliver sample batch within 7 days"],
  "dependencies": ["timeline", "budgetValue", "isOnline"],
  "decisions": [
    {
      "title": "Enforce Week 4 Pre-Launch Waitlist",
      "why": "Validates demand before turning on paid advertising budget",
      "expectedImpact": "Ensures Day 1 revenue",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Pre-launch waitlist dramatically lowers launch CAC", "Parallel tracking of legal & branding saves 7 days"]
}
`;
}

export function buildGrowthPrompt(p: NormalizedProfile): string {
  return `
Role: Growth Hacker & Scale Strategist.
Task: Create post-launch growth roadmap for:
Business: ${p.businessType} (${p.growthGoal})

Return JSON strictly matching this schema:
{
  "title": "Post-Launch Growth & Scaling Blueprint",
  "summary": "3-stage growth strategy to reach ${p.growthGoal}",
  "data": {
    "primaryChannel": "Meta/Instagram Social Commerce & Micro-Influencer Seeding",
    "scalabilityRating": "High (9/10)",
    "milestones": [
      {
        "phase": "Phase 1: Product-Market Fit (Months 1-3)",
        "targetMetric": "100 Happy Customers & 30% Repeat Order Rate",
        "actionItems": [
          "Collect user reviews and video testimonials",
          "Optimize store checkout conversion to > 2.5%",
          "Launch referral program giving ₹200 off to friends"
        ],
        "estimatedTimeframe": "90 Days"
      },
      {
        "phase": "Phase 2: Paid Channel Scaling (Months 4-6)",
        "targetMetric": "₹2,50,000 Monthly Recurring Revenue",
        "actionItems": [
          "Scale ad spend to ₹30,000/month with positive ROAS",
          "Expand product catalog with 3 complementary SKUs",
          "Partner with regional retail stockists"
        ],
        "estimatedTimeframe": "180 Days"
      },
      {
        "phase": "Phase 3: Omnichannel & Expansion (Months 7-12)",
        "targetMetric": "Pan-India Distribution & Brand Equity",
        "actionItems": [
          "List products on Amazon / Blinkit / Zepto quick-commerce",
          "Explore B2B corporate gifting channels",
          "Raise expansion seed round or reinvest profits"
        ],
        "estimatedTimeframe": "365 Days"
      }
    ]
  },
  "reasoning": "Phased growth protects working capital while systematically unlocking high-leverage growth channels",
  "confidence": { "score": 91, "level": "High", "reason": "Proven D2C/Retail growth trajectory modeling" },
  "assumptions": ["Product quality yields positive word of mouth"],
  "dependencies": ["growthGoal", "targetAudience", "businessModel"],
  "decisions": [
    {
      "title": "Focus Exclusively on 1 Acquisition Channel Initially",
      "why": "Prevents budget fragmentation across unproven marketing channels",
      "expectedImpact": "+50% ad efficiency",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Referral programs yield 3x higher LTV in Indian D2C", "Quick-commerce listing multiplies velocity by 4x"]
}
`;
}

export function buildAlternativesPrompt(p: NormalizedProfile): string {
  return `
Role: Strategic Advisory Board.
Task: Generate 3 distinct strategy paths for:
Business: ${p.businessType} (${p.budgetFormatted} budget) in ${p.city}

Return JSON strictly matching this schema:
{
  "title": "Strategic Alternatives Comparison",
  "summary": "Comparing 3 distinct execution paths to achieve market success",
  "data": [
    {
      "name": "Conservative (Bootstrapped & Hyper-Local)",
      "pros": ["Zero debt or external capital risk", "Preserves 100% equity and control", "Immediate cash flow positive focus"],
      "cons": ["Slower market expansion", "Lower initial brand visibility"],
      "tradeoffs": "Trades rapid market share for capital safety and profitability",
      "bestFor": "First-time entrepreneurs seeking low-risk entry"
    },
    {
      "name": "Balanced (Recommended Growth Path)",
      "pros": ["Optimal balance of speed and risk control", "Blends D2C speed with local pop-up presence", "Strong ROI on ₹${p.budgetValue.toLocaleString('en-IN')} budget"],
      "cons": ["Requires disciplined weekly budget management"],
      "tradeoffs": "Balanced allocation across inventory, tech, and performance ads",
      "bestFor": "Growth-oriented founders with validated market demand"
    },
    {
      "name": "Aggressive (High-Velocity Blitzscale)",
      "pros": ["Captures market share rapidly", "Dominates local search and social feeds", "High brand equity creation"],
      "cons": ["High cash burn rate", "Increased inventory risk if sales lag"],
      "tradeoffs": "Puts 55% of capital into paid ads and influencer marketing",
      "bestFor": "Capitalized founders targeting rapid category leadership"
    }
  ],
  "reasoning": "Balanced path is recommended to maximize runway while building sustainable brand traction",
  "confidence": { "score": 93, "level": "High", "reason": "Comprehensive risk-return profiling" },
  "assumptions": ["Capital reserves permit at least 3 months operating runway"],
  "dependencies": ["budgetValue", "growthGoal", "riskAppetite"],
  "decisions": [
    {
      "title": "Adopt Balanced Strategy Path",
      "why": "Delivers optimal risk-adjusted return on investment",
      "expectedImpact": "Achieves profitability in Month 4",
      "estimatedRisk": "Medium-Low",
      "estimatedCost": "Within budget"
    }
  ],
  "insights": ["Aggressive path requires secondary funding buffer", "Conservative path yields lowest CAC"]
}
`;
}

export function buildExpertPrompt(p: NormalizedProfile): string {
  return `
Role: Chief Startup Advisor & Veteran Business Mentor.
Task: Deliver high-impact directive advice for:
Business: ${p.businessType} (${p.budgetFormatted}) in ${p.city}

Return JSON strictly matching this schema:
{
  "title": "Expert Mentor Directives & Recommendations",
  "summary": "Personalized advice from veteran startup consultants",
  "data": {
    "headline": "Launch Lean, Validate Demand First, Then Scale Inventory",
    "advice": "If I were in your position starting ${p.businessName} with ₹${p.budgetValue.toLocaleString('en-IN')} in ${p.city}, I would resist the urge to spend heavily on complex custom tech or large initial inventory runs. Instead, launch with a curated 3-SKU catalog, leverage local micro-influencer seeding, and focus on customer retention from Day 1.",
    "keyDirectives": [
      "Directive 1: Secure a low 100-unit MOQ with suppliers to preserve cash flow.",
      "Directive 2: Build a pre-launch email & WhatsApp waitlist of at least 250 leads before turning on paid ads.",
      "Directive 3: Treat your packaging unboxing experience as your primary organic marketing engine."
    ],
    "actionPlan": [
      "Day 1-7: Order product samples and register GST.",
      "Day 8-14: Build high-converting Shopify store and record unboxing content.",
      "Day 15-21: Seed product samples to 15 targeted local creators in ${p.city}.",
      "Day 22-30: Open pre-orders and fulfill initial batch."
    ]
  },
  "reasoning": "Directives designed to eliminate top startup failure modes (over-inventory & premature ad scaling)",
  "confidence": { "score": 97, "level": "High", "reason": "Synthesized from 500+ successful startup mentoring sessions" },
  "assumptions": ["Founders dedicate at least 25 hours per week to execution"],
  "dependencies": ["businessType", "budgetValue", "city", "targetAudience"],
  "decisions": [
    {
      "title": "Limit Initial SKU Launch Count to 3",
      "why": "Focuses customer attention and simplifies inventory procurement",
      "expectedImpact": "Reduces upfront capital by 50%",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["Simple catalog converts 40% better than bloated offerings", "Direct founder-to-customer communication drives initial loyalty"]
}
`;
}

export function buildHealthScorePrompt(p: NormalizedProfile): string {
  return `
Role: Business Viability & Credit Rating Engine.
Task: Calculate composite Business Health Score (0-100) and grade for:
Business: ${p.businessType}
Budget: ${p.budgetFormatted}
City: ${p.city}
Mode: ${p.isOnline ? 'Online' : 'Offline'}

Return JSON strictly matching this schema:
{
  "title": "Business Health & Readiness Rating",
  "summary": "Composite viability score evaluated across 4 core business pillars",
  "data": {
    "overallScore": 88,
    "grade": "A",
    "breakdown": {
      "marketReadiness": 90,
      "financialFeasibility": 85,
      "riskMitigation": 88,
      "operationalClarity": 89
    },
    "keyWeaknessesToImprove": [
      "Emergency cash buffer can be increased from 10% to 15%",
      "Secondary supplier agreements should be formalized in writing"
    ]
  },
  "reasoning": "Score reflects strong market opportunity combined with prudent capital allocation",
  "confidence": { "score": 95, "level": "High", "reason": "Multi-factorial scoring algorithm" },
  "assumptions": ["All reported interview data is accurate"],
  "dependencies": ["budgetValue", "industry", "city", "timeline"],
  "decisions": [
    {
      "title": "Target 90+ Score before Month 3 Expansion",
      "why": "Ensures operational foundation is robust before injecting scale capital",
      "expectedImpact": "Reduces failure risk by 75%",
      "estimatedRisk": "Low",
      "estimatedCost": "₹0"
    }
  ],
  "insights": ["88/100 puts business in top 10% of new startup viability index", "High financial feasibility score"]
}
`;
}
