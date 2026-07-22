/**
 * AI Co-Founder Architecture — Core Types
 */

import { NormalizedProfile, VDEReport } from '../vde/types';

export interface ActionLink {
  label: string;
  href: string; // e.g. '/workspace/budget'
  icon?: string;
}

export interface FollowUpOption {
  id: string;
  label: string;
  description?: string;
}

export interface CoFounderMessage {
  id: string;
  sender: 'user' | 'cofounder';
  text: string;
  timestamp: string;
  actions?: ActionLink[];
  followUpOptions?: FollowUpOption[];
  decisionCandidate?: {
    title: string;
    description: string;
    impact: string;
    cost: string;
    status?: 'accepted' | 'rejected' | 'pending';
  };
  insights?: string[];
}

export interface DecisionLogRecord {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  impact: string;
  cost: string;
  status: 'accepted' | 'rejected' | 'modified';
  reason?: string;
}

export interface ProactiveInsight {
  id: string;
  category: 'budget' | 'risk' | 'competition' | 'supplier' | 'roadmap';
  severity: 'high' | 'medium' | 'info';
  title: string;
  description: string;
  suggestedAction: ActionLink;
}

export interface MeetingAgendaItem {
  step: number;
  title: string;
  keyQuestion: string;
  aiNotes: string;
  actionRequired: string;
}

export interface StrategyMeetingState {
  currentStep: number;
  completed: boolean;
  agendaItems: MeetingAgendaItem[];
  meetingNotes?: string;
  date: string;
}

export interface WeeklyReviewData {
  generatedAt: string;
  progressSummary: string;
  strengths: string[];
  weaknesses: string[];
  missedOpportunities: string[];
  newOpportunities: string[];
  topRisks: string[];
  nextSteps: string[];
}

export interface CoFounderContextPayload {
  profile: NormalizedProfile;
  report?: VDEReport;
  activeDecisions: DecisionLogRecord[];
  conversationHistory: CoFounderMessage[];
}
