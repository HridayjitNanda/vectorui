'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, RefreshCw, DollarSign, PieChart, Sliders, AlertTriangle, CheckCircle2,
  TrendingUp, Shield, Zap, Info, Plus, Minus, Lock, RotateCcw, ArrowRight, Wallet, ChevronRight
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';

interface BudgetItemType {
  category: string;
  percentage: number;
  amount: string;
  description: string;
  color?: string;
  icon?: string;
  subItems?: { name: string; cost: string }[];
}

const COLOR_PALETTE = ['#FF6B35', '#2EC4B6', '#E71D36', '#FF9F1C', '#9D4EDD', '#3A86FF', '#70E000'];

const PRESETS = [
  {
    id: 'ai',
    name: 'AI Recommended',
    icon: '✨',
    desc: 'Optimal balance based on your startup category, location & stage'
  },
  {
    id: 'growth',
    name: 'Aggressive Growth',
    icon: '🚀',
    desc: 'Heavy marketing push & customer acquisition priority'
  },
  {
    id: 'lean',
    name: 'Lean MVP',
    icon: '🛡️',
    desc: 'Capital preservation focused on initial product & high cash reserve'
  },
  {
    id: 'balanced',
    name: 'Balanced Scale',
    icon: '⚖️',
    desc: 'Equal distribution across product, marketing & infrastructure'
  }
];

const CATEGORY_ICONS: Record<string, string> = {
  'Inventory & Production': '📦',
  'Marketing & Acquisition': '📣',
  'Infrastructure & Tech': '⚡',
  'Branding & Packaging': '🎨',
  'Legal & Licenses': '📜',
  'Emergency Reserve': '🛡️',
  'Sales & Distribution': '🤝',
  'R&D / Product Development': '🧪',
};

