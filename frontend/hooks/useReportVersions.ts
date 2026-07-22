'use client';

import { useState, useEffect, useCallback } from 'react';
import { ReportVersion, BusinessProfile } from '@/lib/ai/types';
import {
  loadReportVersions,
  createNewVersion,
  clearReportVersions,
} from '@/lib/ai/versionManager';

export function useReportVersions(initialReportData?: unknown, initialProfile?: BusinessProfile) {
  const [versions, setVersions] = useState<ReportVersion[]>([]);
  const [activeVersionId, setActiveVersionId] = useState<string | null>(null);

  // Initialize versions on mount
  useEffect(() => {
    let list = loadReportVersions();

    if (list.length === 0 && initialReportData && initialProfile) {
      const v1 = createNewVersion(initialReportData, initialProfile, 'initial');
      list = [v1];
    }

    setVersions(list);
    if (list.length > 0 && !activeVersionId) {
      setActiveVersionId(list[0].versionId);
    }
  }, [initialReportData, initialProfile, activeVersionId]);

  const activeVersion = versions.find((v) => v.versionId === activeVersionId) || versions[0] || null;

  const pushVersion = useCallback(
    (
      newReportData: unknown,
      newProfile: BusinessProfile,
      trigger: 'edit' | 'what-if',
      changedFields: string[]
    ) => {
      const prev = activeVersion || undefined;
      const v = createNewVersion(newReportData, newProfile, trigger, changedFields, prev);
      const updated = [v, ...versions];
      setVersions(updated);
      setActiveVersionId(v.versionId);
      return v;
    },
    [versions, activeVersion]
  );

  const switchVersion = useCallback((versionId: string) => {
    setActiveVersionId(versionId);
  }, []);

  const resetHistory = useCallback(() => {
    clearReportVersions();
    setVersions([]);
    setActiveVersionId(null);
  }, []);

  return {
    versions,
    activeVersion,
    pushVersion,
    switchVersion,
    resetHistory,
  };
}
