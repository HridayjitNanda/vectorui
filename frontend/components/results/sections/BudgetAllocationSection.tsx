'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface Props {
  budgetItems: BusinessReportData['budgetItems'];
  budgetReasoning: string;
  totalBudget: string;
}

export default function BudgetAllocationSection({
  budgetItems,
  budgetReasoning,
  totalBudget,
}: Props) {
  return (
    <section id="budget" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 font-heading font-bold text-xl flex items-center justify-center">
              5
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
                Budget Allocation Breakdown
              </h2>
              <p className="text-xs font-body text-text-muted">
                Recommended capital split for maximum ROI
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-heading font-semibold text-text-muted uppercase block">
              Total Budget
            </span>
            <span className="font-heading font-extrabold text-xl text-brand-coral">
              {totalBudget}
            </span>
          </div>
        </div>

        {/* Stacked Percentage Bar */}
        <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden flex mb-8">
          {budgetItems.map((item) => (
            <div
              key={item.category}
              style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
              title={`${item.category}: ${item.percentage}% (${item.amount})`}
              className="h-full first:rounded-l-full last:rounded-r-full hover:opacity-90 transition-opacity"
            />
          ))}
        </div>

        {/* List Breakdown */}
        <div className="space-y-4">
          {budgetItems.map((item) => (
            <div key={item.category} className="p-4 rounded-2xl bg-brand-offwhite/50 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <h3 className="font-heading font-bold text-sm text-brand-blue">
                    {item.category}
                  </h3>
                </div>

                <div className="flex items-center gap-3 font-heading text-sm">
                  <span className="font-semibold text-text-muted">{item.percentage}%</span>
                  <span className="font-bold text-brand-blue">{item.amount}</span>
                </div>
              </div>

              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                />
              </div>

              <p className="text-xs font-body text-text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <WhyReasoning title="Why this Allocation?" reasoning={budgetReasoning} />
      </motion.div>
    </section>
  );
}
