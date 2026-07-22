'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_EXAMPLES } from '@/lib/interview/businessCategories';

interface BusinessSearchProps {
  onSubmit: (business: string) => void;
}

export default function BusinessSearch({ onSubmit }: BusinessSearchProps) {
  const [input, setInput] = useState('');

  const filteredExamples = BUSINESS_EXAMPLES.filter((ex) =>
    ex.label.toLowerCase().includes(input.toLowerCase())
  );

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    onSubmit(input.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-2xl mx-auto text-center"
    >
      <span className="inline-block px-4 py-1.5 bg-brand-coral/10 text-brand-coral rounded-full text-sm font-heading font-semibold mb-4">
        ✨ Step 1 of 2
      </span>

      <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue leading-tight mb-4">
        What would you like <span className="text-gradient-coral">to build?</span>
      </h1>

      <p className="font-body text-text-secondary text-base sm:text-lg mb-8 max-w-md mx-auto">
        Tell Vector your business idea in a few words. Our AI strategist will adapt the interview to your business.
      </p>

      {/* Large Input Box */}
      <form onSubmit={handleSubmit} className="relative mb-8">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Sustainable Clothing Brand, Specialty Coffee Cafe, SaaS..."
          className="w-full px-6 py-5 bg-white border-2 border-gray-100 rounded-3xl font-body text-brand-blue text-lg sm:text-xl placeholder:text-gray-300 shadow-card focus:outline-none focus:border-brand-coral transition-all pr-36"
          autoFocus
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-3.5 bg-gradient-coral text-white font-heading font-semibold text-base rounded-2xl shadow-coral hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 transition-all cursor-pointer"
        >
          Continue →
        </button>
      </form>

      {/* Examples Chips */}
      <div>
        <p className="text-xs font-body text-text-muted mb-3 uppercase tracking-wider font-semibold">
          Or pick from popular ideas
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {filteredExamples.map((ex) => (
            <motion.button
              key={ex.label}
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setInput(ex.label);
                onSubmit(ex.label);
              }}
              className="px-4 py-2 bg-white border border-gray-100 rounded-full font-body text-sm text-brand-blue hover:border-brand-coral hover:text-brand-coral shadow-soft transition-all cursor-pointer flex items-center gap-2"
            >
              <span>{ex.emoji}</span>
              <span>{ex.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
