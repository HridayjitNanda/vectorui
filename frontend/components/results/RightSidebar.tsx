'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, Navigation } from 'lucide-react';

interface RightSidebarProps {
  score: number;
}

const NAV_SECTIONS = [
  { id: 'summary', label: '1. Business Summary' },
  { id: 'market-research', label: '2. Market Research' },
  { id: 'location-intel', label: '3. Location Intelligence' },
  { id: 'suppliers', label: '4. Suppliers' },
  { id: 'budget', label: '5. Budget Allocation' },
  { id: 'competition', label: '6. Competition Analysis' },
  { id: 'risks', label: '7. Risk Analysis' },
  { id: 'roadmap', label: '8. Launch Roadmap' },
  { id: 'recommendations', label: '9. AI Recommendations' },
  { id: 'if-i-were-you', label: '10. If I Were You' },
  { id: 'alternatives', label: '11. Alternatives' },
  { id: 'simulator', label: '12. What-If Simulator' },
];

const INITIAL_CHECKLIST = [
  { id: 'chk-1', text: 'Review business model & target market', done: true },
  { id: 'chk-2', text: 'Validate supplier pricing & MOQs', done: true },
  { id: 'chk-3', text: 'Check local competition gaps', done: true },
  { id: 'chk-4', text: 'Approve budget allocation plan', done: false },
  { id: 'chk-5', text: 'Finalize Week 1 roadmap tasks', done: false },
];

export default function RightSidebar({ score }: RightSidebarProps) {
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);

  const completedCount = checklist.filter((item) => item.done).length;
  const completionPercent = Math.round((completedCount / checklist.length) * 100);

  const toggleCheck = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="sticky top-24 space-y-6">
      {/* Score Card */}
      <div className="bg-gradient-blue text-white rounded-3xl p-6 shadow-card relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-brand-coral/20 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-heading font-semibold uppercase tracking-wider text-brand-yellow">
            Readiness Index
          </span>
          <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-full font-body text-white/80">
            AI Verified
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-heading font-extrabold text-5xl text-white">
            {score}
          </span>
          <span className="font-heading font-bold text-xl text-brand-yellow">/ 100</span>
        </div>

        <p className="text-xs font-body text-white/70">
          Generated using AI Business Analysis & real market benchmarks.
        </p>
      </div>

      {/* Checklist Card */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-white/80">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-base text-brand-blue flex items-center gap-2">
            <CheckCircle2 size={18} className="text-brand-coral" />
            <span>Launch Checklist</span>
          </h3>
          <span className="text-xs font-heading font-bold text-brand-coral bg-brand-coral/10 px-2 py-0.5 rounded-full">
            {completionPercent}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-brand-coral rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="space-y-2.5">
          {checklist.map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-2.5 cursor-pointer group select-none"
            >
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleCheck(item.id)}
                className="mt-0.5 accent-brand-coral rounded cursor-pointer"
              />
              <span
                className={`text-xs font-body leading-tight transition-colors ${
                  item.done
                    ? 'line-through text-text-muted'
                    : 'text-brand-blue group-hover:text-brand-coral'
                }`}
              >
                {item.text}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Navigation Card */}
      <div className="bg-white rounded-3xl p-6 shadow-card border border-white/80">
        <h3 className="font-heading font-bold text-base text-brand-blue flex items-center gap-2 mb-4">
          <Navigation size={18} className="text-brand-blue" />
          <span>Quick Navigation</span>
        </h3>

        <nav className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
          {NAV_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="w-full text-left px-3 py-1.5 rounded-xl font-body text-xs text-text-secondary hover:text-brand-coral hover:bg-brand-coral/5 transition-colors truncate cursor-pointer"
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Export Action Card */}
      <div className="bg-white rounded-3xl p-5 shadow-card border border-white/80 text-center">
        <button
          type="button"
          disabled
          className="w-full py-3 bg-gray-100 text-gray-400 font-heading font-semibold text-sm rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed opacity-75"
        >
          <Download size={16} />
          <span>Export Business Plan (PDF)</span>
        </button>
        <p className="text-[11px] text-text-muted font-body mt-2">
          PDF export feature unlocks in Phase 4.
        </p>
      </div>
    </aside>
  );
}
