'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import type { BusinessProfile } from '@/lib/ai/types';
import type { WorkspaceItem, DecisionEntry } from '@/lib/workspace/types';
import {
  getAllWorkspaces,
  getActiveWorkspace,
  setActiveWorkspaceId,
  saveWorkspace,
  duplicateWorkspace,
  deleteWorkspace,
  createWorkspaceFromWizard,
} from '@/lib/workspace/store';

interface WorkspaceContextType {
  workspaces: WorkspaceItem[];
  activeWorkspace: WorkspaceItem | null;
  report: BusinessReportData | null;
  profile: BusinessProfile | null;
  decisions: DecisionEntry[];
  isLoading: boolean;
  saveStatus: 'saved' | 'saving';
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  switchWorkspace: (id: string) => void;
  createStartup: (data: {
    name: string;
    industry: string;
    location: string;
    idea: string;
    budget: string;
    goals: string;
  }) => Promise<WorkspaceItem>;
  duplicateWs: (id: string) => void;
  deleteWs: (id: string) => void;
  logDecision: (entry: Omit<DecisionEntry, 'id' | 'timestamp'>) => void;
  updateReport: (data: Partial<BusinessReportData>) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>([]);
  const [activeWorkspace, setActiveWorkspaceState] = useState<WorkspaceItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Initialize workspaces from persistent store
  const refreshWorkspaces = useCallback(() => {
    try {
      const all = getAllWorkspaces();
      const current = getActiveWorkspace();
      setWorkspaces(all);
      setActiveWorkspaceState(current);
    } catch {
      /* ignore */
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshWorkspaces();

    if (typeof window !== 'undefined') {
      window.addEventListener('vector_workspace_changed', refreshWorkspaces);
      window.addEventListener('storage', refreshWorkspaces);
      return () => {
        window.removeEventListener('vector_workspace_changed', refreshWorkspaces);
        window.removeEventListener('storage', refreshWorkspaces);
      };
    }
  }, [refreshWorkspaces]);

  // Switch Workspace
  const switchWorkspace = useCallback((id: string) => {
    setSaveStatus('saving');
    setActiveWorkspaceId(id);
    const updatedAll = getAllWorkspaces();
    const current = updatedAll.find(w => w.id === id) || updatedAll[0];
    setWorkspaces(updatedAll);
    setActiveWorkspaceState(current);
    setTimeout(() => setSaveStatus('saved'), 300);
  }, []);

  // Create Startup Wizard
  const createStartup = useCallback(async (data: {
    name: string;
    industry: string;
    location: string;
    idea: string;
    budget: string;
    goals: string;
  }) => {
    setSaveStatus('saving');
    const newWs = await createWorkspaceFromWizard(data);
    refreshWorkspaces();
    setSaveStatus('saved');
    return newWs;
  }, [refreshWorkspaces]);

  // Duplicate Workspace
  const duplicateWs = useCallback((id: string) => {
    setSaveStatus('saving');
    duplicateWorkspace(id);
    refreshWorkspaces();
    setSaveStatus('saved');
  }, [refreshWorkspaces]);

  // Delete Workspace
  const deleteWs = useCallback((id: string) => {
    setSaveStatus('saving');
    deleteWorkspace(id);
    refreshWorkspaces();
    setSaveStatus('saved');
  }, [refreshWorkspaces]);

  // Log decision entry to active workspace
  const logDecision = useCallback((entry: Omit<DecisionEntry, 'id' | 'timestamp'>) => {
    if (!activeWorkspace) return;
    setSaveStatus('saving');
    const newEntry: DecisionEntry = {
      ...entry,
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    const updatedWs: WorkspaceItem = {
      ...activeWorkspace,
      decisions: [newEntry, ...(activeWorkspace.decisions || [])],
    };
    setActiveWorkspaceState(updatedWs);
    saveWorkspace(updatedWs);
    setWorkspaces(prev => prev.map(w => w.id === updatedWs.id ? updatedWs : w));
    setTimeout(() => setSaveStatus('saved'), 400);
  }, [activeWorkspace]);

  // Update report in active workspace
  const updateReport = useCallback((data: Partial<BusinessReportData>) => {
    if (!activeWorkspace) return;
    setSaveStatus('saving');
    const updatedReport = { ...activeWorkspace.report, ...data };
    const updatedWs: WorkspaceItem = {
      ...activeWorkspace,
      report: updatedReport,
    };
    setActiveWorkspaceState(updatedWs);
    saveWorkspace(updatedWs);
    setWorkspaces(prev => prev.map(w => w.id === updatedWs.id ? updatedWs : w));
    setTimeout(() => setSaveStatus('saved'), 400);
  }, [activeWorkspace]);

  return (
    <WorkspaceContext.Provider value={{
      workspaces,
      activeWorkspace,
      report: activeWorkspace?.report || null,
      profile: activeWorkspace?.profile || null,
      decisions: activeWorkspace?.decisions || [],
      isLoading,
      saveStatus,
      sidebarCollapsed,
      setSidebarCollapsed,
      switchWorkspace,
      createStartup,
      duplicateWs,
      deleteWs,
      logDecision,
      updateReport,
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
