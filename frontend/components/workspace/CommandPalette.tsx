'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, LayoutDashboard, Building2, TrendingUp, MapPin, Package,
  Wallet, Target, Rocket, ShieldAlert, GitCompare, Sparkles, History,
  Settings, Zap, FileText, Palette, Plug, Mail, Brain, Globe, Scale, Briefcase, Users, CheckSquare, Calendar
} from 'lucide-react';

const CAPABILITIES = [
  { href: '/workspace', label: 'Command Center', icon: LayoutDashboard, category: 'Core', desc: 'Main AI workspace landing' },
  { href: '/workspace/overview', label: 'Business Profile', icon: Building2, category: 'Business', desc: 'Goals, USP, current status' },
  
  // Execution Hub
  { href: '/workspace/actions', label: 'Action Center', icon: Zap, category: 'Execution', desc: 'High priority tasks & actions' },
  { href: '/workspace/roadmap', label: 'Launch Roadmap', icon: Rocket, category: 'Execution', desc: 'Week-by-week execution milestones' },
  { href: '/workspace/suppliers', label: 'Supplier Sourcing Database', icon: Package, category: 'Execution', desc: 'Find & compare regional vendors' },
  { href: '/workspace/budget', label: 'Review Budget & Capital', icon: Wallet, category: 'Execution', desc: 'Allocate funds & financial planning' },
  { href: '/workspace/documents', label: 'Documents & Decks Generator', icon: FileText, category: 'Execution', desc: 'Export PDF business plan' },
  { href: '/workspace/emails', label: 'Outreach Email Generator', icon: Mail, category: 'Execution', desc: 'Draft supplier & vendor cold emails' },

  // Vector Intelligence
  { href: '/workspace/intelligence', label: 'Real-World Intelligence', icon: Globe, category: 'Intelligence', desc: 'GIS map pins, MSME open data' },
  { href: '/workspace/memory', label: 'Vector Memory Engine', icon: Brain, category: 'Intelligence', desc: 'Learned preferences & confidence trends' },
  { href: '/workspace/market', label: 'Market Intelligence & Demand', icon: TrendingUp, category: 'Intelligence', desc: 'TAM/SAM/SOM demand & trends' },
  { href: '/workspace/competition', label: 'Analyze Competitors & Reviews', icon: Target, category: 'Intelligence', desc: 'Competitor complaint pattern gaps' },
  { href: '/workspace/location', label: 'Location Analysis & Foot Traffic', icon: MapPin, category: 'Intelligence', desc: 'Commercial retail & rent estimates' },

  // Strategy Studio
  { href: '/workspace/reasoning', label: 'AI Expert Panel Debate', icon: Scale, category: 'Strategy', desc: '7 domain advisors debate decisions' },
  { href: '/workspace/investor', label: 'Generate Investor Pitch Deck', icon: Briefcase, category: 'Strategy', desc: '12-slide presentation & simulator' },
  { href: '/workspace/branding', label: 'Create Marketing & Brand Kit', icon: Palette, category: 'Strategy', desc: 'Brand identity & social content' },
  { href: '/workspace/strategies', label: 'Compare Business Strategies', icon: GitCompare, category: 'Strategy', desc: 'Conservative vs aggressive launch' },
  { href: '/workspace/decisions', label: 'Decision History Timeline', icon: History, category: 'Strategy', desc: 'Audited log of business choices' },
  { href: '/workspace/cofounder', label: 'AI Co-Founder Chat', icon: Sparkles, category: 'Strategy', desc: 'Contextual AI strategy partner' },

  // Collaboration & System
  { href: '/workspace/team', label: 'Team Overview', icon: Users, category: 'Collaboration', desc: 'Workload distribution & roles' },
  { href: '/workspace/tasks', label: 'Kanban Tasks Board', icon: CheckSquare, category: 'Collaboration', desc: 'Task management & assignments' },
  { href: '/workspace/meetings', label: 'Team Strategy Meetings', icon: Calendar, category: 'Collaboration', desc: 'Automated meeting agendas' },
  { href: '/workspace/integrations', label: 'Integrations Hub', icon: Plug, category: 'System', desc: 'Shopify, Stripe, Notion, Google' },
  { href: '/workspace/settings', label: 'Workspace Settings', icon: Settings, category: 'System', desc: 'Preferences & account config' },
];

interface Props { open: boolean; onClose: () => void; }

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = CAPABILITIES.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.desc.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  const navigate = useCallback((href: string) => {
    router.push(href);
    onClose();
    setQuery('');
    setSelected(0);
  }, [router, onClose]);

  // Global keyboard shortcut ⌘K / Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (open) onClose(); else {
          // Trigger open in parent handler if needed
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
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1E1E2A]/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Raycast Poster Command Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-full max-w-xl bg-[#FFF9EF] rounded-3xl border-3 border-[#1E1E2A] shadow-[8px_8px_0px_#1E1E2A] z-50 overflow-hidden"
          >
            {/* Header Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-[#1E1E2A] bg-white">
              <Search size={18} className="text-[#FF7B6B]" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setSelected(0); }}
                placeholder="Search any AI capability (e.g., 'Generate pitch', 'Analyze competitors')..."
                className="w-full text-sm font-heading font-extrabold text-[#1E1E2A] bg-transparent outline-none placeholder:text-[#1E1E2A]/50"
              />
              <kbd className="text-[10px] font-mono bg-[#FFD84D] text-[#1E1E2A] px-2 py-1 rounded-md border border-[#1E1E2A]">ESC</kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[360px] overflow-y-auto p-3 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSel = idx === selected;
                  return (
                    <div
                      key={item.href + item.label}
                      onClick={() => navigate(item.href)}
                      onMouseEnter={() => setSelected(idx)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl cursor-pointer transition-all ${
                        isSel
                          ? 'bg-[#FF7B6B] text-white border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A]'
                          : 'hover:bg-[#FFD6B8]/40 text-[#1E1E2A]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} className="flex-shrink-0" />
                        <div>
                          <p className="font-heading font-extrabold text-xs leading-none">{item.label}</p>
                          <p className={`text-[10px] font-body mt-0.5 ${isSel ? 'text-white/90' : 'text-[#1E1E2A]/70'}`}>{item.desc}</p>
                        </div>
                      </div>
                      <span className={`text-[9px] font-heading font-extrabold uppercase px-2 py-0.5 rounded-md border ${
                        isSel ? 'bg-white text-[#1E1E2A] border-[#1E1E2A]' : 'bg-[#FFD84D] text-[#1E1E2A] border-[#1E1E2A]'
                      }`}>
                        {item.category}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs font-body text-[#1E1E2A]/60">
                  No matching AI capabilities found for &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 border-t-2 border-[#1E1E2A] bg-[#FFF1D6] flex items-center justify-between text-[10px] font-heading font-bold text-[#1E1E2A]">
              <span>Vector Raycast Menu ✦</span>
              <span>Use ↑ ↓ to navigate, ↵ to select</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
