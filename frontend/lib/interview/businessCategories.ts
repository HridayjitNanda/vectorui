import type { BusinessCategory } from '@/types/interview';

const categoryKeywords: Record<Exclude<BusinessCategory, 'generic'>, string[]> = {
  fashion: [
    'clothing', 'fashion', 'apparel', 'brand', 'clothes', 'wear', 'garment',
    'textile', 'boutique', 'dress', 'shirt', 'jeans', 'shoes', 'accessories',
    'jewelry', 'jewellery', 'handbag', 'bag', 'streetwear', 'ethnic', 'kurta',
    'saree', 'lehenga', 'kurti', 't-shirt', 'tshirt', 'footwear',
  ],
  food: [
    'cafe', 'coffee', 'restaurant', 'bakery', 'food', 'catering', 'kitchen',
    'tiffin', 'cloud kitchen', 'fast food', 'pizza', 'biryani', 'dhaba',
    'hotel', 'canteen', 'sweet shop', 'ice cream', 'dessert', 'juice', 'tea',
    'chai', 'snack', 'meal', 'lunch', 'dinner', 'breakfast', 'patisserie',
    'bake', 'cook', 'cuisine', 'eatery', 'diner', 'bistro',
  ],
  fitness: [
    'gym', 'fitness', 'yoga', 'pilates', 'crossfit', 'sports', 'health',
    'wellness', 'workout', 'training', 'studio', 'martial arts', 'dance',
    'zumba', 'aerobics', 'boxing', 'mma', 'karate', 'swimming',
  ],
  tech: [
    'startup', 'saas', 'app', 'software', 'tech', 'technology', 'platform',
    'ai', 'ml', 'data', 'fintech', 'edtech', 'healthtech', 'mobile app',
    'web app', 'tool', 'solution', 'product', 'digital', 'automation',
    'blockchain', 'api', 'marketplace', 'b2b', 'b2c',
  ],
  beauty: [
    'salon', 'spa', 'beauty', 'hair', 'nail', 'makeup', 'cosmetics',
    'skincare', 'barber', 'barbershop', 'grooming', 'aesthetics', 'parlour',
    'parlor', 'waxing', 'threading', 'bridal', 'tattoo',
  ],
  education: [
    'coaching', 'tutoring', 'education', 'school', 'institute', 'academy',
    'training', 'course', 'classes', 'teaching', 'mentor', 'workshop',
    'skill', 'learning', 'tuition', 'upsc', 'jee', 'neet', 'ielts',
    'certification', 'edtech',
  ],
  retail: [
    'store', 'shop', 'retail', 'ecommerce', 'e-commerce', 'online store',
    'selling', 'product', 'merchandise', 'inventory', 'dropshipping', 'amazon',
    'flipkart', 'grocery', 'supermarket', 'pharmacy', 'hardware',
    'stationery', 'books', 'electronics',
  ],
  service: [
    'agency', 'marketing', 'consulting', 'consultant', 'service', 'freelance',
    'design', 'photography', 'video', 'event', 'wedding', 'cleaning', 'repair',
    'maintenance', 'logistics', 'delivery', 'hr', 'legal', 'accounting',
    'digital marketing', 'seo', 'social media', 'content', 'pr', 'branding',
  ],
  realestate: [
    'real estate', 'property', 'realty', 'builder', 'developer', 'broker',
    'housing', 'apartment', 'villa', 'plot', 'land', 'rental', 'pg',
    'hostel', 'commercial', 'office space', 'real-estate',
  ],
};

export function detectBusinessCategory(input: string): BusinessCategory {
  const lower = input.toLowerCase().trim();

  for (const [category, keywords] of Object.entries(categoryKeywords) as [BusinessCategory, string[]][]) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category;
    }
  }

  return 'generic';
}

export const BUSINESS_EXAMPLES = [
  { label: 'Clothing Brand', emoji: '👕' },
  { label: 'Cafe', emoji: '☕' },
  { label: 'Restaurant', emoji: '🍽️' },
  { label: 'Gym', emoji: '🏋️' },
  { label: 'Bakery', emoji: '🥐' },
  { label: 'SaaS Startup', emoji: '💻' },
  { label: 'Salon', emoji: '💇' },
  { label: 'Coaching Center', emoji: '📚' },
  { label: 'Online Store', emoji: '🛒' },
  { label: 'Real Estate Agency', emoji: '🏠' },
  { label: 'Digital Marketing Agency', emoji: '📱' },
  { label: 'Yoga Studio', emoji: '🧘' },
];
