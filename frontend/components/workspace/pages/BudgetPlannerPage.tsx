'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';

interface BudgetItemType {
  category: string;
  percentage: number;
  amount: string;
  description: string;
  color?: string;
}

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

export default function BudgetPlannerPage() {
  const { report, logDecision } = useWorkspace();
  const [items, setItems] = useState<BudgetItemType[]>(report?.budgetItems || []);
  const [hasChanges, setHasChanges] = useState(false);

  if (!report) return null;

  const totalValue = parseIndianBudget(report.budgetValue || report.budgetFormatted);
  const totalFormatted = formatIndianCurrency(totalValue);

  const handlePercentageChange = (idx: number, newPct: number) => {
    const updated = [...items];
    updated[idx] = { ...updated[idx], percentage: newPct };
    setItems(updated);
    setHasChanges(true);
  };

  const handleSaveBudget = () => {
    logDecision({
      title: 'Budget Allocation Adjusted',
      description: `Updated budget item percentages for ${report.businessName}.`,
      type: 'budget',
    });
    setHasChanges(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Budget Planner</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Budget Allocation</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Total Budget: <span className="font-semibold text-brand-blue">{totalFormatted}</span></p>
        </div>

        {hasChanges && (
          <motion.button initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={handleSaveBudget}
            className="flex items-center gap-2 bg-brand-coral text-white px-4 py-2 rounded-xl text-xs font-heading font-semibold shadow-coral hover:opacity-90 transition-all">
            <RefreshCw size={12} /> Save Allocation
          </motion.button>
        )}
      </motion.div>

      {/* Pure CSS / SVG Visual Allocation Bar */}
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-ws-surface rounded-2xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-heading font-bold text-brand-blue uppercase tracking-wider">Visual Distribution</span>
          <span className="text-xs text-gray-400 font-body">{items.reduce((acc, item) => acc + item.percentage, 0)}% Allocated</span>
        </div>
        <div className="h-4 w-full rounded-full overflow-hidden flex gap-0.5 bg-gray-100">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              className="h-full first:rounded-l-full last:rounded-r-full"
              style={{ width: `${item.percentage}%`, backgroundColor: item.color || '#FF6B35' }}
              title={`${item.category}: ${item.percentage}%`}
              initial={{ width: 0 }}
              animate={{ width: `${item.percentage}%` }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-xs font-body">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color || '#FF6B35' }} />
              <span className="text-gray-600 font-medium">{item.category}</span>
              <span className="text-gray-400">({item.percentage}%)</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Category Slider List */}
      <motion.div variants={container} initial="hidden" animate="visible" className="space-y-4 mb-6">
        {items.map((item, idx) => {
          const calculatedAmount = formatIndianCurrency((totalValue * item.percentage) / 100);
          return (
            <motion.div key={idx} variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color || '#FF6B35' }} />
                  <h3 className="font-heading font-bold text-brand-blue text-sm">{item.category}</h3>
                </div>
                <div className="text-right">
                  <span className="font-heading font-bold text-brand-blue text-sm">{calculatedAmount}</span>
                  <span className="text-xs text-gray-400 ml-2">({item.percentage}%)</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 font-body mb-3">{item.description}</p>

              {/* Slider */}
              <input
                type="range"
                min="0"
                max="50"
                value={item.percentage}
                onChange={(e) => handlePercentageChange(idx, Number(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-coral"
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* AI Budget Reasoning */}
      <motion.div variants={fade} initial="hidden" animate="visible"
        className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-coral flex items-center justify-center">
            <Sparkles size={13} className="text-white" />
          </div>
          <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-400">AI Budget Strategy</p>
        </div>
        <p className="text-sm font-body text-gray-600 leading-relaxed">{report.budgetReasoning}</p>
      </motion.div>
    </div>
  );
}
