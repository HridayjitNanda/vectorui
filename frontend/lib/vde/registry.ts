import { ModuleKey } from './types';

/**
 * Dependency Graph (VDE DAG)
 * Maps normalized profile fields to affected VDE reasoning modules.
 */
export const MODULE_DEPENDENCIES: Record<string, ModuleKey[]> = {
  // Budget changes
  budgetValue: [
    'budgetOptimizer',
    'supplierIntel',
    'launchPlanner',
    'riskAnalyzer',
    'alternativeStrategies',
    'businessHealthScore',
  ],
  budgetFormatted: [
    'budgetOptimizer',
    'supplierIntel',
    'launchPlanner',
    'riskAnalyzer',
    'alternativeStrategies',
    'businessHealthScore',
  ],
  fundingSource: ['budgetOptimizer', 'riskAnalyzer', 'businessHealthScore'],

  // Location / City changes
  city: [
    'locationIntel',
    'competitionIntel',
    'marketIntel',
    'supplierIntel',
    'riskAnalyzer',
  ],
  location: [
    'locationIntel',
    'competitionIntel',
    'marketIntel',
    'supplierIntel',
    'riskAnalyzer',
  ],

  // Target audience & market changes
  targetAudience: [
    'marketIntel',
    'competitionIntel',
    'growthPlanner',
    'expertRecommendation',
  ],
  industry: [
    'businessSummary',
    'marketIntel',
    'supplierIntel',
    'competitionIntel',
    'riskAnalyzer',
    'businessHealthScore',
  ],

  // Business Model & Channel
  isOnline: [
    'businessSummary',
    'locationIntel',
    'budgetOptimizer',
    'launchPlanner',
    'alternativeStrategies',
  ],
  businessModel: [
    'businessSummary',
    'budgetOptimizer',
    'growthPlanner',
    'alternativeStrategies',
  ],

  // Timeline & Experience
  timeline: ['launchPlanner', 'budgetOptimizer', 'businessHealthScore'],
  experienceLevel: ['riskAnalyzer', 'expertRecommendation', 'businessHealthScore'],

  // Goals & Appetite
  growthGoal: ['growthPlanner', 'budgetOptimizer', 'alternativeStrategies', 'businessHealthScore'],
  riskAppetite: ['riskAnalyzer', 'alternativeStrategies', 'businessHealthScore'],
};

/**
 * Returns list of modules affected when specific profile parameters are edited.
 */
export function getAffectedModulesForFields(changedFields: string[]): ModuleKey[] {
  const affectedSet = new Set<ModuleKey>();

  for (const field of changedFields) {
    const modules = MODULE_DEPENDENCIES[field];
    if (modules) {
      modules.forEach((m) => affectedSet.add(m));
    } else {
      // Fallback for unexpected parameter: recalculate core summary & recommendation
      affectedSet.add('businessSummary');
      affectedSet.add('expertRecommendation');
    }
  }

  return Array.from(affectedSet);
}

/**
 * All 12 module keys in execution order
 */
export const ALL_VDE_MODULES: ModuleKey[] = [
  'businessSummary',
  'marketIntel',
  'locationIntel',
  'supplierIntel',
  'budgetOptimizer',
  'competitionIntel',
  'riskAnalyzer',
  'launchPlanner',
  'growthPlanner',
  'alternativeStrategies',
  'expertRecommendation',
  'businessHealthScore',
];
