'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Building2, TrendingUp, MapPin, Package,
  Wallet, Target, Rocket, ShieldAlert, GitCompare,
  Sparkles, History, Settings, ChevronLeft, ChevronRight, Users, CheckSquare, Calendar,
  Zap, FileText, Palette, Plug, Mail, Brain, Globe, Scale, Briefcase,
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { getWorkspaceMode } from '@/lib/adaptive/modeStore';

export default function WorkspaceSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed } = useWorkspace();
  const mode = typeof window !== 'undefined' ? getWorkspaceMode() : 'solo';

  const navGroups = [
    {
      label: 'Overview',
      items: [
        { href: '/workspace',          icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/workspace/overview', icon: Building2,       label: 'Business Overview' },
      ],
    },
    {
      label: 'Execution Platform',
      items: [
        { href: '/workspace/actions',      icon: Zap,      label: 'Action Center' },
        { href: '/workspace/documents',    icon: FileText, label: 'Documents & Decks' },
        { href: '/workspace/emails',       icon: Mail,     label: 'Email Generator' },
        { href: '/workspace/branding',     icon: Palette,  label: 'Branding & Content' },
        { href: '/workspace/integrations', icon: Plug,     label: 'Integrations Hub' },
      ],
    },
    ...(mode === 'team'
      ? [
          {
            label: 'Collaboration',
            items: [
              { href: '/workspace/team',     icon: Users,       label: 'Team Overview' },
              { href: '/workspace/tasks',    icon: CheckSquare, label: 'Kanban Tasks' },
              { href: '/workspace/meetings', icon: Calendar,    label: 'Team Meetings' },
            ],
          },
        ]
      : []),
    {
      label: 'Intelligence',
      items: [
        { href: '/workspace/intelligence', icon: Globe,        label: 'Real-World Intelligence' },
        { href: '/workspace/memory',       icon: Brain,        label: 'Vector Memory' },
        { href: '/workspace/market',       icon: TrendingUp,   label: 'Market Intelligence' },
        { href: '/workspace/location',     icon: MapPin,       label: 'Location Analysis' },
        { href: '/workspace/competition',  icon: Target,       label: 'Competition' },
      ],
    },
    {
      label: 'Operations',
      items: [
        { href: '/workspace/suppliers', icon: Package,     label: 'Suppliers' },
        { href: '/workspace/budget',    icon: Wallet,      label: 'Budget Planner' },
        { href: '/workspace/roadmap',   icon: Rocket,      label: 'Launch Roadmap' },
        { href: '/workspace/risks',     icon: ShieldAlert, label: 'Risk Dashboard' },
      ],
    },
    {
      label: 'Strategy',
      items: [
        { href: '/workspace/investor',   icon: Briefcase,  label: 'Investor Mode' },
        { href: '/workspace/reasoning',  icon: Scale,      label: 'AI Expert Panel' },
        { href: '/workspace/strategies', icon: GitCompare, label: 'Compare Strategies' },
        { href: '/workspace/cofounder',  icon: Sparkles,   label: 'AI Co-Founder' },
        { href: '/workspace/decisions',  icon: History,    label: 'Decision History' },
      ],
    },
  ];

  const isActive = (href: string) =>
    href === '/workspace' ? pathname === '/workspace' : pathname.startsWith(href);

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 60 : 240 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="flex-shrink-0 h-screen bg-ws-sidebar border-r border-gray-100 flex flex-col z-30 relative overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center h-14 px-4 border-b border-gray-100 flex-shrink-0">
        <Link href="/workspace" className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-coral flex items-center justify-center flex-shrink-0 shadow-coral">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
              <path d="M3 4L10 16L17 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="10" cy="10" r="2.5" fill="white"/>
            </svg>
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="font-heading font-extrabold text-brand-blue text-base truncate overflow-hidden"
              >
                Vector
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-5">
        {navGroups.map(group => (
          <div key={group.label}>
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.p
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="px-2 mb-1 text-[10px] font-heading font-bold uppercase tracking-widest text-gray-400"
                >
                  {group.label}
                </motion.p>
              )}
            </AnimatePresence>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.97 }}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer transition-colors duration-150 ${
                        active
                          ? 'bg-ws-active text-ws-active-text font-semibold'
                          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                      }`}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon size={16} className="flex-shrink-0" strokeWidth={active ? 2.5 : 1.8} />
                      <AnimatePresence>
                        {!sidebarCollapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.15 }}
                            className="text-sm truncate overflow-hidden whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom: Settings + Collapse */}
      <div className="flex-shrink-0 border-t border-gray-100 p-2 space-y-0.5">
        <Link href="/workspace/settings">
          <motion.div whileHover={{ x: 2 }}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-colors duration-150 cursor-pointer ${
              pathname === '/workspace/settings'
                ? 'bg-ws-active text-ws-active-text font-semibold'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
            title={sidebarCollapsed ? 'Settings' : undefined}
          >
            <Settings size={16} strokeWidth={1.8} />
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-sm truncate overflow-hidden whitespace-nowrap">
                  Settings
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>

        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl w-full text-gray-400 hover:bg-gray-50 hover:text-gray-700 transition-colors duration-150"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-xs truncate overflow-hidden whitespace-nowrap">
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
