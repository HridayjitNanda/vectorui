import { WorkspaceItem } from './types';
import { generateReportFromInterview } from '@/lib/results/reportGenerator';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { executeVDEPipeline } from '@/lib/vde/engine';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';
import type { BusinessProfile } from '@/lib/ai/types';

const WORKSPACES_STORAGE_KEY = 'vector_saas_workspaces_v2';
const ACTIVE_WORKSPACE_ID_KEY = 'vector_active_workspace_id_v2';

function notifyWorkspaceChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('vector_workspace_changed'));
  }
}

// Helper: Get all workspaces (returns ONLY persisted user workspaces, [] if none)
export function getAllWorkspaces(): WorkspaceItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(WORKSPACES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WorkspaceItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Helper: Save all workspaces directly to persistent localStorage
export function saveAllWorkspaces(workspaces: WorkspaceItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WORKSPACES_STORAGE_KEY, JSON.stringify(workspaces));
    notifyWorkspaceChanged();
  } catch (err) {
    console.error('Failed to save workspaces:', err);
  }
}

// Helper: Get active workspace ID
export function getActiveWorkspaceId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const active = localStorage.getItem(ACTIVE_WORKSPACE_ID_KEY);
    const list = getAllWorkspaces();
    if (active && list.some(w => w.id === active)) {
      return active;
    }
    const defaultId = list[0]?.id || null;
    if (defaultId) {
      localStorage.setItem(ACTIVE_WORKSPACE_ID_KEY, defaultId);
    } else {
      localStorage.removeItem(ACTIVE_WORKSPACE_ID_KEY);
    }
    return defaultId;
  } catch {
    return null;
  }
}

// Helper: Set active workspace ID
export function setActiveWorkspaceId(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ACTIVE_WORKSPACE_ID_KEY, id);
    // update lastOpened
    const rawList = localStorage.getItem(WORKSPACES_STORAGE_KEY);
    const list = rawList ? (JSON.parse(rawList) as WorkspaceItem[]) : [];
    const updated = list.map(w => w.id === id ? { ...w, lastOpened: new Date().toISOString() } : w);
    localStorage.setItem(WORKSPACES_STORAGE_KEY, JSON.stringify(updated));
    notifyWorkspaceChanged();
  } catch {
    /* ignore */
  }
}

// Helper: Get single active workspace
export function getActiveWorkspace(): WorkspaceItem | null {
  const list = getAllWorkspaces();
  if (list.length === 0) return null;
  const activeId = getActiveWorkspaceId();
  return list.find(w => w.id === activeId) || list[0] || null;
}

// Helper: Save single workspace update
export function saveWorkspace(updatedWorkspace: WorkspaceItem): void {
  const list = getAllWorkspaces();
  const index = list.findIndex(w => w.id === updatedWorkspace.id);
  let updatedList: WorkspaceItem[];
  if (index >= 0) {
    updatedList = [...list];
    updatedList[index] = updatedWorkspace;
  } else {
    updatedList = [updatedWorkspace, ...list];
  }
  saveAllWorkspaces(updatedList);
}

// Helper: Duplicate workspace
export function duplicateWorkspace(id: string): WorkspaceItem | null {
  const list = getAllWorkspaces();
  const target = list.find(w => w.id === id);
  if (!target) return null;

  const newWorkspace: WorkspaceItem = {
    ...target,
    id: `ws-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: `${target.name} (Copy)`,
    lastOpened: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };

  saveAllWorkspaces([newWorkspace, ...list]);
  return newWorkspace;
}

// Helper: Delete workspace permanently
export function deleteWorkspace(id: string): WorkspaceItem[] {
  const list = getAllWorkspaces();
  const filtered = list.filter(w => w.id !== id);
  saveAllWorkspaces(filtered);
  
  // Reset or clear active ID if deleted
  if (filtered.length > 0) {
    const currentActive = getActiveWorkspaceId();
    if (currentActive === id) {
      setActiveWorkspaceId(filtered[0].id);
    }
  } else {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(ACTIVE_WORKSPACE_ID_KEY);
      notifyWorkspaceChanged();
    }
  }
  return filtered;
}

// Helper: Create brand new workspace from wizard
export async function createWorkspaceFromWizard(data: {
  name: string;
  industry: string;
  location: string;
  idea: string;
  budget: string;
  goals: string;
}): Promise<WorkspaceItem> {
  const numericBudget = parseIndianBudget(data.budget) || 200000;
  const formattedBudget = formatIndianCurrency(numericBudget);

  const rawInput = {
    businessName: data.name,
    businessType: data.industry,
    location: data.location,
    budget: formattedBudget,
    goals: data.goals,
    rawBusinessType: data.industry,
    industryCategory: data.industry,
    budgetValue: numericBudget,
    budgetFormatted: formattedBudget,
  };

  const normalizedProfile = toNormalizedProfile(rawInput);

  // Run VDE pipeline to generate full AI strategy
  const vdeOutput = await executeVDEPipeline(normalizedProfile);

  const generatedReport = generateReportFromInterview(data.name, { city: data.location });

  const finalReport = {
    ...generatedReport,
    businessName: data.name,
    businessType: data.industry,
    location: data.location,
    budgetFormatted: formattedBudget,
    budgetValue: numericBudget,
    readinessScore: vdeOutput.healthScore?.data?.overallScore || 85,
  };

  const profile: BusinessProfile = {
    rawBusinessType: data.industry,
    industryCategory: data.industry,
    budgetValue: numericBudget,
    budgetFormatted: formattedBudget,
    targetAudience: 'Regional Target Market',
    location: data.location,
    launchDate: '6 Weeks',
    isOnline: true,
    businessModel: 'Direct-to-Consumer / SaaS',
    experienceLevel: 'Intermediate',
    primaryPriority: 'Launch Speed',
    growthGoal: data.goals,
    manufacturingPreference: 'Regional Sourcing',
    marketingPreference: ['Digital Marketing', 'Social Ads'],
    riskTolerance: 'Moderate',
    rawAnswers: {},
  };

  const newWorkspace: WorkspaceItem = {
    id: `ws-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: data.name,
    industry: data.industry,
    location: data.location,
    budget: formattedBudget,
    goals: data.goals,
    healthScore: finalReport.readinessScore,
    progress: 35,
    lastOpened: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    profile,
    report: finalReport,
    decisions: [
      {
        id: `dec-${Date.now()}`,
        timestamp: new Date().toISOString(),
        title: `Workspace Created: ${data.name}`,
        description: `Generated initial AI strategy for ${data.industry} in ${data.location}.`,
        type: 'created',
      },
    ],
  };

  const list = getAllWorkspaces();
  saveAllWorkspaces([newWorkspace, ...list]);
  setActiveWorkspaceId(newWorkspace.id);
  return newWorkspace;
}
