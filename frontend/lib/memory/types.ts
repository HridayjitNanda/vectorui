/**
 * Vector Memory Engine (VME) — Core Types
 */

export type TimelineEventCategory =
  | 'system'
  | 'decision'
  | 'budget'
  | 'supplier'
  | 'strategy'
  | 'task'
  | 'milestone'
  | 'team';

export interface BusinessTimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  category: TimelineEventCategory;
  description: string;
  metadata?: Record<string, unknown>;
}

export interface DecisionMemoryRecord {
  id: string;
  decisionTitle: string;
  status: 'Accepted' | 'Rejected' | 'Dismissed';
  reason: string;
  date: string;
  impact: string;
  category: string;
}

export interface UserPreferencePattern {
  id: string;
  preferenceKey: string;
  label: string;
  description: string;
  confidenceScore: number; // 0 to 100
  inferredCount: number;
  status: 'Active' | 'Forgotten';
}

export interface BusinessJourneyStage {
  id: string;
  stageNumber: number;
  title: string;
  milestone: string;
  status: 'Completed' | 'Current' | 'Upcoming';
  targetWeek: string;
  keyDeliverables: string[];
}

export interface ConfidenceMetrics {
  knowledgeLevelScore: number; // 0 to 100%
  recommendationAccuracy: number; // 0 to 100%
  totalDecisionsTracked: number;
  confidenceTrend: 'Improving' | 'High' | 'Baseline';
  learningVelocity: string;
}

export interface WeeklyReviewReport {
  id: string;
  period: string; // e.g. "Week 1 (Oct 14 - Oct 20)"
  progressSummary: string;
  completedGoals: string[];
  pendingGoals: string[];
  newRisks: string[];
  newOpportunities: string[];
  healthScoreTrend: number;
  nextWeekFocus: string[];
}

export interface MonthlyProgressReport {
  id: string;
  monthName: string;
  decisionsMadeCount: number;
  tasksCompletedCount: number;
  budgetAllocatedFormatted: string;
  risksMitigatedCount: number;
  healthScoreDelta: string;
  topAchievements: string[];
}

export interface MemoryStore {
  timeline: BusinessTimelineEvent[];
  decisions: DecisionMemoryRecord[];
  preferences: UserPreferencePattern[];
  journeyStages: BusinessJourneyStage[];
  confidence: ConfidenceMetrics;
  weeklyReviews: WeeklyReviewReport[];
  monthlyReports: MonthlyProgressReport[];
}
