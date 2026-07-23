import { NormalizedProfile, VDEModuleResult, CompetitionIntelData } from '../types';
import { buildCompetitionPrompt } from '../prompts';
import { executeVDEModule } from './baseRunner';

export function computeDynamicCompetition(profile: NormalizedProfile): CompetitionIntelData {
  const name = profile.businessName || 'Startup';
  const city = profile.city || 'India';
  const category = (profile.industry || profile.businessType || '').toLowerCase();

  const isTech = /saas|ai|software|tech|app|platform|digital|retention|cloud|tool/i.test(category);
  const isFood = /cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner/i.test(category);
  const isFashion = /clothing|apparel|d2c|fashion|wear|streetwear|brand/i.test(category);
  const isFitness = /gym|fitness|workout|yoga|studio/i.test(category);
  const isBeauty = /salon|spa|beauty|skincare|cosmetics/i.test(category);
  const isEducation = /coaching|academy|education|course|edtech/i.test(category);

  let competitors = [
    {
      name: `Legacy Market Leader in ${city}`,
      rating: 4.4,
      strengths: ['Established Brand Heritage', 'Wide Distribution Network'],
      weaknesses: ['High Price Markup', 'Slow Customer Support'],
      complaints: 'Customers report slow 5-7 day turnaround and impersonal customer support.',
      expectations: 'Want fast local fulfillment, modern UI/UX, and transparent pricing.',
    },
    {
      name: `Regional Competitor (${city})`,
      rating: 4.1,
      strengths: ['Local Presence', 'Competitive Entry Price'],
      weaknesses: ['Inconsistent Product Quality', 'Frequent Stockouts'],
      complaints: 'Frequent stockout delays during peak demand periods.',
      expectations: 'Reliable quality control and guaranteed 48-hour dispatch.',
    },
  ];

  let biggestOpportunity = `Position ${name} as the fastest, most reliable premium alternative in ${city}.`;

  if (isTech) {
    competitors = [
      {
        name: 'Gainsight & Enterprise Platforms',
        rating: 4.5,
        strengths: ['Deep enterprise analytics', 'Salesforce CRM integration', 'High security compliance'],
        weaknesses: ['Complex 3-month setup requirement', 'Expensive $18,000/yr starting tier', 'Steep learning curve'],
        complaints: 'Users complain that deployment requires dedicated ops engineers and months of onboarding.',
        expectations: 'Zero-config AI workflows that activate within 10 minutes out of the box.',
      },
      {
        name: 'Vitally & Customer.io SaaS',
        rating: 4.3,
        strengths: ['Clean UI dashboard', 'Automated email triggers', 'Good support docs'],
        weaknesses: ['Aggressive seat-based price scaling', 'Basic predictive AI capability', 'Limited custom event tracking'],
        complaints: 'Pricing scales up dramatically as active user accounts grow, killing early SaaS margins.',
        expectations: 'Transparent usage-based pricing with proactive AI churn prevention alerts.',
      },
    ];
    biggestOpportunity = `Solve competitor setup friction by offering ${name} as an instant 5-minute AI integration with transparent pay-as-you-grow pricing for ${city} & global teams.`;
  } else if (isFood) {
    competitors = [
      {
        name: 'Third Wave Coffee Roasters',
        rating: 4.5,
        strengths: ['Strong brand recall', 'Premium store ambiance', 'Fast drive-thru counters'],
        weaknesses: ['High menu price point', 'Overcrowded weekend seating', 'Limited vegan food options'],
        complaints: 'Customers cite long weekend queues and expensive pricing for daily coffee runs.',
        expectations: 'Affordable specialty single-origin brews served in under 4 minutes with artisan food pairings.',
      },
      {
        name: 'Blue Tokai Coffee Bakers',
        rating: 4.4,
        strengths: ['Fresh roast quality', 'Direct farm sourcing', 'Subscription bean bags'],
        weaknesses: ['Limited hot food pairing options', 'Packaging spills during rain delivery'],
        complaints: 'Food menu feels secondary and liquid spills frequently during food aggregator delivery.',
        expectations: 'Spill-proof sustainable packaging with chef-crafted fresh baked croissant pairings.',
      },
    ];
    biggestOpportunity = `Capture the high-margin takeaway & delivery segment in ${city} with spill-proof packaging and fast 4-minute specialty roast turnaround.`;
  } else if (isFashion) {
    competitors = [
      {
        name: 'Snitch Apparel & Fast D2C',
        rating: 4.3,
        strengths: ['High weekly drop frequency', 'Viral Instagram reels', 'Trendy oversized fits'],
        weaknesses: ['5-7 day dispatch delays', 'Inconsistent sizing across batches', 'Slow refund processing'],
        complaints: 'Customers complain about delayed refunds, fabric shrinkage after 2 washes, and size variations.',
        expectations: 'Durable heavyweight bio-washed cotton with 48-hour express dispatch and hassle-free returns.',
      },
      {
        name: 'Beyoung & The Souled Store',
        rating: 4.1,
        strengths: ['Low entry price point', 'Frequent promo discount offers', 'Licensed merchandise'],
        weaknesses: ['Thin 140 GSM fabric texture', 'Plain unboxing packaging', 'Generic fit cuts'],
        complaints: 'Fabric loses shape quickly and unboxing feels plain like a standard mailer.',
        expectations: '240 GSM luxury French terry feel with memorable aesthetic unboxing presentation.',
      },
    ];
    biggestOpportunity = `Differentiate ${name} by offering 240 GSM luxury heavyweight fabrics with guaranteed 48-hour local dispatch in ${city}.`;
  } else if (isFitness) {
    competitors = [
      {
        name: 'Cult.fit Group Studios',
        rating: 4.5,
        strengths: ['High-energy group workouts', 'Seamless app booking', 'Gamified leaderboard'],
        weaknesses: ['Rigid class schedule times', 'Classes book out 48h in advance', 'Generic group attention'],
        complaints: 'Members dislike being locked out of peak workout slots when classes fill up in seconds.',
        expectations: 'Flexible walk-in workout slots with 1-on-1 personal trainer feedback.',
      },
      {
        name: 'Gold\'s Gym Franchise',
        rating: 4.2,
        strengths: ['Heavy equipment variety', 'Spacious workout floors', 'Bodybuilding focus'],
        weaknesses: ['Crowded peak evening hours', 'Aggressive annual contract lockups', 'Intimidating culture'],
        complaints: 'Members hate hard-sell 12-month annual contracts with zero cancellation flexibility.',
        expectations: 'Month-to-month subscription freedom with non-intrusive, welcoming trainer guidance.',
      },
    ];
    biggestOpportunity = `Offer ${name} with month-to-month subscription flexibility and guaranteed personal trainer attention in ${city}.`;
  } else if (isBeauty) {
    competitors = [
      {
        name: 'Minimalist Skincare',
        rating: 4.6,
        strengths: ['Active ingredient transparency', 'Scientific formulation', 'Affordable pricing'],
        weaknesses: ['Clinical plain packaging', 'Unscented formulas', 'Lack of sensory experience'],
        complaints: 'Customers want a luxury sensory self-care experience alongside active dermatological results.',
        expectations: 'Clean clinical efficacy paired with sensory aesthetic packaging.',
      },
      {
        name: 'Forest Essentials',
        rating: 4.5,
        strengths: ['Luxury Ayurvedic positioning', 'Regal store retail experience'],
        weaknesses: ['High price barrier', 'Heavy oil texture', 'Traditional positioning'],
        complaints: 'Very high price point excludes younger Gen-Z and millennial professionals.',
        expectations: 'Lightweight modern formulation at an accessible price point under ₹800.',
      },
    ];
    biggestOpportunity = `Combine clinical formula efficacy with accessible pricing under ₹800 to capture young professionals in ${city}.`;
  } else if (isEducation) {
    competitors = [
      {
        name: 'Unacademy & Online Portals',
        rating: 4.2,
        strengths: ['Large recorded video library', 'Famous educator network'],
        weaknesses: ['Passive video watching', 'Low 12% course completion rate', 'Zero personal accountability'],
        complaints: 'Students drop off after Week 2 because recorded lectures lack 1-on-1 guidance.',
        expectations: 'Interactive live cohort sessions with weekly 1-on-1 mentor code & portfolio reviews.',
      },
    ];
    biggestOpportunity = `Drive 85%+ completion rates for ${name} through live cohort accountability and guaranteed 1-on-1 mentor reviews.`;
  }

  return {
    competitors,
    biggestOpportunity,
  };
}

export async function runCompetitionIntelModule(
  profile: NormalizedProfile
): Promise<VDEModuleResult<CompetitionIntelData>> {
  const prompt = buildCompetitionPrompt(profile);
  const fallback = computeDynamicCompetition(profile);

  return executeVDEModule<CompetitionIntelData>(
    'competitionIntel',
    prompt,
    profile,
    fallback,
    'Competitive Intelligence & Market Gap Analysis',
    `Customized competitor matrix and differentiation opportunity for ${profile.businessName} in ${profile.city}`
  );
}
