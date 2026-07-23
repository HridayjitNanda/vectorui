import { NormalizedProfile, VDEModuleResult, GrowthPlannerData } from '../types';
import { buildGrowthPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

function computeDynamicGrowthPlan(profile: NormalizedProfile): GrowthPlannerData {
  const text = ((profile.industry || profile.businessType || '') + ' ' + profile.businessName).toLowerCase();
  const city = profile.city || 'India';

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    return {
      primaryChannel: 'Instagram Lookbook & Influencer Seeding + Meta D2C Ads',
      scalabilityRating: 'High (9.1/10)',
      milestones: [
        {
          phase: 'Phase 1: Seed Collection Launch (Months 1-3)',
          targetMetric: '350 Finished Orders & 28% Repeat Rate',
          actionItems: [
            `Distribute 30 influencer seeding kits across ${city}`,
            'Optimize Shopify conversion rate > 2.8%',
            'Gather verified customer unboxing video reviews'
          ],
          estimatedTimeframe: '90 Days',
        },
        {
          phase: 'Phase 2: Collection Scaling (Months 4-6)',
          targetMetric: '₹4,50,000 Monthly Revenue',
          actionItems: [
            'Drop 2 new seasonal hero styles (hoodies & trousers)',
            'Scale high-performing Meta ad creatives',
            `Expand to boutique retail stockists in ${city}`
          ],
          estimatedTimeframe: '180 Days',
        },
        {
          phase: 'Phase 3: Marketplace Expansion (Months 7-12)',
          targetMetric: 'Pan-India Distribution (1,500 monthly orders)',
          actionItems: [
            'Launch on Myntra & Nykaa Fashion',
            'Establish 48-hour express delivery hub in western & northern India',
            'Reinvest operating cash flows into bulk Ludhiana fabric orders'
          ],
          estimatedTimeframe: '365 Days',
        },
      ],
    };
  }

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    return {
      primaryChannel: 'High-Street Footfall + Swiggy/Zomato 15-min Catchment',
      scalabilityRating: 'High (8.9/10)',
      milestones: [
        {
          phase: 'Phase 1: Local Catchment Dominance (Months 1-3)',
          targetMetric: '120 Daily Coffee & Pastry Transactions',
          actionItems: [
            `Distribute 2,000 launch coffee voucher flyers in ${city}`,
            'Optimize Swiggy/Zomato menu for 15-minute delivery radius',
            'Launch corporate coffee subscription for nearby tech parks'
          ],
          estimatedTimeframe: '90 Days',
        },
        {
          phase: 'Phase 2: Revenue Optimization (Months 4-6)',
          targetMetric: '₹6,50,000 Monthly Revenue',
          actionItems: [
            'Introduce weekend brunch & artisanal cold brew bottled lineup',
            'Partner with local food influencers for tasting reels',
            'Achieve 4.8+ rating across Google & Zomato'
          ],
          estimatedTimeframe: '180 Days',
        },
        {
          phase: 'Phase 3: Multi-Outlet Expansion (Months 7-12)',
          targetMetric: '3 Operational Outlets / Kiosks',
          actionItems: [
            'Deploy 2 satellite cloud kitchen express units',
            'Launch retail packaged coffee bean pouches',
            'Scale team with certified head barista & baker'
          ],
          estimatedTimeframe: '365 Days',
        },
      ],
    };
  }

  if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
    return {
      primaryChannel: 'Product-Led Growth (PLG) + Inbound LinkedIn Outreach',
      scalabilityRating: 'Very High (9.5/10)',
      milestones: [
        {
          phase: 'Phase 1: Pilot Account Onboarding (Months 1-3)',
          targetMetric: '15 Active B2B Accounts & $5k MRR',
          actionItems: [
            `Onboard initial B2B design partners in ${city}`,
            'Refine self-serve onboarding flow to < 3 minutes',
            'Publish 3 customer ROI case studies'
          ],
          estimatedTimeframe: '90 Days',
        },
        {
          phase: 'Phase 2: Commercial Scale (Months 4-6)',
          targetMetric: '₹8,50,000 Monthly Recurring Revenue (MRR)',
          actionItems: [
            'Launch paid self-serve subscription tier',
            'Deploy targeted LinkedIn & Google search campaigns',
            'Integrate top 5 ecosystem tools (Slack, HubSpot, Zapier)'
          ],
          estimatedTimeframe: '180 Days',
        },
        {
          phase: 'Phase 3: Enterprise Expansion (Months 7-12)',
          targetMetric: '$100k ARR Run Rate',
          actionItems: [
            'Add enterprise single sign-on (SSO) & SOC 2 certification',
            'Hire dedicated B2B SDR sales lead',
            'Expand customer success & onboarding support'
          ],
          estimatedTimeframe: '365 Days',
        },
      ],
    };
  }

  return {
    primaryChannel: 'Digital Ad Campaigns & Local Community Marketing',
    scalabilityRating: 'High (8.5/10)',
    milestones: [
      {
        phase: 'Phase 1: Market Validation (Months 1-3)',
        targetMetric: '150 Initial Customers & Positive Unit Margins',
        actionItems: ['Gather customer testimonials', 'Optimize conversion funnels', 'Build repeat customer waitlist'],
        estimatedTimeframe: '90 Days',
      },
      {
        phase: 'Phase 2: Channel Scale (Months 4-6)',
        targetMetric: '₹3,50,000 Monthly Revenue',
        actionItems: ['Scale top ad channels', 'Expand product/service offerings', `Grow local presence in ${city}`],
        estimatedTimeframe: '180 Days',
      },
      {
        phase: 'Phase 3: Regional Expansion (Months 7-12)',
        targetMetric: 'Pan-India Footprint',
        actionItems: ['Expand fulfillment network', 'Partner with regional distributors', 'Reinvest cash flows for scale'],
        estimatedTimeframe: '365 Days',
      },
    ],
  };
}

export async function runGrowthPlannerModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<GrowthPlannerData>> {
  const prompt = buildGrowthPrompt(profile);
  const fallback = computeDynamicGrowthPlan(profile);

  return executeVDEModule<GrowthPlannerData>(
    'growthPlanner',
    prompt,
    profile,
    fallback,
    'Post-Launch Growth & Scaling Blueprint',
    `Post-launch growth trajectory for ${profile.businessName} in ${profile.city}`
  );
}
