import { ActionLink } from './types';

/**
 * Parses response text and automatically attaches workspace deep-link actions if missing.
 */
export function generateActionLinksForText(text: string, existingActions?: ActionLink[]): ActionLink[] {
  if (existingActions && existingActions.length > 0) {
    return existingActions;
  }

  const actions: ActionLink[] = [];
  const lower = text.toLowerCase();

  if (lower.includes('budget') || lower.includes('cost') || lower.includes('rupee') || lower.includes('reserve')) {
    actions.push({ label: 'Open Budget Planner', href: '/workspace/budget' });
  }

  if (lower.includes('supplier') || lower.includes('vendor') || lower.includes('moq') || lower.includes('packaging')) {
    actions.push({ label: 'Supplier Database', href: '/workspace/suppliers' });
  }

  if (lower.includes('competitor') || lower.includes('rival') || lower.includes('gap') || lower.includes('differentiation')) {
    actions.push({ label: 'Competition Matrix', href: '/workspace/competition' });
  }

  if (lower.includes('risk') || lower.includes('threat') || lower.includes('bottleneck') || lower.includes('mitigation')) {
    actions.push({ label: 'Risk Dashboard', href: '/workspace/risks' });
  }

  if (lower.includes('roadmap') || lower.includes('week') || lower.includes('timeline') || lower.includes('milestone')) {
    actions.push({ label: 'Launch Roadmap', href: '/workspace/roadmap' });
  }

  if (lower.includes('strategy') || lower.includes('conservative') || lower.includes('aggressive') || lower.includes('alternative')) {
    actions.push({ label: 'Compare Strategies', href: '/workspace/strategies' });
  }

  // Fallback default action
  if (actions.length === 0) {
    actions.push({ label: 'View Business Overview', href: '/workspace/overview' });
  }

  return actions.slice(0, 3); // Max 3 clean action chips
}
