'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface Props {
  market: BusinessReportData['marketResearch'];
}

export default function MarketResearchSection({ market }: Props) {
  const metrics = [
    { label: 'Demand Score', value: `${market.demandScore}/100`, badge: 'High', color: 'text-emerald-600 bg-emerald-50', icon: '📈' },
    { label: 'Growth Trend', value: market.growthTrend, badge: 'Positive', color: 'text-blue-600 bg-blue-50', icon: '🚀' },
    { label: 'Market Saturation', value: market.marketSaturation, badge: 'Moderate', color: 'text-amber-600 bg-amber-50', icon: '📊' },
    { label: 'Target Customer Size', value: market.targetCustomerSize, badge: 'Addressable', color: 'text-purple-600 bg-purple-50', icon: '👥' },
    { label: 'Industry Outlook', value: market.industryOutlook, badge: 'Strong', color: 'text-indigo-600 bg-indigo-50', icon: '🔮' },
    { label: 'Opportunity Rating', value: market.opportunityScore, badge: 'Top Tier', color: 'text-brand-coral bg-brand-coral/10', icon: '🌟' },
  ];

  return (
    <section id="market-research" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 font-heading font-bold text-xl flex items-center justify-center">
            2
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Market Research & Demand
            </h2>
            <p className="text-xs font-body text-text-muted">
              Regional demand metrics & sector outlook
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="p-5 rounded-2xl bg-white border border-gray-100 shadow-soft hover:border-brand-coral/30 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{m.icon}</span>
                <span className={`text-[11px] font-heading font-bold px-2.5 py-0.5 rounded-full ${m.color}`}>
                  {m.badge}
                </span>
              </div>
              <div>
                <span className="text-xs font-heading font-semibold uppercase tracking-wider text-text-muted block mb-1">
                  {m.label}
                </span>
                <span className="font-heading font-extrabold text-lg text-brand-blue">
                  {m.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <WhyReasoning title="Why this analysis?" reasoning={market.reasoning} />
      </motion.div>
    </section>
  );
}
