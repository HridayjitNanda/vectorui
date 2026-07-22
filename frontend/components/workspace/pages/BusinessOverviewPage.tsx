'use client';

import { motion } from 'framer-motion';
import { Target, Users, Briefcase, Calendar, Lightbulb, Star } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function InfoCard({ icon: Icon, label, value, color = 'bg-gray-100 text-gray-600', full = false }: {
  icon: React.ElementType; label: string; value: string; color?: string; full?: boolean;
}) {
  return (
    <motion.div variants={fade} className={`bg-ws-surface rounded-2xl border border-gray-100 p-5 ${full ? 'lg:col-span-2' : ''}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={14} />
        </div>
        <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-400">{label}</p>
      </div>
      <p className="text-sm font-body text-gray-700 leading-relaxed">{value || '—'}</p>
    </motion.div>
  );
}

export default function BusinessOverviewPage() {
  const { report } = useWorkspace();
  if (!report) return null;

  const s = report.summary;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Business Overview</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">{report.businessName}</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">{report.businessType} · {report.location}</p>
      </motion.div>

      {/* Hero banner */}
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-brand-blue to-blue-800 rounded-2xl p-6 mb-6 text-white">
        <div className="flex flex-wrap gap-6">
          {[
            { label: 'Budget', value: report.budgetFormatted },
            { label: 'Business Type', value: report.isOnline ? 'Online' : 'Offline' },
            { label: 'Readiness Score', value: `${report.readinessScore}/100` },
            { label: 'Launch In', value: s.launchTimeline },
          ].map(item => (
            <div key={item.label}>
              <p className="text-white/50 text-[10px] uppercase tracking-widest mb-0.5">{item.label}</p>
              <p className="font-heading font-bold text-lg">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Info grid */}
      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-6">
        <InfoCard icon={Target} label="Business Goal" value={s.goal}
          color="bg-orange-50 text-brand-coral" full />
        <InfoCard icon={Lightbulb} label="Unique Selling Proposition" value={s.usp}
          color="bg-yellow-50 text-yellow-600" />
        <InfoCard icon={Users} label="Target Audience" value={s.targetAudience}
          color="bg-blue-50 text-blue-600" />
        <InfoCard icon={Briefcase} label="Business Model" value={s.businessModel}
          color="bg-purple-50 text-purple-600" />
        <InfoCard icon={Calendar} label="Launch Timeline" value={s.launchTimeline}
          color="bg-emerald-50 text-emerald-600" />
        <InfoCard icon={Star} label="Priority Focus" value={s.priority}
          color="bg-pink-50 text-pink-600" />
      </motion.div>

      {/* AI Reasoning */}
      <motion.div variants={fade} initial="hidden" animate="visible"
        className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-coral flex items-center justify-center">
            <Star size={13} className="text-white" />
          </div>
          <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-400">AI Expert Analysis</p>
        </div>
        <p className="text-sm font-body text-gray-600 leading-relaxed">{s.reasoning}</p>
      </motion.div>
    </div>
  );
}
