import {
  NormalizedProfile,
  VDEReport,
  ModuleKey,
} from './types';
import { getAffectedModulesForFields } from './registry';

// Import all 12 reasoning modules
import { runBusinessSummaryModule } from './modules/businessSummaryModule';
import { runMarketIntelModule } from './modules/marketIntelModule';
import { runLocationIntelModule } from './modules/locationIntelModule';
import { runSupplierIntelModule } from './modules/supplierIntelModule';
import { runBudgetOptimizerModule } from './modules/budgetOptimizerModule';
import { runCompetitionIntelModule } from './modules/competitionIntelModule';
import { runRiskAnalyzerModule } from './modules/riskAnalyzerModule';
import { runLaunchPlannerModule } from './modules/launchPlannerModule';
import { runGrowthPlannerModule } from './modules/growthPlannerModule';
import { runAlternativeStrategiesModule } from './modules/alternativeStrategiesModule';
import { runExpertRecommendationModule } from './modules/expertRecommendationModule';
import { runBusinessHealthScoreModule } from './modules/businessHealthScoreModule';

import { parseIndianBudget, formatIndianCurrency } from '../utils/budgetUtils';

/**
 * Transforms raw interview answers into a normalized Business Profile object.
 */
export function normalizeProfile(
  businessType: string,
  answers: Record<string, string>
): NormalizedProfile {
  const rawBudget = answers.budgetValue !== undefined ? answers.budgetValue : answers.budgetFormatted || answers.budget;
  const budgetValue = parseIndianBudget(rawBudget);
  const budgetFormatted = formatIndianCurrency(budgetValue);

  const city = answers.city || answers.location || 'Chandigarh';
  const targetAudience = answers.targetAudience || answers.target_customers || 'Young Urban Professionals';
  const isOnline = answers.isOnline !== undefined ? String(answers.isOnline) === 'true' : true;
  const rawTimeline = answers.launch_date || answers.mvp_timeline || answers.timeline || answers.launchDate || '1-3-months';
  const timeline = rawTimeline;
  const riskAppetite = (answers.riskAppetite as 'Low' | 'Medium' | 'High') || 'Medium';

  return {
    businessName: answers.businessName || businessType,
    businessType,
    industry: answers.industry || businessType,
    budgetValue,
    budgetFormatted,
    targetAudience,
    city,
    isOnline,
    businessModel: answers.businessModel || (isOnline ? 'Direct-to-Consumer (D2C) E-Commerce' : 'Retail Storefront & Local Direct Sales'),
    timeline,
    experienceLevel: answers.experienceLevel || 'Intermediate',
    fundingSource: answers.fundingSource || 'Self-funded / Bootstrapped',
    growthGoal: answers.growthGoal || 'Market Leadership & Regional Expansion',
    manufacturingType: answers.manufacturingType || 'Domestic Contract Manufacturer',
    marketingGoals: answers.marketingGoals ? [answers.marketingGoals] : ['Social Media Commerce', 'Local Influencer Seeding'],
    riskAppetite,
    expansionGoals: answers.expansionGoals || 'Pan-India Distribution in 12 Months',
    rawAnswers: answers,
  };
}

/**
 * Vector Decision Engine (VDE) — Full Execution Pipeline
 * Runs all 12 specialized reasoning modules concurrently via Promise.allSettled()
 */
export async function executeVDEPipeline(profile: NormalizedProfile): Promise<VDEReport> {
  console.log(`[VDE Pipeline] Initializing 12 reasoning modules for ${profile.businessName} (${profile.city})...`);
  const startTime = Date.now();

  const [
    summary,
    marketIntel,
    locationIntel,
    supplierIntel,
    budgetOptimizer,
    competitionIntel,
    riskAnalyzer,
    launchPlanner,
    growthPlanner,
    alternativeStrategies,
    expertRecommendation,
    healthScore,
  ] = await Promise.all([
    runBusinessSummaryModule(profile),
    runMarketIntelModule(profile),
    runLocationIntelModule(profile),
    runSupplierIntelModule(profile),
    runBudgetOptimizerModule(profile),
    runCompetitionIntelModule(profile),
    runRiskAnalyzerModule(profile),
    runLaunchPlannerModule(profile),
    runGrowthPlannerModule(profile),
    runAlternativeStrategiesModule(profile),
    runExpertRecommendationModule(profile),
    runBusinessHealthScoreModule(profile),
  ]);

  console.log(`[VDE Pipeline] Executed 12 modules in ${Date.now() - startTime}ms.`);

  return {
    profile,
    generatedAt: new Date().toISOString(),
    executionMode: 'full',
    healthScore,
    summary,
    marketIntel,
    locationIntel,
    supplierIntel,
    budgetOptimizer,
    competitionIntel,
    riskAnalyzer,
    launchPlanner,
    growthPlanner,
    alternativeStrategies,
    expertRecommendation,
  };
}

