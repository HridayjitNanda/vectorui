'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { Lightbulb, Zap } from 'lucide-react';

interface Props {
  recommendations: BusinessReportData['recommendations'];
}

export default function AIRecommendationsSection({ recommendations }: Props) {
  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'Critical':
        return 'bg-rose-50 text-rose-600 border-rose-200';
      case 'High':
        return 'bg-brand-coral/10 text-brand-coral border-brand-coral/30';
      default:
        return 'bg-blue-50 text-blue-600 border-blue-200';
    }
  };

  return (
    <section id="recommendations" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 font-heading font-bold text-xl flex items-center justify-center">
            9
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              AI Strategist Recommendations
            </h2>
            <p className="text-xs font-body text-text-muted">
              High-leverage tactical choices tailored to your business model
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className="p-6 rounded-2xl bg-brand-offwhite/70 border border-gray-100 shadow-soft"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-coral text-white flex items-center justify-center font-bold">
                    <Lightbulb size={18} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-blue">
                    {rec.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-heading font-bold px-2.5 py-0.5 rounded-full bg-brand-blue text-white">
                    Priority {rec.priority}
                  </span>
                  <span
                    className={`text-xs font-heading font-bold px-2.5 py-0.5 rounded-full border ${getImpactBadge(
                      rec.impact
                    )}`}
                  >
                    <Zap size={11} className="inline mr-0.5" />
                    {rec.impact} Impact
                  </span>
                </div>
              </div>

              <p className="font-body text-sm text-text-secondary leading-relaxed mb-3">
                {rec.description}
              </p>

              <WhyReasoning title="Why this recommendation?" reasoning={rec.reasoning} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
