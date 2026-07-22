'use client';

import { motion } from 'framer-motion';
import { History, GitCommit, Calendar, Tag } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function DecisionHistoryPage() {
  const { decisions, report } = useWorkspace();

  if (!report) return null;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Audit Trail</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Decision History</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Timeline of key strategic changes and version snapshots</p>
      </motion.div>

      {/* Initial creation entry */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200">
        <motion.div variants={fade} initial="hidden" animate="visible" className="relative">
          <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-brand-coral border-2 border-white ring-4 ring-orange-50" />
          <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-50 text-brand-coral px-2 py-0.5 rounded-full">
                Baseline Established
              </span>
              <span className="text-xs text-gray-400 font-body">Initial Assessment</span>
            </div>
            <h3 className="font-heading font-bold text-brand-blue text-sm">Business Workspace Created</h3>
            <p className="text-xs text-gray-500 font-body mt-1">Generated full initial report and strategy roadmap for {report.businessName}.</p>
          </div>
        </motion.div>

        {decisions.map((dec) => (
          <motion.div key={dec.id} variants={fade} initial="hidden" animate="visible" className="relative">
            <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-brand-blue border-2 border-white ring-4 ring-blue-50" />
            <div className="bg-ws-surface rounded-2xl border border-gray-100 p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-blue-50 text-brand-blue px-2 py-0.5 rounded-full">
                  {dec.type}
                </span>
                <span className="text-xs text-gray-400 font-body">{new Date(dec.timestamp).toLocaleString()}</span>
              </div>
              <h3 className="font-heading font-bold text-brand-blue text-sm">{dec.title}</h3>
              <p className="text-xs text-gray-500 font-body mt-1">{dec.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
