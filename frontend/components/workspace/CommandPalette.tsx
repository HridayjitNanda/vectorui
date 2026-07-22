'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, Building2, TrendingUp, MapPin, Package, Wallet, Target, Rocket, ShieldAlert, GitCompare, Sparkles, History, Settings, ArrowRight } from 'lucide-react';

const PAGES = [
  { href: '/workspace',             label: 'Dashboard',           icon: LayoutDashboard, desc: 'Business health overview' },
  { href: '/workspace/overview',    label: 'Business Overview',   icon: Building2,       desc: 'Goals, USP, business model' },
  { href: '/workspace/market',      label: 'Market Intelligence', icon: TrendingUp,      desc: 'Demand, trends, segments' },
  { href: '/workspace/location',    label: 'Location Analysis',   icon: MapPin,          desc: 'Areas, rent, foot traffic' },
  { href: '/workspace/suppliers',   label: 'Suppliers',           icon: Package,         desc: 'Vendor database & ratings' },
  { href: '/workspace/budget',      label: 'Budget Planner',      icon: Wallet,          desc: 'Allocation & categories' },
  { href: '/workspace/competition', label: 'Competition',         icon: Target,          desc: 'Competitors & market gaps' },
  { href: '/workspace/roadmap',     label: 'Launch Roadmap',      icon: Rocket,          desc: 'Week-by-week milestones' },
  { href: '/workspace/risks',       label: 'Risk Dashboard',      icon: ShieldAlert,     desc: 'Risk scores & mitigation' },
  { href: '/workspace/strategies',  label: 'Compare Strategies',  icon: GitCompare,      desc: 'Conservative vs aggressive' },
  { href: '/workspace/advisor',     label: 'AI Advisor',          icon: Sparkles,        desc: 'Expert recommendations' },
  { href: '/workspace/decisions',   label: 'Decision History',    icon: History,         desc: 'Version timeline' },
  { href: '/workspace/settings',    label: 'Settings',            icon: Settings,        desc: 'Preferences & export' },
];

interface Props { open: boolean; onClose: () => void; }

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = PAGES.filter(p =>
    p.label.toLowerCase().includes(query.toLowerCase()) ||
    p.desc.toLowerCase().includes(query.toLowerCase())
  );

  const navigate = useCallback((href: string) => {
    router.push(href);
    onClose();
    setQuery('');
    setSelected(0);
  }, [router, onClose]);

  // Global keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (open) onClose(); else {
          // open is handled by parent
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelected(0);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
      if (e.key === 'Enter' && filtered[selected]) { navigate(filtered[selected].href); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, filtered, selected, navigate, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50" onClick={onClose} />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg bg-white rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.18)] border border-gray-100 z-50 overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100">
              <Search size={16} className="text-gray-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setSelected(0); }}
                placeholder="Search pages, insights, features…"
                className="flex-1 text-sm font-body text-brand-blue placeholder-gray-400 outline-none bg-transparent"
              />
              <kbd className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-mono">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <p className="text-center text-sm text-gray-400 py-8 font-body">No results for &ldquo;{query}&rdquo;</p>
              )}
              {filtered.map((page, idx) => {
                const Icon = page.icon;
                return (
                  <button key={page.href} onClick={() => navigate(page.href)}
                    onMouseEnter={() => setSelected(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 transition-colors text-left ${
                      selected === idx ? 'bg-ws-active' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      selected === idx ? 'bg-brand-coral/10' : 'bg-gray-100'
                    }`}>
                      <Icon size={15} className={selected === idx ? 'text-brand-coral' : 'text-gray-500'} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-heading font-semibold truncate ${selected === idx ? 'text-ws-active-text' : 'text-brand-blue'}`}>
                        {page.label}
                      </p>
                      <p className="text-xs text-gray-400 truncate">{page.desc}</p>
                    </div>
                    {selected === idx && <ArrowRight size={14} className="text-brand-coral flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-gray-100 flex items-center gap-4 text-[10px] text-gray-400 font-body">
              <span><kbd className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">↵</kbd> open</span>
              <span><kbd className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">esc</kbd> close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
