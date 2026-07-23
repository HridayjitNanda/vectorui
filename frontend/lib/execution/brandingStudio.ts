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

  // Dynamic Category Fallback Kit
  const text = ((profile.businessType || '') + ' ' + (profile.businessName || '')).toLowerCase();
  let fallbackKit: BrandingKit;

  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(text)) {
    fallbackKit = {
      brandName: profile.businessName,
      brandStory: `${profile.businessName} was born in ${profile.city} out of a passion for sustainable, premium organic textiles. We combine heavyweight combed cotton with modern streetwear silhouettes for conscious urban consumers.`,
      mission: `Provide ultra-comfortable, ethically crafted apparel that elevates daily style without environmental compromise.`,
      vision: `Become India’s premier D2C organic apparel brand, setting the benchmark for zero-plastic packaging and fair-trade manufacturing.`,
      taglines: ['Wear Consciously, Live Boldly', 'Pure Organic. Uncompromised Style.', 'Designed in India for the Modern Urbanite'],
      toneOfVoice: 'Chic, Minimalist, Earthy, Confident',
      logoBrief: 'Minimalist geometric monogram with clean, high-fashion serif typography. Subtle leaf/fiber emblem motif.',
      packagingIdeas: ['Biodegradable frosted ziplock polybags', 'Custom matte black unboxing box with embossed gold logo', 'Woven organic cotton neck tags with QR sustainability code'],
      colorPalette: [
        { name: 'Terracotta Coral', hex: '#E05A47', usage: 'Primary Accent & CTA Buttons' },
        { name: 'Sage Organic Green', hex: '#4A6B5D', usage: 'Sustainability Badges & Accents' },
        { name: 'Charcoal Slate', hex: '#1E1E24', usage: 'Headings & Dark Elements' },
        { name: 'Cream Warm Canvas', hex: '#F9F6F0', usage: 'Background & Container Surfaces' }
      ],
      socialMediaCalendar: [
        { day: 'Day 1', platform: 'Instagram', postTitle: 'Collection Teaser', caption: `Something sustainable is coming to ${profile.city}. Pre-orders drop next week. 🌿` },
        { day: 'Day 3', platform: 'Instagram', postTitle: 'Fabric Behind-The-Scenes', caption: `From Ludhiana organic cotton fields to your wardrobe. Pure 240 GSM bio-washed comfort.` },
        { day: 'Day 7', platform: 'Instagram', postTitle: 'Waitlist Launch Gift', caption: `First 100 subscribers get a free tote bag & 15% off initial collection!` }
      ]
    };
  } else if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(text)) {
    fallbackKit = {
      brandName: profile.businessName,
      brandStory: `Founded in the vibrant streets of ${profile.city}, ${profile.businessName} brings artisanal coffee roasts and freshly baked pastries to daily coffee lovers seeking a warm, community-first sanctuary.`,
      mission: `Serve single-origin specialty coffee and gourmet handcrafted food with genuine warmth and speed.`,
      vision: `Expand into a beloved neighborhood cafe chain across key urban corridors in western & northern India.`,
      taglines: ['Brewed to Perfection Daily', 'Your Neighborhood Roastery', 'Fresh Coffee, Better Conversations'],
      toneOfVoice: 'Warm, Inviting, Artisanal, Energetic',
      logoBrief: 'Warm circular badge emblem featuring coffee bean & steam aesthetics paired with modern rounded typography.',
      packagingIdeas: ['Compostable PLA double-wall hot cups', 'Custom printed kraft takeaway bakery bags', 'Branded coffee bean pouches with aroma valve'],
      colorPalette: [
        { name: 'Espresso Roast Brown', hex: '#3C2A21', usage: 'Primary Brand Color' },
        { name: 'Golden Crema', hex: '#D4A373', usage: 'Accent Highlights & Buttons' },
        { name: 'Matcha Cream', hex: '#E9EDC9', usage: 'Secondary Badges' },
        { name: 'Warm Oat White', hex: '#FAEDCD', usage: 'Card Backgrounds' }
      ],
      socialMediaCalendar: [
        { day: 'Day 1', platform: 'Instagram', postTitle: 'Grand Opening Announcement', caption: `Fresh roasts are landing in ${profile.city}! Join us for free coffee on Day 1.` },
        { day: 'Day 3', platform: 'Instagram', postTitle: 'Barista Signature Pour', caption: `Meet our head barista and sample our signature cold brew concentrate.` },
        { day: 'Day 7', platform: 'Instagram', postTitle: 'Weekend Brunch Reveal', caption: `Pair your morning latte with our freshly baked butter croissants.` }
      ]
    };
  } else if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(text)) {
    fallbackKit = {
      brandName: profile.businessName,
      brandStory: `${profile.businessName} was engineered to eliminate workflow bottlenecks for modern teams. Built in ${profile.city}, our AI-native platform automates complex tasks so founders can focus on scaling.`,
      mission: `Empower hyper-growth teams with high-speed, intelligent automation software that works seamlessly.`,
      vision: `Become the global standard for enterprise workflow intelligence and automated business operations.`,
      taglines: ['Intelligence at Scale', 'Automate the Mundane, Scale the Extraordinary', 'Work Smarter, Faster'],
      toneOfVoice: 'Authoritative, Futuristic, Crisp, Data-Driven',
      logoBrief: 'Vector geometric node icon representing connectivity and speed, set in tech-forward sans-serif font.',
      packagingIdeas: ['Digital onboarding portal with custom domain', 'Welcome swag kit with branded mechanical keyboard keycaps & stickers'],
      colorPalette: [
        { name: 'Electric Cyan', hex: '#00F5D4', usage: 'Primary Tech Accent' },
        { name: 'Deep Space Indigo', hex: '#0F172A', usage: 'App Background & Sidebar' },
        { name: 'Violet Spark', hex: '#7B2CBF', usage: 'Gradient CTAs' },
        { name: 'Slate Gray', hex: '#64748B', usage: 'Secondary Subtext' }
      ],
      socialMediaCalendar: [
        { day: 'Day 1', platform: 'LinkedIn', postTitle: 'Product Announcement', caption: `Say goodbye to manual data entry. Presenting ${profile.businessName} — built for high-growth teams in ${profile.city}.` },
        { day: 'Day 3', platform: 'Twitter/X', postTitle: 'Feature Highlight Reel', caption: `How ${profile.businessName} cuts 12 hours of manual work down to 3 clicks. Check out the demo.` },
        { day: 'Day 7', platform: 'LinkedIn', postTitle: 'Beta Access Release', caption: `Early access is now open for the first 50 teams. Claim your free 30-day tier.` }
      ]
    };
  } else {
    fallbackKit = {
      brandName: profile.businessName,
      brandStory: `${profile.businessName} was established in ${profile.city} to deliver premium ${profile.businessType} solutions designed specifically for ${profile.targetAudience}.`,
      mission: `Deliver uncompromised quality, exceptional customer experience, and reliable service in ${profile.city}.`,
      vision: `Establish ${profile.businessName} as a top-tier market leader in ${profile.businessType} across India over the next 3 years.`,
      taglines: [`Designed for ${profile.targetAudience}`, 'Built with Purpose & Integrity', 'Excellence Delivered Every Time'],
      toneOfVoice: 'Authentic, Modern, Direct, Trustworthy',
      logoBrief: 'Clean geometric icon with modern sans-serif typography and clean balance.',
      packagingIdeas: ['Branded matte finish boxes', 'Custom printed thank-you cards with QR discount'],
      colorPalette: [
        { name: 'Brand Coral', hex: '#FF6B35', usage: 'Primary Accent & CTAs' },
        { name: 'Deep Navy', hex: '#1B2A4A', usage: 'Headings & Core Text' },
        { name: 'Emerald Green', hex: '#2EC4B6', usage: 'Trust Badges & Success States' }
      ],
      socialMediaCalendar: [
        { day: 'Day 1', platform: 'Instagram', postTitle: 'Official Launch', caption: `We are officially launching ${profile.businessName} in ${profile.city}! Follow us for launch specials.` },
        { day: 'Day 3', platform: 'Instagram', postTitle: 'Value Proposition', caption: `Why choose ${profile.businessName}? Quality ingredients and fast fulfillment.` },
        { day: 'Day 7', platform: 'Instagram', postTitle: 'Customer Showcase', caption: `First orders are shipping out! Thank you ${profile.city} for the overwhelming support.` }
      ]
    };
  }

  saveBrandingKit(fallbackKit);
  return fallbackKit;
}
