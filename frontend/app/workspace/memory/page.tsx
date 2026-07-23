'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trash2, CheckCircle2, History, TrendingUp, AlertTriangle } from 'lucide-react';
import { loadMemoryStore } from '@/lib/memory/memoryStore';
import { forgetUserPreference, resetAllMemory } from '@/lib/memory/preferenceEngine';
import { computeConfidenceMetrics } from '@/lib/memory/learningEngine';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { generateComprehensiveIntelligence } from '@/lib/intelligence/masterIntelligenceEngine';
import { MemoryStore } from '@/lib/memory/types';

export default function MemoryEnginePage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [store, setStore] = useState<MemoryStore>(loadMemoryStore());
  const [confidence] = useState(computeConfidenceMetrics());
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const profile = useMemo(() => {
    return toNormalizedProfile(rawProfile, report);
  }, [rawProfile, report]);

  const intel = useMemo(() => {
    return generateComprehensiveIntelligence(profile);
  }, [profile]);

  const handleForgetPref = (id: string) => {
    const updated = forgetUserPreference(id);
    setStore({ ...store, preferences: updated });
  };

  const handleConfirmReset = () => {
    resetAllMemory();
    setStore(loadMemoryStore());
    setResetModalOpen(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Long-Term Memory Engine</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue flex items-center gap-2">
            🧠 Vector Memory Engine (VME)
          </h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Vector learns your preferences, decision history, and business evolution over time.</p>
        </div>

        <button
          onClick={() => setResetModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 font-heading font-semibold text-xs px-3.5 py-2 rounded-xl transition-all"
        >
          <Trash2 size={13} /> Forget & Reset Memory
        </button>
      </div>

      {/* Confidence Evolution Dials */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4 space-y-1">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Knowledge Level</p>
          <p className="text-2xl font-heading font-extrabold text-brand-blue">{intel.marketAnalysis.readinessScore}%</p>
          <span className="text-[10px] text-emerald-600 font-body font-semibold">High contextual understanding</span>
        </div>

        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4 space-y-1">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Recommendation Accuracy</p>
          <p className="text-2xl font-heading font-extrabold text-brand-coral">{intel.marketAnalysis.marketOpportunityScore}%</p>
          <span className="text-[10px] text-emerald-600 font-body font-semibold">Based on workspace parameters</span>
        </div>

        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4 space-y-1">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Confidence Trend</p>
          <p className="text-2xl font-heading font-extrabold text-emerald-600 flex items-center gap-1">
            <TrendingUp size={20} /> {confidence.confidenceTrend}
          </p>
          <span className="text-[10px] text-gray-400 font-body">{confidence.learningVelocity}</span>
        </div>

        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4 space-y-1">
          <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Decisions Remembered</p>
          <p className="text-2xl font-heading font-extrabold text-brand-blue">{confidence.totalDecisionsTracked}</p>
          <span className="text-[10px] text-gray-400 font-body">Structured memory records</span>
        </div>
      </div>

      {/* Business Journey Roadmap */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-brand-blue text-sm">Business Journey Stages</h3>
            <p className="text-xs text-gray-400 font-body">Chronological progression based on decision memory</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {intel.growthStrategy.monthByMonthRoadmap.map((stg, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-3.5 border space-y-2 transition-all ${
                idx === 0
                  ? 'bg-emerald-50/50 border-emerald-200'
                  : idx === 1
                  ? 'bg-orange-50/50 border-brand-coral ring-2 ring-brand-coral/20'
                  : 'bg-ws-subtle border-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-heading font-bold uppercase tracking-wider text-gray-500">{stg.month}</span>
                {idx === 0 && <CheckCircle2 size={14} className="text-emerald-600" />}
              </div>
              <h4 className="font-heading font-bold text-brand-blue text-xs leading-snug">{stg.target}</h4>
              <p className="text-[10px] text-gray-500 font-body leading-tight">{stg.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Learned Preferences & Decision Memory */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Learned Preferences */}
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-brand-blue text-sm">Learned User Preferences</h3>
            <span className="text-xs text-gray-400 font-body">Pattern Recognition</span>
          </div>

          <div className="space-y-3">
            {store.preferences.filter((p) => p.status === 'Active').map((pref) => (
              <div key={pref.id} className="bg-gray-50 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-semibold text-brand-blue text-xs">{pref.label}</h4>
                  <p className="text-[11px] text-gray-500 font-body mt-0.5">{pref.description}</p>
                </div>
                <button
                  onClick={() => handleForgetPref(pref.id)}
                  className="text-xs text-gray-400 hover:text-red-600 font-heading font-semibold ml-2"
                >
                  Forget
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Why This Recommendation? Explanation Adapter */}
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-brand-coral" />
              <h3 className="font-heading font-bold text-brand-blue text-sm">&quot;Why This Recommendation?&quot; Explainability</h3>
            </div>
          </div>

          <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 space-y-3">
            <p className="text-xs font-heading font-bold text-brand-blue">Target Recommendation:</p>
            <p className="text-xs font-body text-gray-700 font-semibold bg-white p-2.5 rounded-xl border border-blue-100">
              {intel.gtmStrategy.pricingStrategySummary}
            </p>

            <p className="text-xs font-heading font-bold text-brand-blue pt-1">VME Memory Rationale:</p>
            <p className="text-xs font-body text-blue-950 leading-relaxed italic">
              {intel.marketAnalysis.aiReasoning}
            </p>
          </div>
        </div>
      </div>

      {/* Business Timeline Audit Trail */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <h3 className="font-heading font-bold text-brand-blue text-sm flex items-center gap-2">
          <History size={16} className="text-brand-coral" /> Chronological Business Timeline
        </h3>

        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {store.timeline.map((ev) => (
            <div key={ev.id} className="flex items-start gap-3 text-xs font-body pb-3 border-b border-gray-50 last:border-0">
              <span className="w-2 h-2 rounded-full bg-brand-coral mt-1.5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-brand-blue">{ev.title}</span>
                  <span className="text-[10px] text-gray-400">{ev.timestamp}</span>
                </div>
                <p className="text-gray-600 mt-0.5">{ev.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Modal */}
      <AnimatePresence>
        {resetModalOpen && (
          <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md p-6 space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-brand-blue text-lg">Reset Business Memory?</h3>
                <p className="text-xs text-gray-500 font-body mt-1 leading-relaxed">
                  This will clear learned preferences and decision history from VME. You will start with a fresh memory baseline.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setResetModalOpen(false)}
                  className="text-xs font-body text-gray-600 px-4 py-2.5 rounded-xl hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReset}
                  className="text-xs font-heading font-bold bg-red-600 text-white px-4 py-2.5 rounded-xl hover:bg-red-700 shadow-md"
                >
                  Confirm Memory Reset
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
