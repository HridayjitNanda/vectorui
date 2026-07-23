/**
 * Execution Hub & Investor Mode — Core Types
 */

export interface TodaysFocusAction {
  id: string;
  title: string;
  reason: string;
  priority: 'High' | 'Medium';
  estimatedTime: string;
  actionType: string;
  href: string;
}

export interface ProactiveAlert {
  id: string;
  type: 'risk' | 'opportunity' | 'financial';
  title: string;
  text: string;
  actionText: string;
  actionHref: string;
}

export interface PitchDeckSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  bullets: string[];
  keyMetric?: string;
}

export interface MarketSizingData {
  tamFormatted: string;
  samFormatted: string;
  somFormatted: string;
  tamReasoning: string;
  samReasoning: string;
  somReasoning: string;
}

export interface InvestorQuestionSim {
  id: string;
  category: 'Business Model' | 'Moat & Competition' | 'Financials' | 'Go-To-Market' | 'Team & Execution' | string;
  questionText: string;
  hintText: string;
  sampleAnswer: string;
}

export interface InvestorReadinessScore {
  overallScore: number; // 0 to 100
  businessModelScore: number;
  marketUnderstandingScore: number;
  financialPlanningScore: number;
  executionReadinessScore: number;
  competitivePositionScore: number;
  readinessLabel: 'Investment Ready' | 'Near Ready' | 'Early Stage' | string;
  improvementSteps: string[];
}
