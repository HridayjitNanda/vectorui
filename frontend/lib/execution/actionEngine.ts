import { AIActionItem, ActionStatus } from './types';

const ACTIONS_KEY = 'vector_execution_actions_v1';

export function loadActionItems(): AIActionItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(ACTIONS_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }

  return [
    {
      id: 'act-1',
      title: 'Generate 5-Page Executive Business Plan',
      description: 'Synthesize business profile, market demand, and capital allocation into a formal bankable PDF document.',
      category: 'document',
      priority: 'High',
      estimatedTime: '15 sec',
      impact: 'Critical for Funding & Bank Registration',
      difficulty: 'Easy',
      status: 'Pending',
      actionType: 'Generate',
    },
    {
      id: 'act-2',
      title: 'Draft Vendor Procurement Email',
      description: 'Draft professional supplier inquiry with exact MOQ, sample order requests, and city shipping timelines.',
      category: 'email',
      priority: 'High',
      estimatedTime: '10 sec',
      impact: 'Accelerates Supply Chain by 7 Days',
      difficulty: 'Easy',
      status: 'Pending',
      actionType: 'Generate',
    },
    {
      id: 'act-3',
      title: 'Generate Brand Identity & Taglines',
      description: 'Create brand story, mission, color palette guidelines, and 30-day social media launch calendar.',
      category: 'branding',
      priority: 'Medium',
      estimatedTime: '20 sec',
      impact: 'Drives Launch Conversion Rate',
      difficulty: 'Easy',
      status: 'Pending',
      actionType: 'Generate',
    },
    {
      id: 'act-4',
      title: 'Generate 10-Slide Investor Pitch Deck Outline',
      description: 'Outline market opportunity, unit economics, launch timeline, and funding requirements.',
      category: 'document',
      priority: 'Medium',
      estimatedTime: '15 sec',
      impact: 'Prepares Seed Funding Pitch',
      difficulty: 'Moderate',
      status: 'Pending',
      actionType: 'Generate',
    },
    {
      id: 'act-5',
      title: 'Create Standard Non-Disclosure Agreement (NDA)',
      description: 'Generate legal NDA template for contract manufacturers and initial supplier negotiations.',
      category: 'legal',
      priority: 'Low',
      estimatedTime: '5 sec',
      impact: 'Protects Trade Secrets & Catalog Designs',
      difficulty: 'Easy',
      status: 'Pending',
      actionType: 'Generate',
    },
  ];
}

export function saveActionItems(actions: AIActionItem[]): void {
  try {
    localStorage.setItem(ACTIONS_KEY, JSON.stringify(actions));
  } catch { /* ignore */ }
}

export function updateActionStatus(actionId: string, status: ActionStatus, artifact?: string): AIActionItem[] {
  const current = loadActionItems();
  const updated = current.map((a) => (a.id === actionId ? { ...a, status, resultArtifact: artifact || a.resultArtifact } : a));
  saveActionItems(updated);
  return updated;
}