/**
 * Smart Recomputation Engine
 * Accepts an existing VDEReport and changed fields, looks up affected modules in DAG, and executes ONLY affected modules.
 */
export async function recomputeVDEPipeline(
  existingReport: VDEReport,
  newProfile: NormalizedProfile,
  changedFields: string[]
): Promise<VDEReport> {
  const affectedModules = getAffectedModulesForFields(changedFields);
  console.log(`[VDE Smart Recompute] Fields changed: [${changedFields.join(', ')}]. Recomputing ${affectedModules.length} affected modules:`, affectedModules);

  const tasks: Partial<Record<ModuleKey, Promise<unknown>>> = {};

  if (affectedModules.includes('businessSummary')) tasks.businessSummary = runBusinessSummaryModule(newProfile);
  if (affectedModules.includes('marketIntel')) tasks.marketIntel = runMarketIntelModule(newProfile);
  if (affectedModules.includes('locationIntel')) tasks.locationIntel = runLocationIntelModule(newProfile);
  if (affectedModules.includes('supplierIntel')) tasks.supplierIntel = runSupplierIntelModule(newProfile);
  if (affectedModules.includes('budgetOptimizer')) tasks.budgetOptimizer = runBudgetOptimizerModule(newProfile);
  if (affectedModules.includes('competitionIntel')) tasks.competitionIntel = runCompetitionIntelModule(newProfile);
  if (affectedModules.includes('riskAnalyzer')) tasks.riskAnalyzer = runRiskAnalyzerModule(newProfile);
  if (affectedModules.includes('launchPlanner')) tasks.launchPlanner = runLaunchPlannerModule(newProfile);
  if (affectedModules.includes('growthPlanner')) tasks.growthPlanner = runGrowthPlannerModule(newProfile);
  if (affectedModules.includes('alternativeStrategies')) tasks.alternativeStrategies = runAlternativeStrategiesModule(newProfile);
  if (affectedModules.includes('expertRecommendation')) tasks.expertRecommendation = runExpertRecommendationModule(newProfile);
  if (affectedModules.includes('businessHealthScore')) tasks.businessHealthScore = runBusinessHealthScoreModule(newProfile);

  const results: Partial<Record<ModuleKey, unknown>> = {};
  for (const [key, promise] of Object.entries(tasks)) {
    results[key as ModuleKey] = await promise;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const res = (k: ModuleKey) => results[k] as any;

  return {
    ...existingReport,
    profile: newProfile,
    executionMode: 'partial_recompute',
    recomputedModules: affectedModules,

    summary: res('businessSummary') || existingReport.summary,
    marketIntel: res('marketIntel') || existingReport.marketIntel,
    locationIntel: res('locationIntel') || existingReport.locationIntel,
    supplierIntel: res('supplierIntel') || existingReport.supplierIntel,
    budgetOptimizer: res('budgetOptimizer') || existingReport.budgetOptimizer,
    competitionIntel: res('competitionIntel') || existingReport.competitionIntel,
    riskAnalyzer: res('riskAnalyzer') || existingReport.riskAnalyzer,
    launchPlanner: res('launchPlanner') || existingReport.launchPlanner,
    growthPlanner: res('growthPlanner') || existingReport.growthPlanner,
    alternativeStrategies: res('alternativeStrategies') || existingReport.alternativeStrategies,
    expertRecommendation: res('expertRecommendation') || existingReport.expertRecommendation,
    healthScore: res('businessHealthScore') || existingReport.healthScore,
  };
}
