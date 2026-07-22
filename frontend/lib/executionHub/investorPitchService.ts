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

  // Fallback 12-Slide Deck
  return [
    { slideNumber: 1, title: '1. Cover', subtitle: `${profile.businessName} · Premium ${profile.businessType}`, bullets: [`Based in ${profile.city}`, `Seed Funding Stage`] },
    { slideNumber: 2, title: '2. The Problem', subtitle: 'Regional Market Inefficiencies', bullets: ['Local competitors suffer from 5-day shipping delays', 'Inconsistent product quality and sizing catalogs'] },
    { slideNumber: 3, title: '3. The Solution', subtitle: 'D2C Excellence with 24-Hour Delivery', bullets: ['Direct-to-consumer model with guaranteed quality', 'Eco-friendly packaging and transparent pricing'] },
    { slideNumber: 4, title: '4. Market Opportunity', subtitle: 'Rapidly Growing Category', bullets: [`Total Addressable Market in India: ₹450 Cr`, `Target Regional Segment (${profile.city}): ₹90 Cr`] },
    { slideNumber: 5, title: '5. Product & Experience', subtitle: 'Crafted for Modern Consumers', bullets: [`Tailored specifically for ${profile.targetAudience}`, 'Seamless checkout & packaging delight'] },
    { slideNumber: 6, title: '6. Business Model', subtitle: 'High Margin Unit Economics', bullets: ['Gross margin target: 62%', 'Direct customer relationship driving repeat LTV'] },
    { slideNumber: 7, title: '7. Competition & Moat', subtitle: 'Our Strategic Advantage', bullets: ['24-hour city fulfillment guarantee', 'Personalized customer onboarding and support'] },
    { slideNumber: 8, title: '8. Launch Traction', subtitle: 'Pre-Launch Momentum', bullets: ['Waitlist registration active', 'Initial sample batch verified'] },
    { slideNumber: 9, title: '9. Financial Forecast', subtitle: '12-Month Projection', bullets: ['Break-even projected at Month 3', 'Targeting ₹4.5L monthly revenue by Month 6'] },
    { slideNumber: 10, title: '10. Growth Roadmap', subtitle: '5-Phase Scale Strategy', bullets: ['Phase 1: Local City Dominance', 'Phase 2: Tier 1 Regional Expansion'] },
    { slideNumber: 11, title: '11. Team & Execution', subtitle: 'Experienced Founders', bullets: ['Founder-led execution with Vector AI Advisory Panel', 'Lean operational burn rate'] },
    { slideNumber: 12, title: '12. Funding Ask', subtitle: 'Capital Allocation', bullets: [`Initial Seed Raise Target: ${profile.budgetFormatted}`, '18-month runway for product & market expansion'] },
  ];
}

export function getMarketSizing(profile: NormalizedProfile): MarketSizingData {
  const tam = profile.budgetValue * 900;
  const sam = profile.budgetValue * 180;
  const som = profile.budgetValue * 36;

  return {
    tamFormatted: `₹${(tam / 10000000).toFixed(1)} Cr`,
    samFormatted: `₹${(sam / 10000000).toFixed(1)} Cr`,
    somFormatted: `₹${(som / 100000).toFixed(1)} Lakhs`,
    tamReasoning: `Total National Market for ${profile.businessType} across India.`,
    samReasoning: `Serviceable Addressable Market in ${profile.city} & regional urban hubs.`,
    somReasoning: `Serviceable Obtainable Market targeted in Year 1.`,
  };
}
