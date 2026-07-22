import { AnswerMap } from '@/types/interview';

/* ── Standardized Business Profile Object ───────────────────── */
export interface BusinessProfile {
  rawBusinessType: string;
  industryCategory: string;
  budgetValue: number; // 0 to 10 scale index
  budgetFormatted: string;
  targetAudience: string;
  location: string;
  launchDate: string;
  businessModel: string;
  isOnline: boolean;
  experienceLevel: string;
  primaryPriority: string;
  growthGoal: string;
  manufacturingPreference?: string;
  riskTolerance?: 'Conservative' | 'Moderate' | 'Aggressive';
  marketingPreference?: string[];
  rawAnswers: AnswerMap;
}

/* ── Reasoning Engine Wrapper ───────────────────────────────── */
export interface Reasoned<T> {
  data: T;
  reasoning: string;
  confidenceScore: number; // 0 to 100
  assumptions: string[];
}

/* ── Agent Key Names ────────────────────────────────────────── */
export type AgentKey =
  | 'summary'
  | 'marketResearch'
  | 'locationIntel'
  | 'suppliers'
  | 'budgetAllocation'
  | 'competition'
  | 'riskAssessment'
  | 'roadmap'
  | 'recommendations'
  | 'ifIWereYou'
  | 'alternatives';

/* ── Version & Diff Tracking ───────────────────────────────── */
export interface VersionDiff {
  changedFields: string[];
  affectedAgents: AgentKey[];
  summary: string;
  details: Array<{
    field: string;
    oldValue: string;
    newValue: string;
    impactDescription: string;
  }>;
}

export interface ReportVersion {
  versionId: string;
  versionNumber: number;
  timestamp: string;
  trigger: 'initial' | 'edit' | 'what-if';
  changedFields: string[];
  diff?: VersionDiff;
  profile: BusinessProfile;
  reportData: unknown; // Full BusinessReportData
}

/* ── Export Formats ─────────────────────────────────────────── */
export interface PDFExportData {
  title: string;
  generatedAt: string;
  profile: BusinessProfile;
  sections: Array<{
    title: string;
    summary: string;
    details: unknown;
  }>;
}

export interface PresentationSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  bullets: string[];
  keyTakeaway: string;
}

export interface PresentationExportData {
  deckTitle: string;
  subtitle: string;
  slides: PresentationSlide[];
}
