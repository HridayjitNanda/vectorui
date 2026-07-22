import { BrandingKit } from './types';
import { NormalizedProfile } from '../vde/types';
import { callGeminiJSON } from '@/lib/ai/geminiClient';

const BRANDING_KEY = 'vector_execution_branding_v1';

export function loadBrandingKit(): BrandingKit | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(BRANDING_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return null;
}

export function saveBrandingKit(kit: BrandingKit): void {
  try {
    localStorage.setItem(BRANDING_KEY, JSON.stringify(kit));
  } catch { /* ignore */ }
}

export async function generateBrandIdentityKit(
  profile: NormalizedProfile,
  report?: unknown
): Promise<BrandingKit> {
  const prompt = `
Role: Creative Director & Brand Strategist.
Task: Generate a complete Brand Identity & Social Content Kit for:
Business Name: ${profile.businessName}
Type: ${profile.businessType}
City: ${profile.city}
Target Audience: ${profile.targetAudience}

Return JSON strictly matching this schema:
{
  "brandName": "${profile.businessName}",
  "brandStory": "Emotional 3-sentence origin story for the brand...",
  "mission": "Clear brand mission statement",
  "vision": "Aspirational 3-year vision statement",
  "taglines": ["Tagline 1", "Tagline 2", "Tagline 3"],
  "toneOfVoice": "Modern, Premium, Energetic, Trustworthy",
  "logoBrief": "Visual guidelines for logo design (geometric minimalist mark, sans-serif typography)",
  "packagingIdeas": ["Eco-friendly matte unboxing box", "Custom tissue paper with logo print"],
  "colorPalette": [
    { "name": "Brand Coral", "hex": "#FF6B35", "usage": "Primary Accent & CTAs" },
    { "name": "Navy Blue", "hex": "#1B2A4A", "usage": "Headers & Primary Text" },
    { "name": "Emerald Mint", "hex": "#34D399", "usage": "Badges & Trust Signals" }
  ],
  "socialMediaCalendar": [
    { "day": "Day 1", "platform": "Instagram", "postTitle": "Brand Teaser", "caption": "Something new is coming to ${profile.city}... Stay tuned." },
    { "day": "Day 3", "platform": "Instagram", "postTitle": "Founder Story", "caption": "Why we started ${profile.businessName}." },
    { "day": "Day 7", "platform": "Instagram", "postTitle": "Waitlist Open", "caption": "Join the first 100 members to receive exclusive launch gifts." }
  ]
}
`;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await callGeminiJSON<Record<string, any>>(prompt);
    if (res && res.brandStory) {
      const kit: BrandingKit = {
        brandName: profile.businessName,
        brandStory: res.brandStory,
        mission: res.mission || `Empowering ${profile.targetAudience} in ${profile.city}`,
        vision: res.vision || `Pan-India category leader in ${profile.businessType}`,
        taglines: res.taglines || ['Crafted for Perfection', 'Elevate Your Everyday'],
        toneOfVoice: res.toneOfVoice || 'Premium, Authentic, Modern',
        logoBrief: res.logoBrief || 'Minimalist mark with clean typography',
        packagingIdeas: res.packagingIdeas || ['Matte unboxing box', 'Custom logo tape'],
        colorPalette: res.colorPalette || [
          { name: 'Primary Coral', hex: '#FF6B35', usage: 'Primary Brand Color' },
          { name: 'Midnight Navy', hex: '#1B2A4A', usage: 'Text & Headings' },
        ],
        socialMediaCalendar: res.socialMediaCalendar || [
          { day: 'Day 1', platform: 'Instagram', postTitle: 'Teaser', caption: `Launching soon in ${profile.city}!` },
        ],
      };
      saveBrandingKit(kit);
      return kit;
    }
  } catch (err) {
    console.error('Branding generation error:', err);
  }

  // Fallback Kit
  const fallbackKit: BrandingKit = {
    brandName: profile.businessName,
    brandStory: `${profile.businessName} was founded in ${profile.city} to deliver premium ${profile.businessType} experiences tailored specifically for ${profile.targetAudience}.`,
    mission: `Deliver uncompromised quality and customer delight across ${profile.city}.`,
    vision: `Become the leading ${profile.businessType} brand across India in 3 years.`,
    taglines: [`Designed for ${profile.targetAudience}`, 'Built with Purpose'],
    toneOfVoice: 'Authentic, Modern, Direct',
    logoBrief: 'Clean geometric icon with modern sans-serif typography',
    packagingIdeas: ['Branded matte boxes', 'Custom thank you cards'],
    colorPalette: [
      { name: 'Brand Coral', hex: '#FF6B35', usage: 'Primary CTAs' },
      { name: 'Deep Navy', hex: '#1B2A4A', usage: 'Headings' },
    ],
    socialMediaCalendar: [
      { day: 'Day 1', platform: 'Instagram', postTitle: 'Launch Announcement', caption: `We are officially launching ${profile.businessName} in ${profile.city}!` },
    ],
  };

  saveBrandingKit(fallbackKit);
  return fallbackKit;
}
