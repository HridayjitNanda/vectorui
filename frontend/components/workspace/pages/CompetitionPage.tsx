'use client';

import { motion } from 'framer-motion';
import { Target, CheckCircle2, XCircle, AlertCircle, Lightbulb, Star } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function CompetitionPage() {
  const { report } = useWorkspace();
  if (!report) return null;

  const comp = report.competition;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Competition</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Competitor Analysis</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Top market players, gaps, and differentiation opportunity</p>
      </motion.div>

      {/* Biggest Market Opportunity Banner */}
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center gap-2 mb-2 text-purple-200">
          <Lightbulb size={16} />
          <span className="text-xs font-heading font-bold uppercase tracking-wider">Your Primary Differentiation Opportunity</span>
        </div>
        <h3 className="font-heading font-bold text-lg">{comp.biggestOpportunity}</h3>
      </motion.div>

      {/* Competitors Grid */}
      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {comp.competitors.map((item, idx) => (
          <motion.div key={idx} variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-brand-blue text-base">{item.name}</h3>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full text-xs font-heading font-bold">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                <span>{item.rating}/5</span>
              </div>
            </div>

            {/* Strengths */}
            <div>
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1">
                <CheckCircle2 size={11} className="text-emerald-500" /> Key Strengths
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.strengths.map((str, sIdx) => (
                  <span key={sIdx} className="text-xs bg-emerald-50 text-emerald-700 font-body px-2.5 py-1 rounded-lg">
                    {str}
                  </span>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div>
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1.5 flex items-center gap-1">
                <XCircle size={11} className="text-red-400" /> Key Weaknesses
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.weaknesses.map((wk, wIdx) => (
                  <span key={wIdx} className="text-xs bg-red-50 text-red-700 font-body px-2.5 py-1 rounded-lg">
                    {wk}
                  </span>
                ))}
              </div>
            </div>

            {/* Customer Complaints / Expectations */}
            <div className="pt-2 border-t border-gray-50 space-y-2">
              <div>
                <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Common Complaints</p>
                <p className="text-xs text-gray-600 font-body mt-0.5">{item.complaints}</p>
              </div>
              <div>
                <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Unmet Customer Expectations</p>
                <p className="text-xs text-gray-600 font-body mt-0.5">{item.expectations}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Strategic Reasoning */}
      <motion.div variants={fade} initial="hidden" animate="visible"
        className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle size={14} className="text-purple-600" />
          <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-400">AI Competitive Strategy</p>
        </div>
        <p className="text-sm font-body text-gray-600 leading-relaxed">{comp.reasoning}</p>
      </motion.div>
    </div>
  );
}
