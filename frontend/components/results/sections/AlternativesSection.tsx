'use client';

import { motion } from 'framer-motion';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { Check, X, ArrowUpRight } from 'lucide-react';

interface Props {
  alternatives: BusinessReportData['alternatives'];
}

export default function AlternativesSection({ alternatives }: Props) {
  return (
    <section id="alternatives" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 font-heading font-bold text-xl flex items-center justify-center">
            11
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Strategic Alternatives
            </h2>
            <p className="text-xs font-body text-text-muted">
              Alternative execution routes with pros, cons & outcome comparison
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {alternatives.map((alt, idx) => (
            <div
              key={alt.name}
              className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                idx === 0
                  ? 'bg-brand-coral/5 border-brand-coral/40 shadow-soft'
                  : 'bg-brand-offwhite/60 border-gray-100'
              }`}
            >
              <div>
                {idx === 0 && (
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-brand-coral text-white px-2.5 py-0.5 rounded-full inline-block mb-2">
                    Primary Recommendation
                  </span>
                )}
                <h3 className="font-heading font-bold text-base text-brand-blue mb-4">
                  {alt.name}
                </h3>

                <div className="space-y-3 text-xs font-body mb-4">
                  <div>
                    <span className="font-heading font-semibold text-emerald-600 block mb-1">
                      Pros:
                    </span>
                    <ul className="space-y-1">
                      {alt.pros.map((p) => (
                        <li key={p} className="flex items-center gap-1.5 text-text-secondary">
                          <Check size={12} className="text-emerald-500 flex-shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="font-heading font-semibold text-rose-600 block mb-1">
                      Cons:
                    </span>
                    <ul className="space-y-1">
                      {alt.cons.map((c) => (
                        <li key={c} className="flex items-center gap-1.5 text-text-secondary">
                          <X size={12} className="text-rose-500 flex-shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200/60 text-xs font-body space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-text-muted">Budget Diff:</span>
                  <span className="font-medium text-brand-blue">{alt.budgetDiff}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Risk Profile:</span>
                  <span className="font-medium text-brand-blue">{alt.riskDiff}</span>
                </div>
                <div className="pt-1 text-brand-coral font-heading font-semibold flex items-center justify-between">
                  <span>Outcome:</span>
                  <span className="flex items-center gap-0.5">
                    {alt.expectedOutcome}
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
