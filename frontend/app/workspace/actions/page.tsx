'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Play, CheckCircle2, Clock, Sparkles, Filter, FileText } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { loadActionItems, updateActionStatus } from '@/lib/execution/actionEngine';
import { AIActionItem, ActionPriority } from '@/lib/execution/types';
import { exportMarkdownFile, exportPDFPreview } from '@/lib/execution/exportManager';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

const PRIORITY_TABS: Array<'All' | ActionPriority | 'Completed'> = ['All', 'High', 'Medium', 'Completed'];

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function ActionCenterPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [actions, setActions] = useState<AIActionItem[]>(loadActionItems());
  const [filterTab, setFilterTab] = useState<'All' | ActionPriority | 'Completed'>('All');
  const [executingId, setExecutingId] = useState<string | null>(null);
  const [activeArtifact, setActiveArtifact] = useState<{ title: string; text: string } | null>(null);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const filtered = actions.filter((a) => {
    if (filterTab === 'Completed') return a.status === 'Completed';
    if (filterTab === 'All') return a.status !== 'Completed';
    return a.priority === filterTab && a.status !== 'Completed';
  });

  const handleExecute = async (action: AIActionItem) => {
    setExecutingId(action.id);
    try {
      const res = await fetch('/api/execution/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          actionId: action.id,
          actionCategory: action.category,
          title: action.title,
          profile,
          report,
        }),
      });
      const data = await res.json();
      if (data.success) {
        const updated = updateActionStatus(action.id, 'Completed', data.resultArtifact);
        setActions(updated);
        setActiveArtifact({ title: action.title, text: data.resultArtifact });
      }
    } catch (err) {
      console.error('Execution error:', err);
    } finally {
      setExecutingId(null);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Execution Platform</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue flex items-center gap-2">
            ⚡ Action Center <span className="text-xs bg-orange-50 text-brand-coral font-normal px-2.5 py-0.5 rounded-full">AI Execution</span>
          </h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Don&apos;t just read recommendations. Execute them with 1 click.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <Filter size={13} className="text-gray-400" />
        <div className="flex gap-1">
          {PRIORITY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl transition-all ${
                filterTab === tab
                  ? 'bg-brand-coral text-white shadow-coral'
                  : 'bg-ws-surface border border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {tab} {tab === 'Completed' && `(${actions.filter((a) => a.status === 'Completed').length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((action) => {
          const isExecuting = executingId === action.id;
          const isDone = action.status === 'Completed';

          return (
            <motion.div
              key={action.id}
              variants={fade}
              initial="hidden"
              animate="visible"
              className={`bg-ws-surface rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-all ${
                isDone ? 'border-emerald-100 bg-emerald-50/20' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    action.priority === 'High' ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {action.priority} Priority · {action.category}
                  </span>
                  <span className="text-xs text-gray-400 font-body flex items-center gap-1">
                    <Clock size={11} /> {action.estimatedTime}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-brand-blue text-base">{action.title}</h3>
                <p className="text-xs text-gray-600 font-body leading-relaxed">{action.description}</p>
              </div>

              <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[11px] text-gray-400 font-body">Impact: <span className="font-semibold text-brand-blue">{action.impact}</span></span>

                {isDone ? (
                  <button
                    onClick={() => setActiveArtifact({ title: action.title, text: action.resultArtifact || 'Artifact ready' })}
                    className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs hover:bg-emerald-100 transition-all"
                  >
                    <CheckCircle2 size={13} /> View Output
                  </button>
                ) : (
                  <button
                    onClick={() => handleExecute(action)}
                    disabled={isExecuting}
                    className="inline-flex items-center gap-1.5 bg-gradient-coral text-white px-4 py-2 rounded-xl font-heading font-bold text-xs shadow-coral hover:opacity-90 disabled:opacity-50 transition-all"
                  >
                    {isExecuting ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Executing…
                      </>
                    ) : (
                      <>
                        <Play size={12} /> Execute Action
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Artifact Viewer Drawer */}
      <AnimatePresence>
        {activeArtifact && (
          <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="bg-brand-blue text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-brand-coral" />
                  <h3 className="font-heading font-bold text-base">{activeArtifact.title}</h3>
                </div>
                <button onClick={() => setActiveArtifact(null)} className="text-white/60 hover:text-white">✕</button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 font-body text-xs text-gray-700 whitespace-pre-line leading-relaxed bg-gray-50/50">
                {activeArtifact.text}
              </div>

              <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-2 flex-shrink-0">
                <button
                  onClick={() => exportMarkdownFile(`${activeArtifact.title}.md`, activeArtifact.text)}
                  className="bg-ws-subtle border border-gray-200 px-4 py-2 rounded-xl text-xs font-heading font-semibold hover:bg-gray-100"
                >
                  Export Markdown
                </button>
                <button
                  onClick={() => exportPDFPreview(`${activeArtifact.title}.pdf`, activeArtifact.title, activeArtifact.text)}
                  className="bg-brand-coral text-white px-4 py-2 rounded-xl text-xs font-heading font-semibold shadow-coral hover:opacity-90"
                >
                  Print / Export PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