export default function BudgetPlannerPage() {
  const { report, logDecision } = useWorkspace();

  const initialItems = useMemo<BudgetItemType[]>(() => {
    if (!report?.budgetItems || report.budgetItems.length === 0) {
      return [
        { category: 'Inventory & Production', percentage: 35, amount: '', description: 'Raw materials & initial batch manufacturing run', color: '#FF6B35' },
        { category: 'Marketing & Acquisition', percentage: 25, amount: '', description: 'Paid ad campaigns, influencer seeding & launch PR', color: '#2EC4B6' },
        { category: 'Infrastructure & Tech', percentage: 15, amount: '', description: 'E-commerce platform, hosting, domain & POS tools', color: '#3A86FF' },
        { category: 'Branding & Packaging', percentage: 10, amount: '', description: 'Custom unboxing boxes, tags & marketing collaterals', color: '#9D4EDD' },
        { category: 'Legal & Licenses', percentage: 5, amount: '', description: 'GST registration, trademark filing & business permits', color: '#FF9F1C' },
        { category: 'Emergency Reserve', percentage: 10, amount: '', description: 'Buffer liquidity for unexpected operational delays', color: '#70E000' },
      ];
    }

    return report.budgetItems.map((item, idx) => ({
      ...item,
      color: item.color || COLOR_PALETTE[idx % COLOR_PALETTE.length],
      icon: CATEGORY_ICONS[item.category] || '💼'
    }));
  }, [report]);

  const [items, setItems] = useState<BudgetItemType[]>(initialItems);
  const [activePreset, setActivePreset] = useState<string>('ai');
  const [hasChanges, setHasChanges] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  if (!report) return null;

  const totalValue = parseIndianBudget(report.budgetValue || report.budgetFormatted);
  const totalFormatted = formatIndianCurrency(totalValue);

  const totalAllocatedPercentage = useMemo(() => {
    return items.reduce((acc, item) => acc + item.percentage, 0);
  }, [items]);

  const totalAllocatedAmount = useMemo(() => {
    return (totalValue * totalAllocatedPercentage) / 100;
  }, [totalValue, totalAllocatedPercentage]);

  const isOverAllocated = totalAllocatedPercentage > 100;
  const isUnderAllocated = totalAllocatedPercentage < 100;

  const handlePercentageChange = (idx: number, newPct: number) => {
    const clamped = Math.max(0, Math.min(100, newPct));
    const updated = [...items];
    updated[idx] = { ...updated[idx], percentage: clamped };
    setItems(updated);
    setHasChanges(true);
    setActivePreset('custom');
  };

  const adjustPercentageBy = (idx: number, delta: number) => {
    handlePercentageChange(idx, items[idx].percentage + delta);
  };

  const applyPreset = (presetId: string) => {
    setActivePreset(presetId);
    setHasChanges(true);

    if (presetId === 'ai') {
      setItems(initialItems);
      return;
    }

    let ratios: number[] = [];
    if (presetId === 'growth') ratios = [20, 45, 15, 10, 5, 5];
    else if (presetId === 'lean') ratios = [40, 15, 10, 5, 10, 20];
    else if (presetId === 'balanced') ratios = [30, 25, 20, 10, 5, 10];

    const updated = items.map((item, idx) => ({
      ...item,
      percentage: ratios[idx] !== undefined ? ratios[idx] : Math.floor(100 / items.length)
    }));

    setItems(updated);
  };

  const handleReset = () => {
    setItems(initialItems);
    setActivePreset('ai');
    setHasChanges(false);
  };

  const handleSaveBudget = () => {
    logDecision({
      title: 'Budget Strategy Updated',
      description: `Customized capital allocation model for ${report.businessName} (Total: ${totalFormatted}).`,
      type: 'budget',
    });
    setHasChanges(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
              Capital Strategy Hub
            </span>
            <span className="text-xs text-gray-400 font-body">• {report.businessName}</span>
          </div>
          <h1 className="text-2xl font-heading font-extrabold text-brand-blue">Smart Budget Planner</h1>
          <p className="text-sm text-gray-500 font-body mt-1">
            Simulate & optimize your starting capital deployment for maximum ROI
          </p>
        </div>

        <div className="flex items-center gap-4 bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60">
          <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold">
            <Wallet size={22} />
          </div>
          <div>
            <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-amber-800">Total Capital Budget</p>
            <p className="text-xl font-heading font-extrabold text-brand-blue">{totalFormatted}</p>
          </div>
        </div>
      </div>

      {/* Strategy Preset Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
            <Sliders size={14} className="text-brand-coral" /> Select Allocation Strategy Preset
          </span>
          {hasChanges && (
            <button
              onClick={handleReset}
              className="text-xs text-gray-400 hover:text-brand-blue flex items-center gap-1 transition-colors font-body"
            >
              <RotateCcw size={12} /> Reset to Defaults
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset.id)}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl">{preset.icon}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </div>
                <h4 className="font-heading font-bold text-sm mb-1">{preset.name}</h4>
                <p className={`text-xs font-body leading-relaxed ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                  {preset.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Stacked Bar & Health Banner */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <PieChart size={18} className="text-brand-coral" />
            <h3 className="font-heading font-bold text-slate-800 text-base">Capital Visual Distribution</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-heading font-bold px-3 py-1 rounded-full border ${
              isOverAllocated
                ? 'bg-rose-50 text-rose-600 border-rose-200'
                : isUnderAllocated
                ? 'bg-amber-50 text-amber-600 border-amber-200'
                : 'bg-emerald-50 text-emerald-600 border-emerald-200'
            }`}>
              {totalAllocatedPercentage}% Capital Allocated
            </span>
            <span className="text-xs text-gray-400 font-body">
              ({formatIndianCurrency(totalAllocatedAmount)})
            </span>
          </div>
        </div>

        {/* Warning Callout if total != 100% */}
        {isOverAllocated && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5 font-body">
            <AlertTriangle size={16} className="text-rose-500 flex-shrink-0" />
            <span>
              <strong>Budget Over-allocated by {totalAllocatedPercentage - 100}%!</strong> Please adjust slider percentages to total exactly 100%.
            </span>
          </div>
        )}

        {isUnderAllocated && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2.5 font-body">
            <Info size={16} className="text-amber-500 flex-shrink-0" />
            <span>
              <strong>Unallocated Liquidity: {100 - totalAllocatedPercentage}%</strong> ({formatIndianCurrency(totalValue - totalAllocatedAmount)}) currently unassigned.
            </span>
          </div>
        )}

        {/* Stacked Progress Bar */}
        <div className="h-5 w-full rounded-2xl overflow-hidden flex bg-gray-100 p-0.5 gap-0.5 border border-gray-200 shadow-inner">
          {items.map((item, idx) => {
            if (item.percentage <= 0) return null;
            return (
              <motion.div
                key={idx}
                className="h-full first:rounded-l-xl last:rounded-r-xl relative group cursor-pointer"
                style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ duration: 0.4 }}
              >
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[11px] px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg z-20 pointer-events-none font-body">
                  {item.category}: <strong>{item.percentage}%</strong> ({formatIndianCurrency((totalValue * item.percentage) / 100)})
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Category Color Pills */}
        <div className="flex flex-wrap gap-3 pt-1">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-xs font-body bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-all cursor-pointer"
              onClick={() => setExpandedCategory(expandedCategory === item.category ? null : item.category)}
            >
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-gray-700 font-semibold">{item.category}</span>
              <span className="text-gray-400 font-mono">({item.percentage}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Category Sliders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-brand-blue text-lg">Category Budget Allocation</h3>
          {hasChanges && (
            <button
              onClick={handleSaveBudget}
              className="flex items-center gap-2 bg-brand-coral text-white px-5 py-2 rounded-xl text-xs font-heading font-semibold shadow-coral hover:opacity-90 transition-all animate-bounce"
            >
              <RefreshCw size={13} /> Save Allocation Model
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.map((item, idx) => {
            const calculatedAmount = formatIndianCurrency((totalValue * item.percentage) / 100);
            const isExpanded = expandedCategory === item.category;

            return (
              <motion.div
                key={idx}
                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:border-gray-200 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg text-white font-bold shadow-sm"
                      style={{ backgroundColor: item.color }}
                    >
                      {CATEGORY_ICONS[item.category] || '💼'}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-slate-800 text-base">{item.category}</h4>
                      <p className="text-xs text-gray-500 font-body">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <span className="font-heading font-bold text-slate-900 text-base block">
                        {calculatedAmount}
                      </span>
                      <span className="text-xs font-mono text-gray-400 font-semibold">
                        {item.percentage}% of total budget
                      </span>
                    </div>

                    <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200">
                      <button
                        onClick={() => adjustPercentageBy(idx, -5)}
                        className="w-7 h-7 rounded-lg bg-white text-gray-600 hover:bg-gray-100 flex items-center justify-center text-xs font-bold transition-all shadow-xs"
                        title="Decrease 5%"
                      >
                        <Minus size={12} />
                      </button>
                      <button
                        onClick={() => adjustPercentageBy(idx, 5)}
                        className="w-7 h-7 rounded-lg bg-white text-gray-600 hover:bg-gray-100 flex items-center justify-center text-xs font-bold transition-all shadow-xs"
                        title="Increase 5%"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Range Slider */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min="0"
                    max="60"
                    step="1"
                    value={item.percentage}
                    onChange={(e) => handlePercentageChange(idx, Number(e.target.value))}
                    className="w-full h-2.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
                    style={{
                      accentColor: item.color || '#FF6B35'
                    }}
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>0%</span>
                    <span>15%</span>
                    <span>30%</span>
                    <span>45%</span>
                    <span>60%</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* AI Budget Strategy Rationale */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-400/5 to-transparent rounded-3xl border border-amber-200/80 p-6 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold">
            <Sparkles size={16} />
          </div>
          <h3 className="font-heading font-bold text-slate-900 text-base">AI Capital Deployment Rationale</h3>
        </div>
        <p className="text-sm font-body text-gray-700 leading-relaxed">
          {report.budgetReasoning ||
            `For ${report.businessName}, allocating 35% to Inventory/Production ensures optimal first-batch economies of scale, while 25% for Marketing builds immediate launch velocity across target customer channels.`}
        </p>
      </div>
    </div>
  );
}
