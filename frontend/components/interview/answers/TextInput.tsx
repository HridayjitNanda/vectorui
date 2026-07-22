'use client';

import type { AnswerValue } from '@/types/interview';

interface TextInputProps {
  value: AnswerValue;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}

const MAX_CHARS = 500;

export default function TextInput({
  value,
  onChange,
  placeholder = 'Type your answer here...',
  multiline = false,
}: TextInputProps) {
  const strValue = typeof value === 'string' ? value : '';
  const charCount = strValue.length;

  const baseClass = `
    w-full mt-5 px-5 py-4 bg-white border-2 border-gray-100 rounded-2xl
    font-body text-brand-blue text-base leading-relaxed
    placeholder:text-gray-300
    focus:outline-none focus:border-brand-coral
    transition-colors duration-200 resize-none
  `;

  if (multiline) {
    return (
      <div className="mt-5">
        <textarea
          value={strValue}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
          placeholder={placeholder}
          rows={4}
          className={`${baseClass} mt-0`}
        />
        <div className="flex justify-end mt-1">
          <span
            className={`text-xs font-body ${
              charCount > MAX_CHARS * 0.85 ? 'text-brand-coral' : 'text-text-muted'
            }`}
          >
            {charCount}/{MAX_CHARS}
          </span>
        </div>
      </div>
    );
  }

  return (
    <input
      type="text"
      value={strValue}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={baseClass}
    />
  );
}
