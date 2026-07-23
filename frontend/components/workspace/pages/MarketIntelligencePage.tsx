'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, BarChart3, Zap, ShieldAlert, Sparkles, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { generateComprehensiveIntelligence } from '@/lib/intelligence/masterIntelligenceEngine';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function ScoreDial({ score, label }: { score: number; label: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color = score >= 80 ? '#34D399' : score >= 60 ? '#FFD166' : '#FF6B35';
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={r} fill="none" stroke="#F3F4F6" strokeWidth="8" />
          <motion.circle
            cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="8"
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
      <p className="text-xs text-gray-500 font-body text-center">{label}</p>
    </div>
  );
}

function MetricCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
      <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-2">{label}</p>
      <p className={`text-lg font-heading font-bold ${color} truncate`}>{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </motion.div>
  );
}

function BarRow({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const pct = Math.min((value / max) * 100, 100);
  const color = pct >= 80 ? 'bg-emerald-400' : pct >= 60 ? 'bg-amber-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <p className="text-sm font-body text-gray-600 w-44 flex-shrink-0">{label}</p>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }} animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
        />
      </div>
      <p className="text-xs font-heading font-bold text-brand-blue w-8 text-right">{value}</p>
    </div>
  );
}

export default function MarketIntelligencePage() {
  const { report, profile: rawProfile } = useWorkspace();

  const profile = useMemo(() => {
    return toNormalizedProfile(rawProfile, report);
  }, [rawProfile, report]);

  const intel = useMemo(() => {
    return generateComprehensiveIntelligence(profile);
  }, [profile]);

  if (!report) return null;

  const m = intel.marketAnalysis;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
              Live AI Market Analysis
            </span>
            <span className="text-xs text-gray-400 font-body">• {profile.businessName}</span>
          </div>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Market Intelligence Engine</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">
            Real-time market sizing, consumer intent & competitive opportunity score for {profile.city}
          </p>
        </div>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="visible" className="space-y-5">
        {/* Score dials */}
        <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-6">
          <h3 className="font-heading font-bold text-brand-blue text-sm mb-5">Market Health & Opportunity Metrics</h3>
          <div className="flex flex-wrap gap-8 justify-around">
            <ScoreDial score={m.demandScore} label="Demand Score" />
            <ScoreDial score={m.marketOpportunityScore} label="Market Opportunity" />
            <ScoreDial score={m.readinessScore} label="Execution Readiness" />
            <ScoreDial score={m.growthPotentialScore} label="Growth Potential" />
          </div>
        </motion.div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Growth Trend" value={m.industryGrowthRate} sub="Annual Segment Direction" color="text-emerald-600" />
          <MetricCard label="Market Saturation" value={m.competitorDensity} sub="Competition Density" color="text-amber-500" />
          <MetricCard label="Target Customer Base" value={m.customerSegments[0] || 'Target Audience'} sub={m.targetCustomerSize} color="text-blue-600" />
          <MetricCard label="Opportunity Rating" value={m.opportunityScore} sub="Market Entry Window" color="text-purple-600" />
        </div>

        {/* Indicator bars */}
        <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 size={15} className="text-blue-500" />
            <h3 className="font-heading font-bold text-brand-blue text-sm">Market Indicators Breakdown</h3>
          </div>
          <BarRow label="Regional Demand Intent" value={m.demandScore} />
          <BarRow label="Market Opportunity Window" value={m.marketOpportunityScore} />
          <BarRow label="Business Readiness Score" value={m.readinessScore} />
          <BarRow label="Growth Potential Score" value={m.growthPotentialScore} />
        </motion.div>

        {/* Industry outlook & AI Reasoning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={15} className="text-emerald-500" />
              <h3 className="font-heading font-bold text-brand-blue text-sm">Industry Outlook</h3>
            </div>
            <p className="text-xs font-body text-gray-600 leading-relaxed font-normal">{m.industryOutlook}</p>
            <div className="pt-2 text-[11px] text-gray-400 font-mono">
              Market Size: <strong>{m.marketSizeFormatted}</strong>
            </div>
          </motion.div>

          <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={15} className="text-brand-coral" />
              <h3 className="font-heading font-bold text-brand-blue text-sm">AI Market Reasoning</h3>
            </div>
            <p className="text-xs font-body text-gray-600 leading-relaxed font-normal">{m.aiReasoning}</p>
          </motion.div>
        </div>

        {/* SWOT Analysis Grid */}
        <motion.div variants={fade} className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Layers size={16} className="text-brand-coral" />
            <h3 className="font-heading font-bold text-brand-blue text-sm">Automated SWOT Analysis</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-body">
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
              <span className="font-heading font-bold uppercase text-emerald-800 tracking-wider">Strengths</span>
              <ul className="space-y-1 text-gray-700">
                {intel.swotAnalysis.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-600 mt-0.5 flex-shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100 space-y-2">
              <span className="font-heading font-bold uppercase text-amber-800 tracking-wider">Weaknesses</span>
              <ul className="space-y-1 text-gray-700">
                {intel.swotAnalysis.weaknesses.map((w, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <AlertTriangle size={12} className="text-amber-600 mt-0.5 flex-shrink-0" /> {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 space-y-2">
              <span className="font-heading font-bold uppercase text-blue-800 tracking-wider">Opportunities</span>
              <ul className="space-y-1 text-gray-700">
                {intel.swotAnalysis.opportunities.map((o, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <TrendingUp size={12} className="text-blue-600 mt-0.5 flex-shrink-0" /> {o}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-100 space-y-2">
              <span className="font-heading font-bold uppercase text-rose-800 tracking-wider">Threats</span>
              <ul className="space-y-1 text-gray-700">
                {intel.swotAnalysis.threats.map((t, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <ShieldAlert size={12} className="text-rose-600 mt-0.5 flex-shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Strategic Opportunity Banner */}
        <motion.div variants={fade} className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-5 text-white flex items-center gap-3">
          <Zap size={22} className="flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-80 mb-0.5 font-heading">Primary Market Advantage</p>
            <p className="font-heading font-bold text-sm">{intel.competitorIntel.marketMoatRecommendation}</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
