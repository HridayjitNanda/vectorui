'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, BarChart3, Zap } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function ScoreDial({ score, label }: { score: number; label: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color = score >= 70 ? '#34D399' : score >= 40 ? '#FFD166' : '#FF6B35';
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={r} fill="none" stroke="#F3F4F6" strokeWidth="8" />
          <motion.circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="8"
            strokeLinecap="round" strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' as const }}
            style={{ transformOrigin: '48px 48px', transform: 'rotate(-90deg)' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-heading font-bold text-brand-blue">{score}</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 font-body">{label}</p>
    </div>
  );
}

function MetricCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
      <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-2">{label}</p>
      <p className={`text-xl font-heading font-bold ${color}`}>{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </motion.div>
  );
}

function BarRow({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const pct = Math.min((value / max) * 100, 100);
  const color = pct >= 70 ? 'bg-emerald-400' : pct >= 40 ? 'bg-amber-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <p className="text-sm font-body text-gray-600 w-36 flex-shrink-0">{label}</p>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }} animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }} />
      </div>
      <p className="text-xs font-heading font-bold text-brand-blue w-8 text-right">{value}</p>
    </div>
  );
}

export default function MarketIntelligencePage() {
  const { report } = useWorkspace();
  if (!report) return null;
  const m = report.marketResearch;

  const saturationNum = m.marketSaturation === 'High' ? 80 : m.marketSaturation === 'Medium' ? 50 : 25;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Market Intelligence</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Market Analysis</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Demand, trends, and opportunity sizing for your market</p>
      </motion.div>

      {/* Score dials */}
      <motion.div variants={container} initial="hidden" animate="visible">
        <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-6 mb-5">
          <h3 className="font-heading font-bold text-brand-blue text-sm mb-5">Market Scores</h3>
          <div className="flex flex-wrap gap-8 justify-around">
            <ScoreDial score={m.demandScore} label="Demand Score" />
            <ScoreDial score={100 - saturationNum} label="Opportunity" />
            <ScoreDial score={report.readinessScore} label="Readiness" />
          </div>
        </motion.div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
          <MetricCard label="Growth Trend" value={m.growthTrend} sub="Market direction" color="text-emerald-600" />
          <MetricCard label="Saturation" value={m.marketSaturation} sub="Competition density"
            color={m.marketSaturation === 'High' ? 'text-red-500' : m.marketSaturation === 'Medium' ? 'text-amber-500' : 'text-emerald-500'} />
          <MetricCard label="Customer Base" value={m.targetCustomerSize} sub="Addressable audience" color="text-blue-600" />
          <MetricCard label="Opportunity" value={m.opportunityScore} sub="Market potential" color="text-purple-600" />
        </div>

        {/* Indicator bars */}
        <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 size={15} className="text-blue-500" />
            <h3 className="font-heading font-bold text-brand-blue text-sm">Market Indicators</h3>
          </div>
          <BarRow label="Demand" value={m.demandScore} />
          <BarRow label="Market Opportunity" value={100 - saturationNum} />
          <BarRow label="Business Readiness" value={report.readinessScore} />
        </motion.div>

        {/* Industry outlook */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-emerald-500" />
              <h3 className="font-heading font-bold text-brand-blue text-sm">Industry Outlook</h3>
            </div>
            <p className="text-sm font-body text-gray-600 leading-relaxed">{m.industryOutlook}</p>
          </motion.div>
          <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Users size={14} className="text-blue-500" />
              <h3 className="font-heading font-bold text-brand-blue text-sm">AI Market Reasoning</h3>
            </div>
            <p className="text-sm font-body text-gray-600 leading-relaxed">{m.reasoning}</p>
          </motion.div>
        </div>

        {/* Opportunity badge */}
        <motion.div variants={fade}
          className="mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-5 text-white flex items-center gap-3">
          <Zap size={20} className="flex-shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70 mb-0.5">Biggest Market Opportunity</p>
            <p className="font-heading font-bold">{report.competition.biggestOpportunity}</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
