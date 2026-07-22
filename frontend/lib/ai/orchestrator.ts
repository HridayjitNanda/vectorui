import { BusinessProfile, AgentKey } from './types';
import { getAffectedAgents } from './dependencyEngine';

// Import all specialized AI Agents
import { runSummaryAgent } from './agents/summaryAgent';
import { runMarketResearchAgent } from './agents/marketResearchAgent';
import { runLocationIntelAgent } from './agents/locationIntelAgent';
import { runSuppliersAgent } from './agents/suppliersAgent';
import { runBudgetAllocationAgent } from './agents/budgetAllocationAgent';
import { runCompetitionAgent } from './agents/competitionAgent';
import { runRiskAssessmentAgent } from './agents/riskAssessmentAgent';
import { runRoadmapAgent } from './agents/roadmapAgent';
import { runRecommendationsAgent } from './agents/recommendationsAgent';
import { runIfIWereYouAgent } from './agents/ifIWereYouAgent';
import { runAlternativesAgent } from './agents/alternativesAgent';

import type { BusinessReportData } from '@/lib/results/reportGenerator';

export async function generateFullReport(profile: BusinessProfile): Promise<BusinessReportData> {
  // Execute all 11 specialized agents in parallel
  const [
    summaryRes,
    marketRes,
    locationRes,
    suppliersRes,
    budgetRes,
    competitionRes,
    riskRes,
    roadmapRes,
    recommendationsRes,
    ifIWereYouRes,
    alternativesRes,
  ] = await Promise.all([
    runSummaryAgent(profile),
    runMarketResearchAgent(profile),
    runLocationIntelAgent(profile),
    runSuppliersAgent(profile),
    runBudgetAllocationAgent(profile),
    runCompetitionAgent(profile),
    runRiskAssessmentAgent(profile),
    runRoadmapAgent(profile),
    runRecommendationsAgent(profile),
    runIfIWereYouAgent(profile),
    runAlternativesAgent(profile),
  ]);

  return {
    businessName: profile.rawBusinessType,
    businessType: profile.rawBusinessType,
    category: profile.industryCategory,
    location: profile.location,
    budgetFormatted: profile.budgetFormatted,
    budgetValue: profile.budgetValue,
    readinessScore: Math.round((summaryRes.confidenceScore + marketRes.confidenceScore + budgetRes.confidenceScore) / 3),
    isOnline: profile.isOnline,

    summary: {
      ...summaryRes.data,
      reasoning: summaryRes.reasoning,
    },
    marketResearch: {
      ...marketRes.data,
      reasoning: marketRes.reasoning,
    },
    locationIntel: {
      ...locationRes.data,
      reasoning: locationRes.reasoning,
    },
    suppliers: suppliersRes.data,
    budgetItems: budgetRes.data,
    budgetReasoning: budgetRes.reasoning,
    competition: {
      ...competitionRes.data,
      reasoning: competitionRes.reasoning,
    },
    risks: riskRes.data,
    roadmap: roadmapRes.data,
    recommendations: recommendationsRes.data,
    ifIWereYou: ifIWereYouRes.data,
    alternatives: alternativesRes.data,
  };
}

export async function regeneratePartialReport(
  existingReport: BusinessReportData,
  profile: BusinessProfile,
  changedFields: string[]
): Promise<BusinessReportData> {
  const affectedAgents = getAffectedAgents(changedFields);

  // Prepare promises only for affected agents
  const tasks: Partial<Record<AgentKey, Promise<unknown>>> = {};

  if (affectedAgents.includes('summary')) tasks.summary = runSummaryAgent(profile);
  if (affectedAgents.includes('marketResearch')) tasks.marketResearch = runMarketResearchAgent(profile);
  if (affectedAgents.includes('locationIntel')) tasks.locationIntel = runLocationIntelAgent(profile);
  if (affectedAgents.includes('suppliers')) tasks.suppliers = runSuppliersAgent(profile);
  if (affectedAgents.includes('budgetAllocation')) tasks.budgetAllocation = runBudgetAllocationAgent(profile);
  if (affectedAgents.includes('competition')) tasks.competition = runCompetitionAgent(profile);
  if (affectedAgents.includes('riskAssessment')) tasks.riskAssessment = runRiskAssessmentAgent(profile);
  if (affectedAgents.includes('roadmap')) tasks.roadmap = runRoadmapAgent(profile);
  if (affectedAgents.includes('recommendations')) tasks.recommendations = runRecommendationsAgent(profile);
  if (affectedAgents.includes('ifIWereYou')) tasks.ifIWereYou = runIfIWereYouAgent(profile);
  if (affectedAgents.includes('alternatives')) tasks.alternatives = runAlternativesAgent(profile);

  // Execute affected tasks
  const results: Partial<Record<AgentKey, unknown>> = {};
  for (const [key, promise] of Object.entries(tasks)) {
    results[key as AgentKey] = await promise;
  }

  // Merge updated sections with existing report data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type AgentResult = { data: any; reasoning?: string };
  const r = (key: AgentKey) => results[key] as AgentResult | undefined;

  return {
    ...existingReport,
    businessName: profile.rawBusinessType,
    location: profile.location,
    budgetFormatted: profile.budgetFormatted,
    budgetValue: profile.budgetValue,
    isOnline: profile.isOnline,

    summary: r('summary') ? { ...r('summary')!.data, reasoning: r('summary')!.reasoning } : existingReport.summary,
    marketResearch: r('marketResearch') ? { ...r('marketResearch')!.data, reasoning: r('marketResearch')!.reasoning } : existingReport.marketResearch,
    locationIntel: r('locationIntel') ? { ...r('locationIntel')!.data, reasoning: r('locationIntel')!.reasoning } : existingReport.locationIntel,

    suppliers: r('suppliers') ? r('suppliers')!.data : existingReport.suppliers,

    budgetItems: r('budgetAllocation') ? r('budgetAllocation')!.data : existingReport.budgetItems,
    budgetReasoning: r('budgetAllocation') ? (r('budgetAllocation')!.reasoning ?? existingReport.budgetReasoning) : existingReport.budgetReasoning,

    competition: r('competition') ? { ...r('competition')!.data, reasoning: r('competition')!.reasoning } : existingReport.competition,

    risks: r('riskAssessment') ? r('riskAssessment')!.data : existingReport.risks,
    roadmap: r('roadmap') ? r('roadmap')!.data : existingReport.roadmap,
    recommendations: r('recommendations') ? r('recommendations')!.data : existingReport.recommendations,
    ifIWereYou: r('ifIWereYou') ? r('ifIWereYou')!.data : existingReport.ifIWereYou,
    alternatives: r('alternatives') ? r('alternatives')!.data : existingReport.alternatives,
  };
}
