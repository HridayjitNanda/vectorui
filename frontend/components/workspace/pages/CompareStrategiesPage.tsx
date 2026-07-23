'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { generateComprehensiveIntelligence } from '@/lib/intelligence/masterIntelligenceEngine';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function CompareStrategiesPage() {
  const { report, profile: rawProfile, logDecision } = useWorkspace();
  const [selectedIdx, setSelectedIdx] = useState(1); // Default: Recommended (Balanced)

  const profile = useMemo(() => {
    return toNormalizedProfile(rawProfile, report);
  }, [rawProfile, report]);

  const intel = useMemo(() => {
    return generateComprehensiveIntelligence(profile);
  }, [profile]);

  if (!report) return null;

  const strategies = [
    {
      name: `Conservative (Bootstrapped ${profile.businessType})`,
      budgetDiff: '-35% Capital Requirement',
      riskDiff: 'Low Risk',
      pros: [
        `Zero debt or high burn risk for ${profile.businessName}`,
        '100% equity retention and immediate unit profitability focus',
        'Preserves cash reserves during initial launch phase',
      ],
      cons: [
        'Slower initial revenue velocity',
        `Limited initial brand marketing reach in ${profile.city}`,
      ],
      expectedOutcome: `Achieve sustainable cash flow break-even at Month 4 with zero debt.`,
    },
    {
      name: `Balanced (Recommended Path for ${profile.businessName})`,
      budgetDiff: 'Standard Allocation',
      riskDiff: 'Optimal Risk-Reward',
      pros: [
        `Balanced capital deployment across inventory (35%) & growth (25%)`,
        `Direct digital marketing combined with ${profile.city} creator seeding`,
        `High 48-hour regional fulfillment efficiency`,
      ],
      cons: [
        'Requires disciplined weekly CAC monitoring',
      ],
      expectedOutcome: intel.gtmStrategy.expectedOutcomes,
    },
    {
      name: `Aggressive (Blitzscale & Rapid Scale)`,
      budgetDiff: '+50% Marketing Spend',
      riskDiff: 'High Growth Risk',
      pros: [
        `Rapid market share acquisition across ${profile.city} & regional hubs`,
        'Dominates social feeds with heavy creator seeding',
        'High brand equity & fast Pan-India expansion',
      ],
      cons: [
        'Higher initial monthly cash burn rate',
        'Inventory stockout risk if sales surge faster than lead times',
      ],
      expectedOutcome: `Target ₹15L monthly revenue by Month 4 with aggressive ad scale.`,
    },
  ];

  const handleSelectStrategy = (idx: number, name: string) => {
    setSelectedIdx(idx);
    logDecision({
      title: `Adopted Strategy: ${name}`,
      description: `Switched active business strategy direction for ${profile.businessName} to ${name}.`,
      type: 'strategy',
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-100 text-amber-800 border border-orange-200">
              Strategic Decision Engine
            </span>
            <span className="text-xs text-gray-400 font-body">• {profile.businessName}</span>
          </div>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Alternative Go-To-Market Strategies</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">
            Compare Conservative, Balanced, and Aggressive strategic paths tailored for {profile.city}
          </p>
        </div>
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
                    {idx === 1 ? 'Recommended Path' : 'Alternative Path'}
                  </span>
                  {isSelected && (
                    <span className="flex items-center gap-1 text-xs font-heading font-bold text-brand-coral">
                      <Check size={12} /> Active Strategy
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-bold text-brand-blue text-base mb-2">{strat.name}</h3>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-body border-b border-gray-50 py-1.5">
                    <span className="text-gray-400">Capital Impact:</span>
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
                <div className="bg-gray-50 rounded-xl p-3.5 mb-4 border border-gray-100">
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

      {/* AI Reasoning Callout */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-400/5 to-transparent rounded-3xl border border-amber-200/80 p-6 space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-slate-900" />
          <h4 className="font-heading font-bold text-slate-900 text-sm">AI Strategy Selection Rationale</h4>
        </div>
        <p className="text-xs font-body text-gray-700 leading-relaxed">
          {intel.marketAnalysis.aiReasoning}
        </p>
      </div>
    </div>
  );
}
