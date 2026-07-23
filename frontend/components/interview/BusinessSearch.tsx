'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Coffee, Laptop, Shirt, ShoppingBag, HeartPulse, GraduationCap, Lightbulb } from 'lucide-react';

interface BusinessSearchProps {
  onSubmit: (business: string) => void;
}

const CATEGORIES = [
  { label: 'Food & Beverage', example: 'Specialty Coffee Roastery & Cafe', icon: Coffee, emoji: '☕', bg: 'bg-[#FFD6B8]' },
  { label: 'SaaS / AI Software', example: 'B2B AI Customer Retention Tool', icon: Laptop, emoji: '💻', bg: 'bg-[#4FC3C8]/30' },
  { label: 'D2C & Fashion Brand', example: 'Sustainable Organic Apparel Brand', icon: Shirt, emoji: '👕', bg: 'bg-[#FFD84D]' },
  { label: 'Marketplace & Platform', example: 'Hyper-Local Service Marketplace', icon: ShoppingBag, emoji: '🛒', bg: 'bg-[#FFF1D6]' },
  { label: 'Healthcare & Wellness', example: 'Fitness Studio & Wellness Tech', icon: HeartPulse, emoji: '🏥', bg: 'bg-[#FF7B6B]/20' },
  { label: 'Education & EdTech', example: 'Online Skill Academy & Cohort', icon: GraduationCap, emoji: '🎓', bg: 'bg-[#FFD6B8]' },
];

export default function BusinessSearch({ onSubmit }: BusinessSearchProps) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [customIdea, setCustomIdea] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const finalValue = customIdea.trim() || selectedCategory;
    if (!finalValue) return;
    onSubmit(finalValue);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="max-w-3xl mx-auto space-y-8 py-6 px-4"
    >
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FFD84D] text-[#1E1E2A] rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase -rotate-1">
          <Sparkles size={14} className="text-[#FF7B6B]" />
          <span>Step 1 of 2 · Startup Definition</span>
        </span>

        <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-[#1E1E2A] leading-tight">
          What type of startup are <span className="text-[#FF7B6B]">you building?</span>
        </h1>

        <p className="font-body text-[#1E1E2A]/80 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          Select a category below or type your custom startup idea. Vector will tailor the entire execution strategy to your specific model.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.label && !customIdea;
          return (
            <motion.button
              key={cat.label}
              type="button"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setSelectedCategory(cat.label);
                setCustomIdea(cat.example);
              }}
              className={`p-5 rounded-3xl border-3 border-[#1E1E2A] text-left transition-all relative flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-[#FF7B6B] text-white shadow-[6px_6px_0px_#1E1E2A] -translate-y-1'
                  : 'bg-white text-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] hover:bg-[#FFF9EF]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-2xl border-2 border-[#1E1E2A] flex items-center justify-center text-lg ${cat.bg}`}>
                  <span>{cat.emoji}</span>
                </div>
                {isSelected && (
                  <span className="text-[10px] font-heading font-black uppercase px-2 py-0.5 rounded-md bg-[#FFD84D] text-[#1E1E2A] border border-[#1E1E2A]">
                    Selected
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-heading font-black text-base leading-snug">{cat.label}</h3>
                <p className={`text-xs font-body mt-1 line-clamp-1 ${isSelected ? 'text-white/80' : 'text-[#1E1E2A]/70'}`}>
                  e.g. {cat.example}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Input Box for Custom Concept / Business Name */}
      <form onSubmit={handleSubmit} className="bg-white border-3 border-[#1E1E2A] rounded-3xl p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-4">
        <label className="block text-xs font-heading font-black uppercase text-[#1E1E2A]/70 tracking-wider">
          Or Enter Your Business Idea / Venture Name
        </label>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={customIdea}
            onChange={(e) => {
              setCustomIdea(e.target.value);
              setSelectedCategory('');
            }}
            placeholder="e.g. Specialty Coffee Roastery, B2B AI Tool, Streetwear Brand..."
            className="flex-1 px-5 py-3.5 bg-[#FFF1D6] text-[#1E1E2A] font-body text-sm rounded-2xl border-2 border-[#1E1E2A] focus:outline-none focus:bg-white placeholder:text-[#1E1E2A]/40"
          />

          <button
            type="submit"
            disabled={!customIdea.trim() && !selectedCategory}
            className="px-7 py-3.5 bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-black text-xs uppercase tracking-wider rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] disabled:opacity-40 transition-all flex items-center justify-center gap-2"
          >
            <span>Continue →</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
