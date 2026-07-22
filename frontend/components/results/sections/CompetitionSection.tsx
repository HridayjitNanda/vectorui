'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { Star, ShieldAlert, Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';

interface Props {
  competition: BusinessReportData['competition'];
}

export default function CompetitionSection({ competition }: Props) {
  return (
    <section id="competition" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 font-heading font-bold text-xl flex items-center justify-center">
            6
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Competition & Differentiation
            </h2>
            <p className="text-xs font-body text-text-muted">
              Deep breakdown of key players and your market angle
            </p>
          </div>
        </div>

        {/* Competitor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {competition.competitors.map((comp) => (
            <div
              key={comp.name}
              className="p-5 rounded-2xl bg-brand-offwhite/60 border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-lg text-brand-blue">
                    {comp.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg text-xs font-heading font-bold">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span>{comp.rating} / 5</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs font-body">
                  <div>
                    <span className="font-heading font-semibold text-emerald-600 flex items-center gap-1 mb-1">
                      <ThumbsUp size={12} /> Key Strengths
                    </span>
                    <ul className="list-disc list-inside text-text-secondary space-y-0.5">
                      {comp.strengths.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="font-heading font-semibold text-rose-600 flex items-center gap-1 mb-1">
                      <ThumbsDown size={12} /> Key Weaknesses
                    </span>
                    <ul className="list-disc list-inside text-text-secondary space-y-0.5">
                      {comp.weaknesses.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-gray-200/60">
                    <span className="font-heading font-semibold text-amber-700 flex items-center gap-1 mb-0.5">
                      <ShieldAlert size={12} /> Top Customer Complaint
                    </span>
                    <p className="text-text-secondary italic">&ldquo;{comp.complaints}&rdquo;</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-white rounded-xl border border-gray-100 text-xs font-body text-brand-blue">
                <span className="font-heading font-bold text-brand-coral block mb-0.5">
                  Customer Expectation:
                </span>
                {comp.expectations}
              </div>
            </div>
          ))}
        </div>

        {/* Biggest Opportunity Banner */}
        <div className="p-6 bg-gradient-coral text-white rounded-2xl shadow-coral flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl flex-shrink-0">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-yellow block mb-1">
              🚀 Biggest Competitive Advantage
            </span>
            <p className="font-body text-sm sm:text-base leading-relaxed font-medium">
              {competition.biggestOpportunity}
            </p>
          </div>
        </div>

        <WhyReasoning title="Why this positioning?" reasoning={competition.reasoning} />
      </motion.div>
    </section>
  );
}
