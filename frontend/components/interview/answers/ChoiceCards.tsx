'use client';

import { motion } from 'framer-motion';
import type { QuestionOption, AnswerValue } from '@/types/interview';

interface ChoiceCardsProps {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: string) => void;
}

export default function ChoiceCards({ options, value, onChange }: ChoiceCardsProps) {
  const colClass =
    options.length <= 2
      ? 'grid-cols-2'
      : options.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : options.length <= 4
      ? 'grid-cols-2'
      : 'grid-cols-2 sm:grid-cols-3';

  return (
    <div className={`grid ${colClass} gap-3 mt-5`}>
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <motion.button
            key={option.value}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(option.value)}
            id={`choice-${option.value}`}
            className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer
              ${
                selected
                  ? 'border-brand-coral bg-brand-coral/5 shadow-md shadow-brand-coral/20'
                  : 'border-gray-100 bg-white hover:border-brand-coral/30 hover:shadow-soft'
              }`}
          >
            {selected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className="absolute top-3 right-3 w-5 h-5 rounded-full bg-brand-coral flex items-center justify-center"
              >
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            )}

            {option.emoji && (
              <span className="text-2xl mb-2 block leading-none">{option.emoji}</span>
            )}
            <div
              className={`font-heading font-semibold text-sm leading-tight ${
                selected ? 'text-brand-coral' : 'text-brand-blue'
              }`}
            >
              {option.label}
            </div>
            {option.description && (
              <div className="text-xs text-text-muted mt-1 font-body leading-snug">
                {option.description}
              </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
