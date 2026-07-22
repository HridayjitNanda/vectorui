import { MemoryStore, UserPreferencePattern, BusinessJourneyStage } from './types';

const MEMORY_KEY = 'vector_vme_store_v1';

const INITIAL_JOURNEY: BusinessJourneyStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    title: 'Idea Validation & Market Definition',
    milestone: 'Business parameters & target market mapped',
    status: 'Completed',
    targetWeek: 'Week 1',
    keyDeliverables: ['GST registration', 'Competitor benchmarking', 'Target audience definition'],
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    title: 'Supplier Selection & Catalog Setup',
    milestone: 'Sample order placed & MOQ terms locked',
    status: 'Current',
    targetWeek: 'Week 2',
    keyDeliverables: ['Vendor inquiry emails sent', 'Sample quality check', 'Packaging design brief'],
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    title: 'Brand Development & Platform Setup',
    milestone: 'Shopify storefront & waitlist page live',
    status: 'Upcoming',
    targetWeek: 'Week 3',
    keyDeliverables: ['Brand identity kit', 'Storefront UI launch', 'Payment gateway API integration'],
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    title: 'Pre-Launch Marketing & Influencer Seeding',
    milestone: '500+ waitlist signups collected',
    status: 'Upcoming',
    targetWeek: 'Week 4',
    keyDeliverables: ['Teaser campaign', 'Creator seeding packages', 'Email flows configured'],
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    title: 'Commercial Launch & Paid Scaling',
    milestone: 'Checkout active & first 100 orders fulfilled',
    status: 'Upcoming',
    targetWeek: 'Week 5',
    keyDeliverables: ['Paid ads activation', 'Customer review collection', 'Inventory restocking trigger'],
  },
];

const INITIAL_PREFERENCES: UserPreferencePattern[] = [
  {
    id: 'pref-1',
    preferenceKey: 'quality_over_cost',
    label: 'Prefers Premium Quality Over Low Cost',
    description: 'Consistently selects verified suppliers and high-grade packaging over low-tier budget options.',
    confidenceScore: 92,
    inferredCount: 5,
    status: 'Active',
  },
  {
    id: 'pref-2',
    preferenceKey: 'digital_marketing_focus',
    label: 'Prefers Performance Digital Marketing',
    description: 'Prioritizes Meta ads, influencer seeding, and D2C online channels over traditional print/offline ads.',
    confidenceScore: 88,
    inferredCount: 4,
    status: 'Active',
  },
  {
    id: 'pref-3',
    preferenceKey: 'lean_capital_reserves',
    label: 'Maintains 15% Capital Emergency Buffer',
    description: 'Ensures minimum 15% unallocated budget reserve for operational liquidity.',
    confidenceScore: 85,
    inferredCount: 3,
    status: 'Active',
  },
];

export function loadMemoryStore(): MemoryStore {
  if (typeof window === 'undefined') {
    return {
      timeline: [],
      decisions: [],
      preferences: INITIAL_PREFERENCES,
      journeyStages: INITIAL_JOURNEY,
      confidence: {
        knowledgeLevelScore: 84,
        recommendationAccuracy: 91,
        totalDecisionsTracked: 8,
        confidenceTrend: 'Improving',
        learningVelocity: 'Fast (+12% this week)',
      },
      weeklyReviews: [],
      monthlyReports: [],
    };
  }

  try {
    const stored = localStorage.getItem(MEMORY_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        timeline: parsed.timeline || [],
        decisions: parsed.decisions || [],
        preferences: parsed.preferences || INITIAL_PREFERENCES,
        journeyStages: parsed.journeyStages || INITIAL_JOURNEY,
        confidence: parsed.confidence || {
          knowledgeLevelScore: 84,
          recommendationAccuracy: 91,
          totalDecisionsTracked: 8,
          confidenceTrend: 'Improving',
          learningVelocity: 'Fast (+12% this week)',
        },
        weeklyReviews: parsed.weeklyReviews || [],
        monthlyReports: parsed.monthlyReports || [],
      };
    }
  } catch { /* ignore */ }

  const defaultStore: MemoryStore = {
    timeline: [
      {
        id: 't-1',
        timestamp: 'Just now',
        title: 'Business Workspace Initialized',
        category: 'system',
        description: 'VME Memory Engine connected to workspace context.',
      },
      {
        id: 't-2',
        timestamp: '2 hours ago',
        title: 'Adopted Balanced Strategy Path',
        category: 'decision',
        description: 'User accepted Balanced Strategy recommendation prioritizing steady growth.',
      },
    ],
    decisions: [
      {
        id: 'dec-1',
        decisionTitle: 'Adopt Balanced Growth Strategy Path',
        status: 'Accepted',
        reason: 'Optimal risk-to-reward ratio for initial launch',
        date: 'Today',
        impact: 'High (+15 Readiness Score)',
        category: 'Strategy',
      },
      {
        id: 'dec-2',
        decisionTitle: 'Prioritize Online Storefront First',
        status: 'Accepted',
        reason: 'Lower upfront capital requirement',
        date: 'Yesterday',
        impact: 'High (Saves ₹1,20,000 upfront rent)',
        category: 'Operations',
      },
    ],
    preferences: INITIAL_PREFERENCES,
    journeyStages: INITIAL_JOURNEY,
    confidence: {
      knowledgeLevelScore: 84,
      recommendationAccuracy: 91,
      totalDecisionsTracked: 8,
      confidenceTrend: 'Improving',
      learningVelocity: 'Fast (+12% this week)',
    },
    weeklyReviews: [],
    monthlyReports: [],
  };

  saveMemoryStore(defaultStore);
  return defaultStore;
}

export function saveMemoryStore(store: MemoryStore): void {
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(store));
  } catch { /* ignore */ }
}
