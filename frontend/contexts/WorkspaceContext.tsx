'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import type { BusinessProfile } from '@/lib/ai/types';

export interface DecisionEntry {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'created' | 'budget' | 'audience' | 'location' | 'strategy' | 'supplier' | 'general';
}

interface WorkspaceContextType {
  report: BusinessReportData | null;
  profile: BusinessProfile | null;
  isLoading: boolean;
  sidebarCollapsed: boolean;
  decisions: DecisionEntry[];
  setSidebarCollapsed: (v: boolean) => void;
  logDecision: (entry: Omit<DecisionEntry, 'id' | 'timestamp'>) => void;
  updateReport: (data: Partial<BusinessReportData>) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [report, setReport] = useState<BusinessReportData | null>(null);
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [decisions, setDecisions] = useState<DecisionEntry[]>([]);

  useEffect(() => {
    try {
      const storedReport = localStorage.getItem('vector_workspace_report_v1');
      const storedProfile = localStorage.getItem('vector_workspace_profile_v1');
      const storedDecisions = localStorage.getItem('vector_workspace_decisions_v1');
      if (storedReport) setReport(JSON.parse(storedReport) as BusinessReportData);
      if (storedProfile) setProfile(JSON.parse(storedProfile) as BusinessProfile);
      if (storedDecisions) setDecisions(JSON.parse(storedDecisions) as DecisionEntry[]);
    } catch {
      /* ignore */
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logDecision = useCallback((entry: Omit<DecisionEntry, 'id' | 'timestamp'>) => {
    const newEntry: DecisionEntry = {
      ...entry,
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setDecisions(prev => {
      const updated = [newEntry, ...prev];
      try { localStorage.setItem('vector_workspace_decisions_v1', JSON.stringify(updated)); } catch { /* */ }
      return updated;
    });
  }, []);

  const updateReport = useCallback((data: Partial<BusinessReportData>) => {
    setReport(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      try { localStorage.setItem('vector_workspace_report_v1', JSON.stringify(updated)); } catch { /* */ }
      return updated;
    });
  }, []);

  return (
    <WorkspaceContext.Provider value={{
      report, profile, isLoading, sidebarCollapsed, decisions,
      setSidebarCollapsed, logDecision, updateReport,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
}
