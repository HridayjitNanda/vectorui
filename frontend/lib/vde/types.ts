/**
 * Vector Decision Engine (VDE) — Core Type Definitions
 */

export type ModuleKey =
  | 'businessSummary'
  | 'marketIntel'
  | 'locationIntel'
  | 'supplierIntel'
  | 'budgetOptimizer'
  | 'competitionIntel'
  | 'riskAnalyzer'
  | 'launchPlanner'
  | 'growthPlanner'
  | 'alternativeStrategies'
  | 'expertRecommendation'
  | 'businessHealthScore';

export interface NormalizedProfile {
  businessName: string;
  businessType: string;
  industry: string;
  budgetValue: number;
  budgetFormatted: string;
  targetAudience: string;
  city: string;
  isOnline: boolean;
  businessModel: string;
  timeline: string;
  experienceLevel: string;
  fundingSource: string;
  growthGoal: string;
  manufacturingType: string;
  marketingGoals: string[];
  riskAppetite: 'Low' | 'Medium' | 'High';
  expansionGoals: string;
  rawAnswers: Record<string, string>;
}

export interface DecisionObject {
  title: string;
  why: string;
  expectedImpact: string;
  estimatedRisk: string;
  estimatedCost: string;
}

export interface StrategyAlternative {
  name: string;
  pros: string[];
  cons: string[];
  tradeoffs: string;
  bestFor: string;
  budgetDiff?: string;
  riskDiff?: string;
  expectedOutcome?: string;
}

export interface ConfidenceRating {
  score: number; // 0 - 100
  level: 'High' | 'Medium' | 'Low';
  reason: string;
}

export interface VDEModuleResult<T> {
  moduleKey: ModuleKey;
  title: string;
  summary: string;
  data: T;
  reasoning: string;
  confidence: ConfidenceRating;
  assumptions: string[];
  dependencies: string[];
  decisions: DecisionObject[];
  alternatives?: StrategyAlternative[];
  insights: string[];
  sources?: string[];
  executionTimeMs: number;
  status: 'success' | 'fallback' | 'error';
}

export interface VDEReport {
  profile: NormalizedProfile;
  generatedAt: string;
  executionMode: 'full' | 'partial_recompute';
  recomputedModules?: ModuleKey[];
  healthScore: VDEModuleResult<HealthScoreData>;
  summary: VDEModuleResult<BusinessSummaryData>;
  marketIntel: VDEModuleResult<MarketIntelData>;
  locationIntel: VDEModuleResult<LocationIntelData>;
  supplierIntel: VDEModuleResult<SupplierIntelData>;
  budgetOptimizer: VDEModuleResult<BudgetOptimizerData>;
  competitionIntel: VDEModuleResult<CompetitionIntelData>;
  riskAnalyzer: VDEModuleResult<RiskAnalyzerData>;
  launchPlanner: VDEModuleResult<LaunchPlannerData>;
  growthPlanner: VDEModuleResult<GrowthPlannerData>;
  alternativeStrategies: VDEModuleResult<AlternativeStrategiesData>;
  expertRecommendation: VDEModuleResult<ExpertRecommendationData>;
}

/* ── Data Payloads per Module ── */

export interface BusinessSummaryData {
  goal: string;
  targetAudience: string;
  businessModel: string;
  launchTimeline: string;
  priority: string;
  usp: string;
}

export interface MarketIntelData {
  demandScore: number;
  growthTrend: string;
  marketSaturation: 'Low' | 'Medium' | 'High';
  targetCustomerSize: string;
  industryOutlook: string;
  opportunityScore: string;
}

export interface LocationIntelData {
  isOffline: boolean;
  offlineAreas?: Array<{
    name: string;
    avgRent: string;
    footfall: string;
    nearbyCustomers: string;
    competition: string;
    accessibility: string;
    reason: string;
  }>;
  onlineZones?: {
    recommendedWarehouse: string;
    fulfillmentCenters: string[];
    shippingZones: string[];
    targetCities: string[];
  };
  reasoning?: string;
}

export interface SupplierItem {
  id: string;
  name: string;
  category: string;
  location: string;
  moq: string;
  qualityRating: number;
  estimatedCost: string;
  shippingTime: string;
  icon: string;
}

export type SupplierIntelData = SupplierItem[];

export interface BudgetItem {
  category: string;
  percentage: number;
  amount: string;
  description: string;
  color: string;
}

export interface BudgetOptimizerData {
  items: BudgetItem[];
  totalBudgetFormatted: string;
  suggestedImprovements: string[];
}

export interface CompetitorProfile {
  name: string;
  rating: number;
  strengths: string[];
  weaknesses: string[];
  complaints: string;
  expectations: string;
}

export interface CompetitionIntelData {
  competitors: CompetitorProfile[];
  biggestOpportunity: string;
}

export interface RiskItem {
  category: string;
  level: 'High' | 'Medium' | 'Low';
  probability: string;
  prevention: string;
}

export type RiskAnalyzerData = RiskItem[];

export interface RoadmapMilestone {
  week: string;
  title: string;
  milestone: string;
  tasks: string[];
}

export type LaunchPlannerData = RoadmapMilestone[];

export interface GrowthMilestone {
  phase: string;
  targetMetric: string;
  actionItems: string[];
  estimatedTimeframe: string;
}

export interface GrowthPlannerData {
  primaryChannel: string;
  milestones: GrowthMilestone[];
  scalabilityRating: string;
}

export type AlternativeStrategiesData = StrategyAlternative[];

export interface ExpertRecommendationData {
  headline: string;
  advice: string;
  keyDirectives: string[];
  actionPlan: string[];
}

export interface HealthScoreData {
  overallScore: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  breakdown: {
    marketReadiness: number;
    financialFeasibility: number;
    riskMitigation: number;
    operationalClarity: number;
  };
  keyWeaknessesToImprove: string[];
}

export interface ChangeLogEntry {
  id: string;
  timestamp: string;
  field: string;
  oldValue: string;
  newValue: string;
  affectedModules: ModuleKey[];
  summary: string;
}
