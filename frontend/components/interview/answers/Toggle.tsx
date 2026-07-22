'use client';

import { motion } from 'framer-motion';
import type { AnswerValue } from '@/types/interview';

interface ToggleProps {
  value: AnswerValue;
  onChange: (value: boolean) => void;
  label?: string;
}

export default function Toggle({ value, onChange, label = 'Enable option' }: ToggleProps) {
  const isChecked = Boolean(value);

  return (
    <div className="mt-5 flex items-center justify-between p-5 bg-white border-2 border-gray-100 rounded-2xl">
      <span className="font-body text-brand-blue font-medium text-base">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        onClick={() => onChange(!isChecked)}
        className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
          isChecked ? 'bg-brand-coral' : 'bg-gray-200'
        }`}
      >
        <motion.div
          className="bg-white w-6 h-6 rounded-full shadow-md"
          animate={{ x: isChecked ? 24 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}
