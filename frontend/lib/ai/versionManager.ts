import { BusinessProfile, ReportVersion, VersionDiff } from './types';
import { buildVersionDiff } from './dependencyEngine';

const VERSIONS_STORAGE_KEY = 'vector_report_versions_v1';

export function loadReportVersions(): ReportVersion[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(VERSIONS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReportVersions(versions: ReportVersion[]): void {
  try {
    localStorage.setItem(VERSIONS_STORAGE_KEY, JSON.stringify(versions));
  } catch {
    /* storage full or unavailable */
  }
}

export function createNewVersion(
  reportData: unknown,
  profile: BusinessProfile,
  trigger: 'initial' | 'edit' | 'what-if',
  changedFields: string[] = [],
  previousVersion?: ReportVersion
): ReportVersion {
  const versions = loadReportVersions();
  const nextNum = versions.length + 1;

  let diff: VersionDiff | undefined;
  if (previousVersion && changedFields.length > 0) {
    diff = buildVersionDiff(previousVersion.profile, profile, changedFields);
  }

  const newVersion: ReportVersion = {
    versionId: `v-${Date.now()}`,
    versionNumber: nextNum,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    trigger,
    changedFields,
    diff,
    profile,
    reportData,
  };

  const updatedVersions = [newVersion, ...versions];
  saveReportVersions(updatedVersions);

  return newVersion;
}

export function clearReportVersions(): void {
  try {
    localStorage.removeItem(VERSIONS_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
