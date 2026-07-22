'use client';

import { motion } from 'framer-motion';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

interface Props {
  risks: BusinessReportData['risks'];
}

export default function RiskAnalysisSection({ risks }: Props) {
  const getBadgeColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-rose-50 text-rose-600 border-rose-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'Low':
        return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <section id="risks" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 font-heading font-bold text-xl flex items-center justify-center">
            7
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Risk Matrix & Mitigation
            </h2>
            <p className="text-xs font-body text-text-muted">
              Identified vulnerabilities and preventive action plans
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {risks.map((r) => (
            <div
              key={r.category}
              className="p-5 rounded-2xl bg-brand-offwhite/60 border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={18} className="text-amber-500" />
                    <h3 className="font-heading font-bold text-base text-brand-blue">
                      {r.category}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-body text-text-muted">
                      Prob: {r.probability}
                    </span>
                    <span
                      className={`text-xs font-heading font-bold px-2.5 py-0.5 rounded-full border ${getBadgeColor(
                        r.level
                      )}`}
                    >
                      {r.level} Risk
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 p-3 bg-white rounded-xl border border-gray-100 flex items-start gap-2">
                <ShieldCheck size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-heading font-bold text-xs text-brand-blue block">
                    Suggested Prevention:
                  </span>
                  <p className="font-body text-xs text-text-secondary leading-relaxed">
                    {r.prevention}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
