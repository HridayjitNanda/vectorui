'use client';

import type { AnswerValue } from '@/types/interview';

interface DatePickerProps {
  value: AnswerValue;
  onChange: (value: string) => void;
}

const timeframes = [
  { label: 'Within 1 Month', value: '1-month', emoji: '⚡' },
  { label: 'In 1–3 Months', value: '1-3-months', emoji: '🚀' },
  { label: 'In 3–6 Months', value: '3-6-months', emoji: '📅' },
  { label: '6+ Months', value: '6-plus-months', emoji: '🎯' },
];

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const strValue = typeof value === 'string' ? value : '';

  return (
    <div className="mt-5 space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {timeframes.map((tf) => {
          const isSelected = strValue === tf.value;
          return (
            <button
              key={tf.value}
              type="button"
              onClick={() => onChange(tf.value)}
              className={`p-4 rounded-2xl border-2 text-left font-body transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-brand-coral bg-brand-coral/5 text-brand-coral font-semibold'
                  : 'border-gray-100 bg-white hover:border-gray-200 text-brand-blue'
              }`}
            >
              <span className="text-xl mb-1 block">{tf.emoji}</span>
              <span className="text-sm">{tf.label}</span>
            </button>
          );
        })}
      </div>

      <div className="pt-2">
        <label className="block text-xs font-body text-text-muted mb-1.5">
          Or select a specific date:
        </label>
        <input
          type="date"
          value={strValue.includes('-') && strValue.length === 10 ? strValue : ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 bg-white border-2 border-gray-100 rounded-xl font-body text-brand-blue text-sm focus:outline-none focus:border-brand-coral transition-colors cursor-pointer"
        />
      </div>
    </div>
  );
}
