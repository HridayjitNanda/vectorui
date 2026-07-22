'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  TrendingUp, AlertTriangle, Wallet, Rocket,
  Sparkles, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import Link from 'next/link';

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const card = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

function StatCard({ icon: Icon, label, value, sub, color, href }: {
  icon: React.ElementType; label: string; value: string | number; sub: string; color: string; href: string;
}) {
  return (
    <motion.div variants={card}>
      <Link href={href}>
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 hover:shadow-card transition-all duration-200 cursor-pointer group">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={17} className="text-white" />
            </div>
            <ArrowRight size={14} className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all" />
          </div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-wider mb-1">{label}</p>
          <p className="text-2xl font-heading font-bold text-brand-blue">{value}</p>
          <p className="text-xs text-gray-400 mt-1">{sub}</p>
        </div>
      </Link>
    </motion.div>
  );
}

function InsightItem({ text, idx }: { text: string; idx: number }) {
  const colors = ['bg-blue-50 text-blue-600', 'bg-purple-50 text-purple-600', 'bg-emerald-50 text-emerald-600'];
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-heading font-bold flex-shrink-0 mt-0.5 ${colors[idx % 3]}`}>
        {idx + 1}
      </div>
      <p className="text-sm text-gray-600 font-body leading-relaxed">{text}</p>
    </div>
  );
}

function TaskItem({ label, done }: { label: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-brand-mint' : 'border-2 border-gray-200'}`}>
        {done && <CheckCircle2 size={10} className="text-white" />}
      </div>
      <span className={`text-sm font-body ${done ? 'line-through text-gray-300' : 'text-gray-700'}`}>{label}</span>
    </div>
  );
}

import { getTodaysFocusActions } from '@/lib/executionHub/focusService';
import { getProactiveAlerts } from '@/lib/executionHub/alertsService';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { parseIndianBudget, formatIndianCurrency } from '@/lib/utils/budgetUtils';

