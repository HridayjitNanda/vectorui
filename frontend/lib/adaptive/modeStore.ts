import { WorkspaceMode } from './types';

const MODE_KEY = 'vector_workspace_mode_v1';
const SETUP_DONE_KEY = 'vector_workspace_setup_done_v1';

export function getWorkspaceMode(): WorkspaceMode {
  if (typeof window === 'undefined') return 'solo';
  try {
    const stored = localStorage.getItem(MODE_KEY);
    return (stored as WorkspaceMode) || 'solo';
  } catch {
    return 'solo';
  }
}

export function setWorkspaceMode(mode: WorkspaceMode): void {
  try {
    localStorage.setItem(MODE_KEY, mode);
    localStorage.setItem(SETUP_DONE_KEY, 'true');
  } catch { /* storage limit */ }
}

export function isSetupCompleted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem(SETUP_DONE_KEY) === 'true';
  } catch {
    return true;
  }
}
