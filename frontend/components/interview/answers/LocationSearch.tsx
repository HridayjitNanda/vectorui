'use client';

import { useState } from 'react';
import type { AnswerValue } from '@/types/interview';

interface LocationSearchProps {
  value: AnswerValue;
  onChange: (value: string) => void;
}

const POPULAR_CITIES = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Chandigarh',
];

export default function LocationSearch({ value, onChange }: LocationSearchProps) {
  const strValue = typeof value === 'string' ? value : '';
  const [query, setQuery] = useState(strValue);

  const handleSelect = (city: string) => {
    setQuery(city);
    onChange(city);
  };

  const filteredCities = POPULAR_CITIES.filter((c) =>
    c.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mt-5 space-y-4">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onChange(e.target.value);
          }}
          placeholder="Search city or enter custom location..."
          className="w-full px-5 py-4 bg-white border-2 border-gray-100 rounded-2xl font-body text-brand-blue text-base placeholder:text-gray-300 focus:outline-none focus:border-brand-coral transition-colors"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl">📍</span>
      </div>

      <div>
        <p className="text-xs font-body text-text-muted mb-2">Popular Cities:</p>
        <div className="flex flex-wrap gap-2">
          {filteredCities.map((city) => {
            const isSelected = strValue.toLowerCase() === city.toLowerCase();
            return (
              <button
                key={city}
                type="button"
                onClick={() => handleSelect(city)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-coral text-white shadow-sm shadow-brand-coral/30'
                    : 'bg-white border border-gray-200 text-brand-blue hover:border-brand-coral/50'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
