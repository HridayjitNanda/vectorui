'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitCompare, Check, AlertCircle } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function CompareStrategiesPage() {
  const { report, logDecision } = useWorkspace();
  const [selectedIdx, setSelectedIdx] = useState(1); // Default: Balanced (Recommended)

  if (!report) return null;

  const strategies = report.alternatives || [];

  const handleSelectStrategy = (idx: number, name: string) => {
    setSelectedIdx(idx);
    logDecision({
      title: `Adopted Strategy: ${name}`,
      description: `Switched active business strategy direction to ${name}.`,
      type: 'strategy',
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Strategy Comparison</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Alternative Go-To-Market Strategies</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Compare Conservative, Balanced, and Aggressive strategic paths</p>
      </motion.div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {strategies.map((strat, idx) => {
          const isSelected = selectedIdx === idx;

          return (
            <motion.div
              key={idx}
              variants={fade}
              initial="hidden"
              animate="visible"
              className={`bg-ws-surface rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 ${
                isSelected ? 'border-brand-coral shadow-card ring-2 ring-brand-coral/10' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    idx === 1 ? 'bg-brand-coral text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {idx === 1 ? 'Recommended' : 'Alternative'}
                  </span>
                  {isSelected && (
                    <span className="flex items-center gap-1 text-xs font-heading font-bold text-brand-coral">
                      <Check size={12} /> Active Strategy
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-bold text-brand-blue text-lg mb-2">{strat.name}</h3>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-body border-b border-gray-50 py-1.5">
                    <span className="text-gray-400">Budget Impact:</span>
                    <span className="font-semibold text-brand-blue">{strat.budgetDiff}</span>
                  </div>
                  <div className="flex justify-between text-xs font-body border-b border-gray-50 py-1.5">
                    <span className="text-gray-400">Risk Profile:</span>
                    <span className="font-semibold text-brand-blue">{strat.riskDiff}</span>
                  </div>
                </div>

                {/* Pros */}
                <div className="mb-4">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald-600 mb-2">Advantages</p>
                  <ul className="space-y-1.5">
                    {strat.pros.map((p, pIdx) => (
                      <li key={pIdx} className="text-xs text-gray-600 font-body flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold">•</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div className="mb-6">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-red-500 mb-2">Trade-offs</p>
                  <ul className="space-y-1.5">
                    {strat.cons.map((c, cIdx) => (
                      <li key={cIdx} className="text-xs text-gray-600 font-body flex items-start gap-1.5">
                        <span className="text-red-400 font-bold">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="bg-gray-50 rounded-xl p-3 mb-4">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-0.5">Expected Outcome</p>
                  <p className="text-xs font-body text-gray-700 leading-snug">{strat.expectedOutcome}</p>
                </div>

                <button
                  onClick={() => handleSelectStrategy(idx, strat.name)}
                  className={`w-full py-2.5 rounded-xl font-heading font-semibold text-xs transition-all ${
                    isSelected
                      ? 'bg-brand-coral text-white shadow-coral'
                      : 'bg-ws-subtle text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {isSelected ? 'Currently Selected' : 'Adopt This Strategy'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
