'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldAlert, Wallet, Package } from 'lucide-react';
import { ProactiveInsight } from '@/lib/cofounder/types';

interface Props {
  insights: ProactiveInsight[];
}

export default function ProactiveInsightsBanner({ insights }: Props) {
  if (!insights || insights.length === 0) return null;

  return (
    <div className="space-y-2 mb-4">
      {insights.map((insight) => {
        const Icon = insight.category === 'budget' ? Wallet : insight.category === 'risk' ? ShieldAlert : Package;
        const colorClass =
          insight.severity === 'high' ? 'bg-red-50 border-red-200 text-red-800' :
          insight.severity === 'medium' ? 'bg-amber-50 border-amber-200 text-amber-800' :
          'bg-blue-50 border-blue-200 text-blue-800';

        return (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border ${colorClass}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon size={15} className="flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-heading font-bold text-xs mr-2">{insight.title}:</span>
                <span className="text-xs font-body opacity-90 truncate">{insight.description}</span>
              </div>
            </div>

            <Link
              href={insight.suggestedAction.href}
              className="flex items-center gap-1 text-xs font-heading font-semibold hover:underline flex-shrink-0 ml-2"
            >
              {insight.suggestedAction.label} <ArrowRight size={12} />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
