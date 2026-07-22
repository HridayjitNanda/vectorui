'use client';

import { motion } from 'framer-motion';
import { ShieldAlert, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function RiskDashboardPage() {
  const { report } = useWorkspace();
  if (!report) return null;

  const risks = report.risks;

  const highCount = risks.filter(r => r.level === 'High').length;
  const medCount = risks.filter(r => r.level === 'Medium').length;
  const lowCount = risks.filter(r => r.level === 'Low').length;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Risk Dashboard</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Risk Assessment & Mitigation</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Potential bottlenecks, probability ratings, and preventive strategies</p>
      </motion.div>

      {/* Summary Chips */}
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-heading font-bold text-red-600">{highCount}</p>
          <p className="text-xs font-body text-red-500 font-medium">High Risks</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-heading font-bold text-amber-600">{medCount}</p>
          <p className="text-xs font-body text-amber-500 font-medium">Medium Risks</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
          <p className="text-2xl font-heading font-bold text-emerald-600">{lowCount}</p>
          <p className="text-xs font-body text-emerald-500 font-medium">Low Risks</p>
        </div>
      </motion.div>

      {/* Risk Cards */}
      <div className="space-y-4">
        {risks.map((risk, idx) => {
          const badgeClass =
            risk.level === 'High' ? 'bg-red-50 text-red-700 border-red-100' :
            risk.level === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
            'bg-emerald-50 text-emerald-700 border-emerald-100';

          return (
            <motion.div key={idx} variants={fade} initial="hidden" animate="visible"
              className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    risk.level === 'High' ? 'bg-red-100 text-red-600' : risk.level === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {risk.level === 'High' ? <ShieldAlert size={16} /> : risk.level === 'Medium' ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-blue text-base">{risk.category} Risk</h3>
                    <p className="text-xs text-gray-400 font-body">Probability: {risk.probability}</p>
                  </div>
                </div>

                <span className={`text-xs font-heading font-bold px-3 py-1 rounded-full border ${badgeClass}`}>
                  {risk.level} Priority
                </span>
              </div>

              <div className="bg-gray-50/70 rounded-xl p-4 space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-brand-coral mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Mitigation & Prevention Strategy</p>
                    <p className="text-xs font-body text-gray-700 mt-0.5 leading-relaxed">{risk.prevention}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