export default function WorkspaceDashboard() {
  const { report, profile: rawProfile, decisions } = useWorkspace();
  const router = useRouter();
  const profile = rawProfile ? toNormalizedProfile(rawProfile, report) : null;
  const focusActions = profile ? getTodaysFocusActions(profile) : [];
  const alerts = profile ? getProactiveAlerts(profile) : [];

  if (!report) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-400 font-body mb-4">No workspace data found.</p>
          <button onClick={() => router.push('/onboarding')} className="text-brand-coral text-sm font-semibold">
            Start Interview →
          </button>
        </div>
      </div>
    );
  }

  const highRisks = report.risks.filter(r => r.level === 'High').length;
  const riskLabel = highRisks === 0 ? 'Low' : highRisks <= 2 ? 'Medium' : 'High';
  const budgetTotal = report.budgetItems.reduce((s, i) => s + (parseFloat(i.amount.replace(/[^0-9.]/g, '')) || 0), 0);

  const insights = [
    report.recommendations[0]?.description,
    report.ifIWereYou?.slice(0, 120) + '…',
    report.competition.biggestOpportunity,
  ].filter(Boolean) as string[];

  const tasks = report.roadmap[0]?.tasks?.slice(0, 4) || [];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-2 text-xs text-ws-muted font-body mb-1">
          <span className="w-2 h-2 rounded-full bg-brand-coral animate-pulse" />
          <span>Live Operating System</span>
        </div>
        <h1 className="font-heading font-extrabold text-brand-blue text-2xl">
          {report.businessName} Headquarters
        </h1>
        <p className="text-sm text-ws-muted font-body mt-0.5">
          {report.businessType} · {report.location}
        </p>
      </motion.div>

      {/* Today's Focus Section */}
      {focusActions.length > 0 && (
        <div className="bg-brand-blue text-white rounded-3xl p-6 shadow-xl mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-brand-coral" />
              <h2 className="font-heading font-extrabold text-lg">Today&apos;s Focus</h2>
            </div>
            <span className="text-xs bg-white/10 text-brand-coral px-3 py-1 rounded-full font-heading font-bold">
              {focusActions.length} Priority Actions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {focusActions.map((act) => (
              <div key={act.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 space-y-2 border border-white/10 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[9px] font-heading font-bold uppercase tracking-wider bg-brand-coral text-white px-2 py-0.5 rounded-full">
                    {act.priority} Priority
                  </span>
                  <h3 className="font-heading font-bold text-sm text-white">{act.title}</h3>
                  <p className="text-[11px] text-white/70 font-body leading-snug">{act.reason}</p>
                </div>

                <Link
                  href={act.href}
                  className="inline-flex items-center gap-1 text-xs font-heading font-bold text-brand-coral hover:underline pt-2"
                >
                  {act.actionType} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Proactive AI Alerts */}
      {alerts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {alerts.map((alt) => (
            <div
              key={alt.id}
              className={`rounded-2xl p-4 border space-y-2 flex flex-col justify-between ${
                alt.type === 'risk'
                  ? 'bg-red-50/40 border-red-100'
                  : alt.type === 'opportunity'
                  ? 'bg-emerald-50/40 border-emerald-100'
                  : 'bg-blue-50/40 border-blue-100'
              }`}
            >
              <div className="space-y-1">
                <span className={`text-[9px] font-heading font-bold uppercase tracking-wider ${
                  alt.type === 'risk' ? 'text-red-600' : alt.type === 'opportunity' ? 'text-emerald-700' : 'text-blue-700'
                }`}>
                  {alt.type.toUpperCase()} ALERT
                </span>
                <h4 className="font-heading font-bold text-brand-blue text-xs">{alt.title}</h4>
                <p className="text-[11px] text-gray-600 font-body leading-snug">{alt.text}</p>
              </div>

              <Link href={alt.actionHref} className="text-[11px] font-heading font-semibold text-brand-coral hover:underline">
                {alt.actionText} →
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Stat cards */}
      <motion.div variants={container} initial="hidden" animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={TrendingUp} label="Health Score" value={`${report.readinessScore}/100`}
          sub="Business readiness" color="bg-brand-coral" href="/workspace/overview" />
        <StatCard icon={Sparkles} label="Market Demand" value={`${report.marketResearch.demandScore}/100`}
          sub={report.marketResearch.growthTrend} color="bg-blue-500" href="/workspace/market" />
        <StatCard icon={AlertTriangle} label="Risk Level" value={riskLabel}
          sub={`${highRisks} high-risk factor${highRisks !== 1 ? 's' : ''}`}
          color={highRisks === 0 ? 'bg-emerald-500' : highRisks <= 2 ? 'bg-amber-500' : 'bg-red-500'}
          href="/workspace/risks" />
        <StatCard icon={Wallet} label="Budget" value={profile ? profile.budgetFormatted : formatIndianCurrency(parseIndianBudget(report.budgetFormatted || report.budgetValue))}
          sub={`${report.budgetItems.length} categories planned`} color="bg-purple-500" href="/workspace/budget" />
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* AI Insights - 2/3 width */}
        <motion.div variants={card} initial="hidden" animate="visible"
          className="lg:col-span-2 bg-ws-surface rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-coral flex items-center justify-center">
                <Sparkles size={13} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-brand-blue text-sm">AI Insights</h3>
            </div>
            <Link href="/workspace/advisor" className="text-xs text-brand-coral font-semibold hover:underline">
              View all →
            </Link>
          </div>
          <div>
            {insights.map((text, i) => <InsightItem key={i} text={text} idx={i} />)}
          </div>
        </motion.div>

        {/* Quick Tasks - 1/3 width */}
        <motion.div variants={card} initial="hidden" animate="visible"
          className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-purple-100 flex items-center justify-center">
                <Rocket size={13} className="text-purple-600" />
              </div>
              <h3 className="font-heading font-bold text-brand-blue text-sm">Week 1 Tasks</h3>
            </div>
            <Link href="/workspace/roadmap" className="text-xs text-brand-coral font-semibold hover:underline">
              Roadmap →
            </Link>
          </div>
          <div>
            {tasks.map((t, i) => <TaskItem key={i} label={t} />)}
          </div>
        </motion.div>

        {/* Launch Timeline */}
        <motion.div variants={card} initial="hidden" animate="visible"
          className="lg:col-span-2 bg-ws-surface rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-brand-blue text-sm">Launch Timeline</h3>
            <Link href="/workspace/roadmap" className="text-xs text-brand-coral font-semibold hover:underline">
              Full roadmap →
            </Link>
          </div>
          <div className="flex gap-2">
            {report.roadmap.slice(0, 5).map((week, i) => (
              <div key={i} className="flex-1 min-w-0">
                <div className={`h-1.5 rounded-full mb-2 ${i === 0 ? 'bg-brand-coral' : i === 1 ? 'bg-brand-coral/40' : 'bg-gray-100'}`} />
                <p className="text-[10px] font-heading font-bold text-gray-400 truncate">{week.week}</p>
                <p className="text-xs text-gray-600 truncate">{week.title}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Decisions */}
        <motion.div variants={card} initial="hidden" animate="visible"
          className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-brand-blue text-sm">Recent Decisions</h3>
            <Link href="/workspace/decisions" className="text-xs text-brand-coral font-semibold hover:underline">
              History →
            </Link>
          </div>
          {decisions.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-xs text-gray-400 font-body">No decisions logged yet.</p>
              <p className="text-xs text-gray-400 font-body mt-1">Changes you make will appear here.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {decisions.slice(0, 4).map(d => (
                <div key={d.id} className="flex items-start gap-2 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-heading font-semibold text-brand-blue">{d.title}</p>
                    <p className="text-[10px] text-gray-400">{new Date(d.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Business Summary Quick View */}
        <motion.div variants={card} initial="hidden" animate="visible"
          className="lg:col-span-3 bg-gradient-to-r from-brand-blue to-blue-700 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white/60 text-xs font-body uppercase tracking-widest mb-1">Business Type</p>
            <h3 className="text-white font-heading font-bold text-lg">{report.businessName}</h3>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-white/70 text-xs font-body">{report.location}</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-white/70 text-xs font-body">{report.budgetFormatted}</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-white/70 text-xs font-body">{report.summary.launchTimeline}</span>
            </div>
          </div>
          <Link href="/workspace/overview">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-heading font-semibold px-4 py-2.5 rounded-xl transition-colors">
              View Full Report <ArrowRight size={14} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
