import { CoFounderMessage, DecisionLogRecord, ProactiveInsight } from './types';
import { toNormalizedProfile } from './normalizeHelper';

const CHAT_KEY = 'vector_cofounder_chat_v1';
const DECISION_LOG_KEY = 'vector_cofounder_decisions_v1';

export function loadChatHistory(): CoFounderMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages: CoFounderMessage[]): void {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  } catch { /* storage limit */ }
}

export function loadDecisionLogs(): DecisionLogRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DECISION_LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDecisionLog(record: DecisionLogRecord): DecisionLogRecord[] {
  const current = loadDecisionLogs();
  const updated = [record, ...current];
  try {
    localStorage.setItem(DECISION_LOG_KEY, JSON.stringify(updated));
  } catch { /* storage limit */ }
  return updated;
}

export function updateDecisionLogStatus(
  id: string,
  status: 'accepted' | 'rejected' | 'modified'
): DecisionLogRecord[] {
  const current = loadDecisionLogs();
  const updated = current.map((d) => (d.id === id ? { ...d, status } : d));
  try {
    localStorage.setItem(DECISION_LOG_KEY, JSON.stringify(updated));
  } catch { /* storage limit */ }
  return updated;
}

/**
 * Generates dynamic proactive insights based on current business metrics and risks.
 */
export function generateProactiveInsights(
  rawProfile: unknown,
  reportRaw?: unknown
): ProactiveInsight[] {
  const profile = toNormalizedProfile(rawProfile, reportRaw);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const report = reportRaw as any;
  const insights: ProactiveInsight[] = [];

  if (profile.budgetValue < 300000) {
    insights.push({
      id: 'ins-1',
      category: 'budget',
      severity: 'medium',
      title: 'Lean Runway Alert',
      description: `Your ₹${profile.budgetValue.toLocaleString('en-IN')} budget is lean for ${profile.businessType}. Consider deferring custom dev to maximize ad spend.`,
      suggestedAction: { label: 'Optimize Budget', href: '/workspace/budget' },
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (report?.risks?.some((r: any) => r.level === 'High') || report?.riskAnalyzer?.data?.some((r: any) => r.level === 'High')) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const highRisk = (report.risks || report.riskAnalyzer?.data || []).find((r: any) => r.level === 'High');
    insights.push({
      id: 'ins-2',
      category: 'risk',
      severity: 'high',
      title: `${highRisk?.category || 'High'} Risk Detected`,
      description: highRisk?.prevention || 'High risk identified in operational flow. Immediate mitigation recommended.',
      suggestedAction: { label: 'Review Risks', href: '/workspace/risks' },
    });
  }

  if (report?.supplierIntel?.data && report.supplierIntel.data.length > 0) {
    insights.push({
      id: 'ins-3',
      category: 'supplier',
      severity: 'info',
      title: 'Supplier MOQ Optimization',
      description: `Primary vendor ${report.supplierIntel.data[0].name} MOQ is ${report.supplierIntel.data[0].moq}. Re-evaluate batch sizing before ordering.`,
      suggestedAction: { label: 'View Suppliers', href: '/workspace/suppliers' },
    });
  }

  return insights;
}
