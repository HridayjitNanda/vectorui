'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface Props {
  summary: BusinessReportData['summary'];
}

export default function BusinessSummarySection({ summary }: Props) {
  const cards = [
    { label: 'Business Goal', value: summary.goal, icon: '🎯' },
    { label: 'Target Audience', value: summary.targetAudience, icon: '👥' },
    { label: 'Business Model', value: summary.businessModel, icon: '💼' },
    { label: 'Launch Timeline', value: summary.launchTimeline, icon: '📅' },
    { label: 'Key Priority', value: summary.priority, icon: '⚡' },
    { label: 'Unique Selling Proposition', value: summary.usp, icon: '✨' },
  ];

  return (
    <section id="summary" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-brand-coral/10 text-brand-coral font-heading font-bold text-xl flex items-center justify-center">
            1
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Business Summary
            </h2>
            <p className="text-xs font-body text-text-muted">
              Core strategic baseline derived from your setup
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((c) => (
            <div
              key={c.label}
              className="p-5 rounded-2xl bg-brand-offwhite/60 border border-gray-100/80 hover:border-brand-coral/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{c.icon}</span>
                <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-muted">
                  {c.label}
                </h3>
              </div>
              <p className="font-body text-brand-blue font-medium text-sm leading-relaxed">
                {c.value}
              </p>
            </div>
          ))}
        </div>

        <WhyReasoning title="Why this Summary?" reasoning={summary.reasoning} />
      </motion.div>
    </section>
  );
}
