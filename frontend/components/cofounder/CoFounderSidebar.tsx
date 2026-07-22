'use client';

import { Building2, Award, History, Users, ChevronRight } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { DecisionLogRecord } from '@/lib/cofounder/types';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

interface Props {
  decisions: DecisionLogRecord[];
  onOpenMeeting: () => void;
  onOpenReview: () => void;
}

export default function CoFounderSidebar({ decisions, onOpenMeeting, onOpenReview }: Props) {
  const { report, profile: rawProfile } = useWorkspace();
  if (!report || !rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const score = report.readinessScore || 88;

  return (
    <div className="w-80 flex-shrink-0 bg-ws-surface border-l border-gray-100 flex flex-col h-full overflow-y-auto p-4 space-y-5">
      {/* Quick Action Triggers */}
      <div className="space-y-2">
        <button
          onClick={onOpenMeeting}
          className="w-full flex items-center justify-between gap-2 bg-gradient-coral text-white p-3.5 rounded-2xl shadow-coral hover:opacity-90 transition-all text-left"
        >
          <div className="flex items-center gap-2.5">
            <Users size={16} />
            <div>
              <p className="font-heading font-bold text-xs">Strategy Meeting</p>
              <p className="text-[10px] text-white/80 font-body">Run simulated co-founder session</p>
            </div>
          </div>
          <ChevronRight size={14} />
        </button>

        <button
          onClick={onOpenReview}
          className="w-full flex items-center justify-between gap-2 bg-brand-blue text-white p-3.5 rounded-2xl hover:bg-brand-blue/90 transition-all text-left"
        >
          <div className="flex items-center gap-2.5">
            <Award size={16} />
            <div>
              <p className="font-heading font-bold text-xs">Weekly Business Review</p>
              <p className="text-[10px] text-white/70 font-body">360° AI audit & action items</p>
            </div>
          </div>
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Business Context Summary */}
      <div className="bg-ws-subtle rounded-2xl border border-gray-100 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Building2 size={15} className="text-brand-coral" />
          <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Business Context</h3>
        </div>
        <div className="space-y-2 text-xs font-body">
          <div className="flex justify-between border-b border-gray-100 pb-1.5">
            <span className="text-gray-400">Name:</span>
            <span className="font-semibold text-brand-blue">{profile.businessName}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1.5">
            <span className="text-gray-400">Budget:</span>
            <span className="font-semibold text-brand-blue">{profile.budgetFormatted}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1.5">
            <span className="text-gray-400">Location:</span>
            <span className="font-semibold text-brand-blue">{profile.city}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-1.5">
            <span className="text-gray-400">Channel:</span>
            <span className="font-semibold text-brand-blue">{profile.isOnline ? 'Online D2C' : 'Offline Retail'}</span>
          </div>
        </div>
      </div>

      {/* Health Score Breakdown */}
      <div className="bg-ws-subtle rounded-2xl border border-gray-100 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Health Score</h3>
          <span className="text-xs font-heading font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            {score}/100 Grade A
          </span>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Market Readiness', pct: 90 },
            { label: 'Financial Feasibility', pct: 86 },
            { label: 'Risk Mitigation', pct: 88 },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-[11px] font-body text-gray-500 mb-1">
                <span>{item.label}</span>
                <span className="font-semibold text-brand-blue">{item.pct}%</span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-brand-coral rounded-full" style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decision Memory Stream */}
      <div className="flex-1 bg-ws-subtle rounded-2xl border border-gray-100 p-4 flex flex-col min-h-[220px]">
        <div className="flex items-center gap-2 mb-3 flex-shrink-0">
          <History size={14} className="text-blue-500" />
          <h3 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">Decision Memory</h3>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {decisions.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-xs text-gray-400 font-body">No logged decision overrides yet.</p>
              <p className="text-[10px] text-gray-400 font-body mt-1">Decisions accepted during AI chat will appear here.</p>
            </div>
          ) : (
            decisions.map((dec) => (
              <div key={dec.id} className="bg-white rounded-xl p-3 border border-gray-100 space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    dec.status === 'accepted' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {dec.status}
                  </span>
                  <span className="text-[9px] text-gray-400">{new Date(dec.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-xs font-heading font-semibold text-brand-blue">{dec.title}</p>
                <p className="text-[10px] text-gray-500 font-body line-clamp-2">{dec.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
