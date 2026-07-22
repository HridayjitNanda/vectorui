'use client';

import { motion } from 'framer-motion';
import type { QuestionOption, AnswerValue } from '@/types/interview';

interface TagSelectionProps {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: string[]) => void;
}

export default function TagSelection({ options, value, onChange }: TagSelectionProps) {
  const selected = Array.isArray(value) ? value : [];

  const toggleTag = (val: string) => {
    if (selected.includes(val)) {
      onChange(selected.filter((item) => item !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  return (
    <div className="mt-5 flex flex-wrap gap-2.5">
      {options.map((opt) => {
        const isSelected = selected.includes(opt.value);
        return (
          <motion.button
            key={opt.value}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => toggleTag(opt.value)}
            className={`px-4 py-2.5 rounded-full border-2 font-body text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              isSelected
                ? 'border-brand-coral bg-brand-coral text-white shadow-md shadow-brand-coral/20'
                : 'border-gray-100 bg-white text-brand-blue hover:border-gray-200'
            }`}
          >
            {opt.emoji && <span>{opt.emoji}</span>}
            <span>{opt.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
