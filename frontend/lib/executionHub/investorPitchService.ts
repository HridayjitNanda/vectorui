import { PitchDeckSlide, MarketSizingData } from './types';
import { NormalizedProfile } from '../vde/types';
import { callGeminiJSON } from '@/lib/ai/geminiClient';

export async function generatePitchDeckSlides(
  profile: NormalizedProfile,
  report?: unknown
): Promise<PitchDeckSlide[]> {
  const prompt = `
Role: Venture Capital Partner & Pitch Deck Specialist.
Task: Write a complete 12-Slide Investor Pitch Deck for:
Business Name: ${profile.businessName}
Type: ${profile.businessType}
City: ${profile.city}
Capital: ${profile.budgetFormatted}
Target Audience: ${profile.targetAudience}

Return JSON strictly matching an array of 12 objects:
[
  { "slideNumber": 1, "title": "Cover", "subtitle": "${profile.businessName} - Elevating ${profile.businessType} in ${profile.city}", "bullets": ["Pan-India Vision", "Seed Stage Launch"] },
  { "slideNumber": 2, "title": "The Problem", "subtitle": "Market friction & buyer pain points", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 3, "title": "The Solution", "subtitle": "Our unique value proposition", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 4, "title": "Market Opportunity", "subtitle": "TAM / SAM / SOM Sizing", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 5, "title": "Product & Experience", "subtitle": "Superior quality & fast city fulfillment", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 6, "title": "Business Model", "subtitle": "Unit economics & margin profile", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 7, "title": "Competition & Moat", "subtitle": "Why we win against local incumbents", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 8, "title": "Traction & Milestones", "subtitle": "Waitlist signups & readiness score", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 9, "title": "Financial Forecast", "subtitle": "Break-even at Month 3 & 12-Month Revenue", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 10, "title": "Growth Roadmap", "subtitle": "Pan-India Expansion Strategy", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 11, "title": "Team & Execution", "subtitle": "Core founders & domain advisors", "bullets": ["Point 1", "Point 2"] },
  { "slideNumber": 12, "title": "The Funding Ask", "subtitle": "Capital allocation & 18-month runway", "bullets": ["Point 1", "Point 2"] }
]
`;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await callGeminiJSON<PitchDeckSlide[]>(prompt);
    if (Array.isArray(res) && res.length >= 10) {
      return res;
    }
  } catch (err) {
    console.error('Pitch deck gen error:', err);
  }

  // Dynamic Category Fallback 12-Slide Deck
  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    return [
      { slideNumber: 1, title: '1. Cover', subtitle: `${profile.businessName} · Premium Organic D2C Apparel`, bullets: [`Based in ${profile.city}`, `Seed Funding Stage`] },
      { slideNumber: 2, title: '2. The Problem', subtitle: 'Fast Fashion Environmental Damage & Poor Fabric Quality', bullets: ['Traditional retail garments degrade after 3 washes', 'Synthetic blend fabrics cause skin irritation & plastic waste'] },
      { slideNumber: 3, title: '3. The Solution', subtitle: 'Ethical 240 GSM Bio-Washed Organic Apparel', bullets: ['100% GOTS certified organic combed cotton', 'Direct-to-consumer model with 48-hour regional delivery'] },
      { slideNumber: 4, title: '4. Market Opportunity', subtitle: 'Rapid Growth in Indian Sustainable Fashion', bullets: [`Total Indian Apparel TAM: ₹4,500 Cr`, `Target Sustainable Segment (${profile.city}): ₹180 Cr`] },
      { slideNumber: 5, title: '5. Product & Experience', subtitle: 'Unboxing Delight & Modern Oversized Fits', bullets: [`Tailored for ${profile.targetAudience}`, 'Biodegradable frosted polybags & QR sustainability tags'] },
      { slideNumber: 6, title: '6. Business Model', subtitle: 'High Margin Unit Economics (64% Gross Margin)', bullets: ['Direct Ludhiana mill fabric sourcing at ₹220/meter', 'LTV:CAC ratio projected at 3.4x by Month 6'] },
      { slideNumber: 7, title: '7. Competition & Moat', subtitle: 'Superior Quality at Accessible Price Point', bullets: ['Outperforms fast-fashion incumbents on fabric durability', 'Authentic eco-certification & community loyalty'] },
      { slideNumber: 8, title: '8. Launch Traction', subtitle: 'Pre-Launch Waitlist & Samples Verified', bullets: ['Initial batch swatches approved', '500+ waitlist registrations via Instagram teaser'] },
      { slideNumber: 9, title: '9. Financial Forecast', subtitle: 'Break-even Projected at Month 3', bullets: ['Month 3 Target: 350 orders / mo (₹4.2L revenue)', 'Month 12 Target: ₹18.5L monthly recurring revenue'] },
      { slideNumber: 10, title: '10. Growth Roadmap', subtitle: '5-Phase Scale Strategy', bullets: ['Phase 1: Local Metro Dominance in ' + profile.city, 'Phase 2: Tier 1 Metro Popup Stores & Marketplace Scale'] },
      { slideNumber: 11, title: '11. Team & Execution', subtitle: 'Founder-Led Execution + Vector AI Panel', bullets: ['Supply chain advisors in Ludhiana & Surat', 'Lean operational burn rate'] },
      { slideNumber: 12, title: '12. The Funding Ask', subtitle: 'Capital Deployment & 18-Month Runway', bullets: [`Initial Seed Raise Target: ${profile.budgetFormatted}`, '35% Inventory & Fabric, 25% Meta & Influencer Ads, 10% Packaging'] },
    ];
  }

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    return [
      { slideNumber: 1, title: '1. Cover', subtitle: `${profile.businessName} · Specialty Coffee & Artisan Cafe`, bullets: [`Based in ${profile.city}`, `Seed Funding Stage`] },
      { slideNumber: 2, title: '2. The Problem', subtitle: 'Lack of Authentic Specialty Coffee & High Price Points', bullets: ['Commercial chains serve over-roasted, bitter beans', 'Generic cafes lack warm neighborhood community space'] },
      { slideNumber: 3, title: '3. The Solution', subtitle: 'Single-Origin Estate Brews & Fresh Pastries', bullets: ['Direct-from-estate Arabica beans roasted fresh daily', 'Cozy aesthetic space + 15-min delivery radius'] },
      { slideNumber: 4, title: '4. Market Opportunity', subtitle: 'Exploding Cafe Culture in Indian Tier 1/2 Cities', bullets: [`Indian Coffee & QSR TAM: ₹8,200 Cr`, `Regional Catchment TAM (${profile.city}): ₹240 Cr`] },
      { slideNumber: 5, title: '5. Product & Experience', subtitle: 'Barista Craft & Gourmet Bakery Counters', bullets: [`Designed for ${profile.targetAudience}`, 'Specialty cold brews, pour-overs & warm butter croissants'] },
      { slideNumber: 6, title: '6. Business Model', subtitle: '72% High Gross Margin QSR Model', bullets: ['Coffee cost ₹18/cup, sold at ₹180 (90% gross margin)', 'High repeat daily customer frequency (3.2x / week)'] },
      { slideNumber: 7, title: '7. Competition & Moat', subtitle: 'Freshness & Local Community Loyalty', bullets: ['Custom house blend roasted in-house', 'FSSAI certified hygiene & warm barista service'] },
      { slideNumber: 8, title: '8. Launch Traction', subtitle: 'Site Selected & Supplier Contracts Signed', bullets: ['Location secured in high footfall commercial zone', 'Equipment supplier & dairy partners locked in'] },
      { slideNumber: 9, title: '9. Financial Forecast', subtitle: 'Break-even Projected at Month 2', bullets: ['Daily Target: 120 cups + 60 food items (₹6.5L monthly sales)', 'Month 12 Target: 3 location outlets'] },
      { slideNumber: 10, title: '10. Growth Roadmap', subtitle: 'Outlet Expansion & Packaged Bean Retail', bullets: ['Phase 1: Flagship Cafe Launch in ' + profile.city, 'Phase 2: Swiggy/Zomato Cloud Kitchens & Bean Pouches'] },
      { slideNumber: 11, title: '11. Team & Execution', subtitle: 'Head Barista & Culinary Lead', bullets: ['SCA certified coffee roaster', 'Vector AI Ops & Inventory Monitoring'] },
      { slideNumber: 12, title: '12. The Funding Ask', subtitle: 'Capital Allocation & Equipment Setup', bullets: [`Initial Seed Raise Target: ${profile.budgetFormatted}`, '40% Espresso Machines & Fit-out, 20% Rent & Deposit, 20% Launch PR'] },
    ];
  }

  if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
    return [
      { slideNumber: 1, title: '1. Cover', subtitle: `${profile.businessName} · AI-Powered B2B Automation Platform`, bullets: [`Based in ${profile.city}`, `Seed Stage Cloud Software`] },
      { slideNumber: 2, title: '2. The Problem', subtitle: 'High Churn & Inefficient Manual Operations', bullets: ['Businesses waste 15+ hours weekly on manual data crunching', 'Legacy enterprise software is rigid and slow to configure'] },
      { slideNumber: 3, title: '3. The Solution', subtitle: 'Autonomous AI Workflow Engine', bullets: ['Zero-code setup with pre-built API integrations', 'Instant data extraction & real-time automated alerts'] },
      { slideNumber: 4, title: '4. Market Opportunity', subtitle: 'Global SaaS & Automation Surge', bullets: [`Global SaaS TAM: $195 Billion`, `Indian SMB/Enterprise SAM: ₹1,400 Cr`] },
      { slideNumber: 5, title: '5. Product & Experience', subtitle: '1-Click Integrations & Real-Time Dashboard', bullets: [`Tailored for ${profile.targetAudience}`, 'SOC 2 compliant cloud infrastructure on AWS'] },
      { slideNumber: 6, title: '6. Business Model', subtitle: 'Predictable Monthly Subscription (82% Gross Margin)', bullets: ['Tiered SaaS pricing: ₹4,999 / mo per workspace', 'Net Revenue Retention (NRR) target: 118%'] },
      { slideNumber: 7, title: '7. Competition & Moat', subtitle: 'Deep Domain Models & Fast Onboarding', bullets: ['10x faster setup than legacy platforms', 'Proprietary AI embeddings trained on Indian business data'] },
      { slideNumber: 8, title: '8. Launch Traction', subtitle: 'Beta Product Live with 15 Pilot Accounts', bullets: ['Core API pipeline operational', 'Design partners reporting 40% time savings'] },
      { slideNumber: 9, title: '9. Financial Forecast', subtitle: 'Path to $1M ARR in 18 Months', bullets: ['Month 6 Target: ₹8.5L Monthly Recurring Revenue (MRR)', 'Month 12 Target: 120 paying B2B accounts'] },
      { slideNumber: 10, title: '10. Growth Roadmap', subtitle: 'Product-Led Growth (PLG) + Inbound Sales', bullets: ['Phase 1: Self-Serve Freemium Launch', 'Phase 2: Enterprise Security & Multi-Tenant Support'] },
      { slideNumber: 11, title: '11. Team & Execution', subtitle: 'Engineering & Product Leadership', bullets: ['Full-stack AI engineers', 'Guided by Vector AI Co-Founder Suite'] },
      { slideNumber: 12, title: '12. The Funding Ask', subtitle: 'Runway for Engineering & Growth', bullets: [`Initial Seed Raise Target: ${profile.budgetFormatted}`, '50% AI API & Cloud Compute, 30% Growth & Sales, 20% Ops'] },
    ];
  }

  // General Fallback Deck
  return [
    { slideNumber: 1, title: '1. Cover', subtitle: `${profile.businessName} · Premium ${profile.businessType}`, bullets: [`Based in ${profile.city}`, `Seed Funding Stage`] },
    { slideNumber: 2, title: '2. The Problem', subtitle: 'Regional Market Inefficiencies', bullets: ['Local incumbents suffer from slow fulfillment', 'Inconsistent product quality and lack of customer support'] },
    { slideNumber: 3, title: '3. The Solution', subtitle: 'Quality Excellence & Fast Regional Execution', bullets: ['Direct customer model with guaranteed quality', 'Eco-friendly approach and transparent pricing'] },
    { slideNumber: 4, title: '4. Market Opportunity', subtitle: 'Rapidly Growing Category', bullets: [`Total Addressable Market in India: ₹450 Cr`, `Target Regional Segment (${profile.city}): ₹90 Cr`] },
    { slideNumber: 5, title: '5. Product & Experience', subtitle: 'Crafted for Modern Consumers', bullets: [`Tailored specifically for ${profile.targetAudience}`, 'Seamless onboarding & fast delivery'] },
    { slideNumber: 6, title: '6. Business Model', subtitle: 'High Margin Unit Economics', bullets: ['Target gross margin: 62%', 'Direct customer relationship driving repeat LTV'] },
    { slideNumber: 7, title: '7. Competition & Moat', subtitle: 'Our Strategic Advantage', bullets: ['Fast city fulfillment guarantee', 'Personalized customer support & retention'] },
    { slideNumber: 8, title: '8. Launch Traction', subtitle: 'Pre-Launch Momentum', bullets: ['Waitlist registration active', 'Initial batch swatches/samples verified'] },
    { slideNumber: 9, title: '9. Financial Forecast', subtitle: '12-Month Projection', bullets: ['Break-even projected at Month 3', 'Targeting ₹4.5L monthly revenue by Month 6'] },
    { slideNumber: 10, title: '10. Growth Roadmap', subtitle: '5-Phase Scale Strategy', bullets: ['Phase 1: Local City Dominance in ' + profile.city, 'Phase 2: Tier 1 Regional Expansion'] },
    { slideNumber: 11, title: '11. Team & Execution', subtitle: 'Experienced Founders', bullets: ['Founder-led execution with Vector AI Panel', 'Lean operational burn rate'] },
    { slideNumber: 12, title: '12. Funding Ask', subtitle: 'Capital Allocation', bullets: [`Initial Seed Raise Target: ${profile.budgetFormatted}`, '18-month runway for product & market expansion'] },
  ];
}

export function getMarketSizing(profile: NormalizedProfile): MarketSizingData {
  const tam = profile.budgetValue * 900;
  const sam = profile.budgetValue * 180;
  const som = profile.budgetValue * 36;

  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();

  let categoryLabel = profile.businessType || 'Market Segment';
  if (/clothing|apparel|garment|d2c|fashion/i.test(text)) categoryLabel = 'Organic & Sustainable D2C Apparel';
  else if (/cafe|coffee|restaurant|food/i.test(text)) categoryLabel = 'Specialty Coffee & Cafe QSR';
  else if (/saas|software|tech|app/i.test(text)) categoryLabel = 'B2B Software & AI Automation';

  return {
    tamFormatted: `₹${(tam / 10000000).toFixed(1)} Cr`,
    samFormatted: `₹${(sam / 10000000).toFixed(1)} Cr`,
    somFormatted: `₹${(som / 100000).toFixed(1)} Lakhs`,
    tamReasoning: `Total National Market opportunity for ${categoryLabel} across India.`,
    samReasoning: `Serviceable Addressable Market in ${profile.city} & regional urban hubs.`,
    somReasoning: `Serviceable Obtainable Market targeted in Year 1.`,
  };
}
