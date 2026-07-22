/**
 * AI Reasoning & Personalization Engine — Core Types
 */

export type AgentRole =
  | 'Finance'
  | 'Marketing'
  | 'Operations'
  | 'Customer'
  | 'Risk'
  | 'Growth'
  | 'Competition';

export type AIAdvisoryStyle =
  | 'Strategic Advisor'
  | 'Aggressive Growth Partner'
  | 'Conservative Consultant'
  | 'Creative Brand Partner';

export interface ExpertOpinion {
  agentRole: AgentRole;
  score: number; // 1 to 5 stars
  title: string;
  keyArgument: string;
  riskWarning?: string;
  recommendation: string;
}

export interface TradeOffItem {
  conflictingAgents: [AgentRole, AgentRole];
  conflictDescription: string;
  resolutionText: string;
}

export interface DebateResolution {
  id: string;
  questionPrompt: string;
  finalDecision: string;
  rationale: string;
  tradeOffs: TradeOffItem[];
  agentOpinions: ExpertOpinion[];
  confidenceScore: number; // 0 to 100
  assumptions: string[];
  aiStyle: AIAdvisoryStyle;
  timestamp: string;
}

export interface BusinessDNA {
  qualityFocus: number; // 0 to 100
  riskAppetite: number; // 0 to 100
  growthSpeed: number; // 0 to 100
  costSensitivity: number; // 0 to 100
  innovationLevel: number; // 0 to 100
  customerExperienceFocus: number; // 0 to 100
}
