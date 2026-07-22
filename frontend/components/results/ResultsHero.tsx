'use client';

import { motion } from 'framer-motion';
import { MapPin, Wallet, Sparkles, Building } from 'lucide-react';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface ResultsHeroProps {
  data: BusinessReportData;
}

export default function ResultsHero({ data }: ResultsHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-white/80 relative overflow-hidden mb-10"
    >
      {/* Background soft blob */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-coral/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
        {/* Left Info */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-brand-coral/10 text-brand-coral rounded-full text-xs font-heading font-semibold">
            <Sparkles size={14} />
            <span>AI Co-Founder Strategy Report</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue leading-tight">
            {data.businessName}
          </h1>

          {/* Quick Details Badges */}
          <div className="flex flex-wrap items-center gap-3 font-body text-sm text-text-secondary">
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              <Building size={16} className="text-brand-coral" />
              <span>{data.businessType}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              <MapPin size={16} className="text-brand-coral" />
              <span>{data.location}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              <Wallet size={16} className="text-brand-coral" />
              <span className="font-semibold text-brand-blue">{data.budgetFormatted} Budget</span>
            </div>
          </div>
        </div>

        {/* Right Score Pill */}
        <div className="bg-brand-offwhite rounded-3xl p-6 border border-gray-200/80 text-center flex-shrink-0 w-full sm:w-auto">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-text-muted block mb-1">
            Business Readiness Score
          </span>
          <div className="flex items-baseline justify-center gap-1">
            <span className="font-heading font-extrabold text-5xl text-brand-coral">
              {data.readinessScore}
            </span>
            <span className="font-heading font-bold text-lg text-brand-blue">/100</span>
          </div>
          <span className="text-[11px] font-body text-text-muted block mt-2">
            Generated using AI Business Analysis
          </span>
        </div>
      </div>
    </motion.div>
  );
}
