'use client';

import { motion } from 'framer-motion';
import type { QuestionOption, AnswerValue } from '@/types/interview';

interface MultiSelectProps {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: string[]) => void;
  maxSelections?: number;
}

export default function MultiSelect({
  options,
  value,
  onChange,
  maxSelections,
}: MultiSelectProps) {
  const selected = Array.isArray(value) ? value : [];

  const toggle = (optValue: string) => {
    if (selected.includes(optValue)) {
      onChange(selected.filter((v) => v !== optValue));
    } else {
      if (maxSelections && selected.length >= maxSelections) return;
      onChange([...selected, optValue]);
    }
  };

  return (
    <div className="mt-5">
      {maxSelections && (
        <p className="text-xs text-text-muted mb-3 font-body">
          Select up to {maxSelections} options&nbsp;
          <span className="text-brand-coral font-semibold">
            ({selected.length}/{maxSelections})
          </span>
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {options.map((option) => {
          const isSelected = selected.includes(option.value);
          const isDisabled =
            !isSelected && !!maxSelections && selected.length >= maxSelections;

          return (
            <motion.button
              key={option.value}
              whileHover={!isDisabled ? { scale: 1.02, y: -1 } : {}}
              whileTap={!isDisabled ? { scale: 0.97 } : {}}
              onClick={() => toggle(option.value)}
              id={`multi-${option.value}`}
              disabled={isDisabled}
              className={`flex items-center gap-2.5 p-3.5 rounded-2xl border-2 text-left transition-all duration-200
                ${
                  isSelected
                    ? 'border-brand-coral bg-brand-coral/5'
                    : isDisabled
                    ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                    : 'border-gray-100 bg-white hover:border-gray-200 cursor-pointer'
                }`}
            >
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors
                  ${isSelected ? 'bg-brand-coral border-brand-coral' : 'border-gray-300 bg-white'}`}
              >
                {isSelected && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                  >
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </div>
              {option.emoji && (
                <span className="text-base leading-none">{option.emoji}</span>
              )}
              <span
                className={`font-body text-sm font-medium leading-tight ${
                  isSelected ? 'text-brand-coral' : 'text-brand-blue'
                }`}
              >
                {option.label}
              </span>
            </motion.button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-xs text-brand-coral font-body font-medium"
        >
          {selected.length} selected
        </motion.p>
      )}
    </div>
  );
}
