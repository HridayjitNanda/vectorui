'use client';

import type { QuestionOption, AnswerValue } from '@/types/interview';

interface DropdownProps {
  options: QuestionOption[];
  value: AnswerValue;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
}: DropdownProps) {
  const strValue = typeof value === 'string' ? value : '';

  return (
    <div className="mt-5 relative">
      <select
        value={strValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-5 py-4 bg-white border-2 border-gray-100 rounded-2xl font-body text-brand-blue text-base appearance-none focus:outline-none focus:border-brand-coral transition-colors cursor-pointer pr-10"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.emoji ? `${opt.emoji} ` : ''}
            {opt.label}
          </option>
        ))}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
        ▼
      </div>
    </div>
  );
}
