'use client';

import { motion } from 'framer-motion';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { CheckCircle2, Flag } from 'lucide-react';

interface Props {
  roadmap: BusinessReportData['roadmap'];
}

export default function LaunchRoadmapSection({ roadmap }: Props) {
  return (
    <section id="roadmap" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 font-heading font-bold text-xl flex items-center justify-center">
            8
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Launch Roadmap
            </h2>
            <p className="text-xs font-body text-text-muted">
              Sequential week-by-week execution plan with target milestones
            </p>
          </div>
        </div>

        <div className="relative border-l-2 border-brand-coral/30 ml-4 sm:ml-6 space-y-8 py-2">
          {roadmap.map((item, idx) => (
            <div key={item.week} className="relative pl-6 sm:pl-8 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white border-2 border-brand-coral flex items-center justify-center font-heading font-bold text-xs text-brand-coral shadow-sm group-hover:bg-brand-coral group-hover:text-white transition-colors">
                {idx + 1}
              </div>

              <div className="bg-brand-offwhite/70 rounded-2xl p-5 border border-gray-100 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-xs bg-brand-coral/10 text-brand-coral px-3 py-1 rounded-full">
                      {item.week}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-brand-blue">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-heading font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    <Flag size={13} />
                    <span>Milestone: {item.milestone}</span>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <span className="text-xs font-heading font-semibold text-text-muted uppercase tracking-wider block">
                    Action Items:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {item.tasks.map((task) => (
                      <div
                        key={task}
                        className="p-3 bg-white rounded-xl border border-gray-100 text-xs font-body text-brand-blue flex items-start gap-2"
                      >
                        <CheckCircle2 size={14} className="text-brand-coral flex-shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
