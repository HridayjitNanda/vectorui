'use client';

import { motion } from 'framer-motion';
import type { AnswerValue } from '@/types/interview';

interface YesNoProps {
  value: AnswerValue;
  onChange: (value: boolean) => void;
}

export default function YesNo({ value, onChange }: YesNoProps) {
  const isYes = value === true;
  const isNo = value === false;

  return (
    <div className="mt-5 grid grid-cols-2 gap-4">
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onChange(true)}
        className={`p-6 rounded-2xl border-2 font-heading font-bold text-lg flex flex-col items-center gap-2 transition-all duration-200 cursor-pointer ${
          isYes
            ? 'border-brand-mint bg-brand-mint/10 text-emerald-700 shadow-md shadow-brand-mint/20'
            : 'border-gray-100 bg-white text-brand-blue hover:border-gray-200'
        }`}
      >
        <span className="text-3xl">👍</span>
        <span>YES</span>
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onChange(false)}
        className={`p-6 rounded-2xl border-2 font-heading font-bold text-lg flex flex-col items-center gap-2 transition-all duration-200 cursor-pointer ${
          isNo
            ? 'border-brand-coral bg-brand-coral/10 text-brand-coral shadow-md shadow-brand-coral/20'
            : 'border-gray-100 bg-white text-brand-blue hover:border-gray-200'
        }`}
      >
        <span className="text-3xl">👎</span>
        <span>NO</span>
      </motion.button>
    </div>
  );
}
