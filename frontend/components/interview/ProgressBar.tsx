'use client';

import { motion } from 'framer-motion';
import type { InterviewPhase } from '@/types/interview';

interface ProgressBarProps {
  businessType: string;
  currentPhase: InterviewPhase;
  progressPercent: number;
}

const PHASES: { key: string; label: string }[] = [
  { key: 'idea', label: 'Business Idea' },
  { key: 'details', label: 'Business Details' },
  { key: 'operations', label: 'Operations' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'goals', label: 'Goals' },
];

const PHASE_INDEX: Record<string, number> = {
  idea: 0,
  details: 1,
  operations: 2,
  marketing: 3,
  goals: 4,
};

export default function ProgressBar({
  businessType,
  currentPhase,
  progressPercent,
}: ProgressBarProps) {
  const currentIdx = PHASE_INDEX[currentPhase] ?? 1;

  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      {/* Top Label & Business Tag */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-coral animate-ping" />
          <span className="font-heading font-semibold text-xs text-brand-blue truncate max-w-[200px] sm:max-w-xs">
            {businessType}
          </span>
        </div>
        <span className="font-heading font-bold text-xs text-brand-coral">
          {progressPercent}% Complete
        </span>
      </div>

      {/* Progress Bar Fill */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
        <motion.div
          className="h-full bg-gradient-coral rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Step Indicators */}
      <div className="hidden sm:flex justify-between items-center px-1">
        {PHASES.map((p, idx) => {
          const isDone = idx < currentIdx;
          const isCurrent = idx === currentIdx;

          return (
            <div key={p.key} className="flex items-center gap-1.5">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                  isDone
                    ? 'bg-brand-mint text-white'
                    : isCurrent
                    ? 'bg-brand-coral text-white shadow-sm shadow-brand-coral/40'
                    : 'bg-gray-100 text-text-muted'
                }`}
              >
                {isDone ? '✓' : idx + 1}
              </div>
              <span
                className={`text-xs font-body ${
                  isCurrent
                    ? 'font-semibold text-brand-blue'
                    : isDone
                    ? 'text-text-secondary'
                    : 'text-text-muted'
                }`}
              >
                {p.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
