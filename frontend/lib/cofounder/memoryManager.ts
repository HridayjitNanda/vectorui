import { CoFounderMessage, DecisionLogRecord, ProactiveInsight } from './types';
import { toNormalizedProfile } from './normalizeHelper';

const CHAT_KEY_PREFIX = 'vector_cofounder_chat_v2_';
const DECISION_LOG_KEY_PREFIX = 'vector_cofounder_decisions_v2_';

function getSanitizedKey(prefix: string, name?: string): string {
  const safeName = (name || 'default').toLowerCase().replace(/[^a-z0-9]/g, '_');
  return `${prefix}${safeName}`;
}

export function loadChatHistory(businessName?: string): CoFounderMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const key = getSanitizedKey(CHAT_KEY_PREFIX, businessName);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages: CoFounderMessage[], businessName?: string): void {
  try {
    const key = getSanitizedKey(CHAT_KEY_PREFIX, businessName);
    localStorage.setItem(key, JSON.stringify(messages));
  } catch { /* storage limit */ }
}

export function loadDecisionLogs(businessName?: string): DecisionLogRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const key = getSanitizedKey(DECISION_LOG_KEY_PREFIX, businessName);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDecisionLog(record: DecisionLogRecord, businessName?: string): DecisionLogRecord[] {
  const current = loadDecisionLogs(businessName);
  const updated = [record, ...current];
  try {
    const key = getSanitizedKey(DECISION_LOG_KEY_PREFIX, businessName);
    localStorage.setItem(key, JSON.stringify(updated));
  } catch { /* storage limit */ }
  return updated;
}

export function updateDecisionLogStatus(
  id: string,
  status: 'accepted' | 'rejected' | 'modified',
  businessName?: string
): DecisionLogRecord[] {
  const current = loadDecisionLogs(businessName);
  const updated = current.map((d) => (d.id === id ? { ...d, status } : d));
  try {
    const key = getSanitizedKey(DECISION_LOG_KEY_PREFIX, businessName);
    localStorage.setItem(key, JSON.stringify(updated));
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
      description: `Your ${profile.budgetFormatted} budget is lean for ${profile.businessType}. Consider deferring custom dev to maximize ad spend.`,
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
