import { VDEReport, NormalizedProfile, ChangeLogEntry } from './types';
import { recomputeVDEPipeline } from './engine';
import { buildChangeLogEntries } from './changeTracker';

export interface ScenarioSimulationResult {
  scenarioTitle: string;
  updatedReport: VDEReport;
  changeLogs: ChangeLogEntry[];
}

/**
 * Runs a "What-If" scenario simulation against an existing VDE report.
 */
export async function runVDEScenarioSimulation(
  currentReport: VDEReport,
  scenarioTitle: string,
  overrides: Partial<NormalizedProfile>,
  changedFields: string[]
): Promise<ScenarioSimulationResult> {
  const updatedProfile: NormalizedProfile = {
    ...currentReport.profile,
    ...overrides,
  };

  const changeLogs = buildChangeLogEntries(currentReport.profile, updatedProfile, changedFields);
  const updatedReport = await recomputeVDEPipeline(currentReport, updatedProfile, changedFields);

  return {
    scenarioTitle,
    updatedReport,
    changeLogs,
  };
}
