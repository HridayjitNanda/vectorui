'use client';

import type { SliderConfig, AnswerValue } from '@/types/interview';
import { parseIndianBudget, formatIndianCurrency, SLIDER_BUDGET_VALUES } from '@/lib/utils/budgetUtils';

interface BudgetSliderProps {
  config: SliderConfig;
  value: AnswerValue;
  onChange: (value: number) => void;
}

export default function BudgetSlider({ config, value, onChange }: BudgetSliderProps) {
  const actualInr = parseIndianBudget(value as string | number);
  const foundIdx = SLIDER_BUDGET_VALUES.indexOf(actualInr);

  const numValue =
    typeof value === 'number' && value >= 0 && value <= 10
      ? value
      : foundIdx !== -1
      ? foundIdx
      : Math.floor((config.max - config.min) / 3);

  const percentage =
    ((numValue - config.min) / (config.max - config.min)) * 100;

  return (
    <div className="mt-8 px-1">
      {/* Current value display */}
      <div className="text-center mb-8">
        <div className="inline-flex flex-col items-center gap-1">
          <div className="inline-block bg-gradient-coral text-white px-7 py-3 rounded-2xl font-heading font-bold text-xl shadow-coral">
            {formatIndianCurrency(actualInr)}
          </div>
          <span className="text-xs text-text-muted font-body">Estimated Starting Capital</span>
        </div>
      </div>

      {/* Slider track */}
      <div className="relative mb-2">
        <input
          type="range"
          id="budget-slider"
          min={config.min}
          max={config.max}
          step={config.step}
          value={numValue}
          onChange={(e) => onChange(Number(e.target.value))}
          className="
            w-full h-2 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-7
            [&::-webkit-slider-thumb]:h-7
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-brand-coral
            [&::-webkit-slider-thumb]:shadow-coral
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:border-3
            [&::-webkit-slider-thumb]:border-white
            [&::-moz-range-thumb]:w-7
            [&::-moz-range-thumb]:h-7
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-brand-coral
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-white
            [&::-moz-range-thumb]:cursor-pointer
          "
          style={{
            background: `linear-gradient(to right, #FF6B35 0%, #FF6B35 ${percentage}%, #E5E7EB ${percentage}%, #E5E7EB 100%)`,
          }}
        />
      </div>

      {/* Min / Max labels */}
      <div className="flex justify-between mt-2 mb-4">
        <span className="text-xs text-text-muted font-body">
          {config.marks[0]?.label}
        </span>
        <span className="text-xs text-text-muted font-body">
          {config.marks[config.marks.length - 1]?.label}
        </span>
      </div>

      {/* Marks grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
        {config.marks
          .filter((_, i) => i % Math.ceil(config.marks.length / 6) === 0)
          .map((mark) => (
            <button
              key={mark.value}
              onClick={() => onChange(mark.value)}
              className={`py-1.5 px-2 rounded-xl text-xs font-body font-medium text-center transition-all duration-200 cursor-pointer
                ${
                  numValue === mark.value
                    ? 'bg-brand-coral/10 text-brand-coral border border-brand-coral/30'
                    : 'bg-gray-50 text-text-muted border border-transparent hover:bg-gray-100'
                }`}
            >
              {mark.label}
            </button>
          ))}
      </div>
    </div>
  );
}
