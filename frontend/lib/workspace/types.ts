import type { BusinessReportData } from '@/lib/results/reportGenerator';
import type { BusinessProfile } from '@/lib/ai/types';

export interface DecisionEntry {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'created' | 'budget' | 'audience' | 'location' | 'strategy' | 'supplier' | 'general';
}

export interface WorkspaceItem {
  id: string;
  name: string;
  industry: string;
  location: string;
  budget: string;
  goals: string;
  healthScore: number;
  progress: number;
  lastOpened: string;
  createdAt: string;
  report: BusinessReportData;
  profile: BusinessProfile;
  decisions: DecisionEntry[];
}

export interface UserAuth {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider?: string;
}
