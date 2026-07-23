'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Building2, TrendingUp, MapPin, Package,
  Wallet, Target, Rocket, GitCompare,
  Sparkles, History, Settings, ChevronLeft, ChevronRight, Users, CheckSquare, Calendar,
  Zap, FileText, Palette, Plug, Mail, Brain, Globe, Scale, Briefcase, ChevronDown,
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { getWorkspaceMode } from '@/lib/adaptive/modeStore';

interface NavSubItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

interface NavSection {
  id: string;
  groupLabel: string;
  mainHref: string;
  mainLabel: string;
  mainIcon: React.ElementType;
  subItems?: NavSubItem[];
}

export default function WorkspaceSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed } = useWorkspace();
  const mode = typeof window !== 'undefined' ? getWorkspaceMode() : 'solo';

  // Track expanded parent hubs
  const [expandedHubs, setExpandedHubs] = useState<Record<string, boolean>>({
    execution: pathname.startsWith('/workspace/actions') || pathname.startsWith('/workspace/roadmap') || pathname.startsWith('/workspace/suppliers') || pathname.startsWith('/workspace/budget') || pathname.startsWith('/workspace/documents') || pathname.startsWith('/workspace/emails'),
    intelligence: pathname.startsWith('/workspace/intelligence') || pathname.startsWith('/workspace/memory') || pathname.startsWith('/workspace/market') || pathname.startsWith('/workspace/competition') || pathname.startsWith('/workspace/location'),
    strategy: pathname.startsWith('/workspace/reasoning') || pathname.startsWith('/workspace/investor') || pathname.startsWith('/workspace/branding') || pathname.startsWith('/workspace/strategies') || pathname.startsWith('/workspace/decisions') || pathname.startsWith('/workspace/cofounder'),
  });

  const toggleHub = (hubId: string) => {
    setExpandedHubs((prev) => ({ ...prev, [hubId]: !prev[hubId] }));
  };

  const sections: NavSection[] = [
    {
      id: 'core',
      groupLabel: 'CORE',
      mainHref: '/workspace',
      mainLabel: 'Command Center',
      mainIcon: LayoutDashboard,
    },
    {
      id: 'business',
      groupLabel: 'BUSINESS',
      mainHref: '/workspace/overview',
      mainLabel: 'Business Profile',
      mainIcon: Building2,
    },
    {
      id: 'execution',
      groupLabel: 'EXECUTION',
      mainHref: '/workspace/actions',
      mainLabel: 'Execution Hub',
      mainIcon: Rocket,
      subItems: [
        { href: '/workspace/actions', icon: Zap, label: 'Action Center' },
        { href: '/workspace/roadmap', icon: Rocket, label: 'Launch Roadmap' },
        { href: '/workspace/suppliers', icon: Package, label: 'Suppliers' },
        { href: '/workspace/budget', icon: Wallet, label: 'Budget Planner' },
        { href: '/workspace/documents', icon: FileText, label: 'Documents & Decks' },
        { href: '/workspace/emails', icon: Mail, label: 'Email Generator' },
      ],
    },
    {
      id: 'intelligence',
      groupLabel: 'INTELLIGENCE',
      mainHref: '/workspace/intelligence',
      mainLabel: 'Vector Intelligence',
      mainIcon: Brain,
      subItems: [
        { href: '/workspace/intelligence', icon: Globe, label: 'Real-World Intel' },
        { href: '/workspace/memory', icon: Brain, label: 'Vector Memory' },
        { href: '/workspace/market', icon: TrendingUp, label: 'Market Intelligence' },
        { href: '/workspace/competition', icon: Target, label: 'Competitor Analysis' },
        { href: '/workspace/location', icon: MapPin, label: 'Location Analysis' },
      ],
    },
    {
      id: 'strategy',
      groupLabel: 'STRATEGY',
      mainHref: '/workspace/reasoning',
      mainLabel: 'Strategy Studio',
      mainIcon: Sparkles,
      subItems: [
        { href: '/workspace/reasoning', icon: Scale, label: 'AI Expert Panel' },
        { href: '/workspace/investor', icon: Briefcase, label: 'Investor Mode' },
        { href: '/workspace/branding', icon: Palette, label: 'Branding & Content' },
        { href: '/workspace/strategies', icon: GitCompare, label: 'Compare Strategies' },
        { href: '/workspace/decisions', icon: History, label: 'Decision History' },
        { href: '/workspace/cofounder', icon: Sparkles, label: 'AI Co-Founder' },
      ],
    },
    ...(mode === 'team'
      ? [
          {
            id: 'team',
            groupLabel: 'COLLABORATION',
            mainHref: '/workspace/team',
            mainLabel: 'Team Operating System',
            mainIcon: Users,
            subItems: [
              { href: '/workspace/team', icon: Users, label: 'Team Overview' },
              { href: '/workspace/tasks', icon: CheckSquare, label: 'Kanban Tasks' },
              { href: '/workspace/meetings', icon: Calendar, label: 'Team Meetings' },
            ],
          },
        ]
      : []),
  ];

  const isRouteActive = (href: string) => {
    if (href === '/workspace') return pathname === '/workspace';
    return pathname.startsWith(href);
  };

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 64 : 240 }}
      transition={{ duration: 0.22, ease: 'easeInOut' }}
      className="flex-shrink-0 h-screen bg-[#FFF9EF] border-r-2 border-[#1E1E2A] flex flex-col z-30 relative overflow-hidden"
    >
      {/* Top Header Logo */}
      <div className="flex items-center justify-between h-14 px-4 border-b-2 border-[#1E1E2A] flex-shrink-0">
        <Link href="/workspace" className="flex items-center gap-2 min-w-0">
          <div className="bg-[#FF7B6B] text-white p-1 rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center flex-shrink-0 -rotate-2">
            <Sparkles size={14} className="text-[#FFD84D]" />
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="font-heading font-extrabold text-[#1E1E2A] text-base truncate overflow-hidden"
              >
                Vector<span className="text-[#FF7B6B]">.ai</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Simplified Streamlined Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-4">
        {sections.map((section) => {
          const isMainActive = isRouteActive(section.mainHref) || (section.subItems?.some(sub => isRouteActive(sub.href)) ?? false);
          const isExpanded = expandedHubs[section.id] ?? false;
          const MainIcon = section.mainIcon;

          return (
            <div key={section.id} className="space-y-0.5">
              {!sidebarCollapsed && (
                <p className="px-2.5 mb-1 text-[9px] font-heading font-black uppercase tracking-widest text-[#1E1E2A]/60">
                  {section.groupLabel}
                </p>
              )}

              {/* Main Hub Item */}
              <div className="flex items-center justify-between group">
                <Link href={section.mainHref} className="flex-1 min-w-0">
                  <motion.div
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl cursor-pointer transition-all duration-150 ${
                      isMainActive && (!section.subItems || !isExpanded)
                        ? 'bg-[#FF7B6B] text-white font-heading font-bold border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]'
                        : isMainActive
                        ? 'bg-[#FFD6B8] text-[#1E1E2A] font-heading font-bold border-2 border-[#1E1E2A]'
                        : 'text-[#1E1E2A] font-heading font-bold hover:bg-[#FFD6B8]/50'
                    }`}
                    title={sidebarCollapsed ? section.mainLabel : undefined}
                  >
                    <MainIcon size={16} className="flex-shrink-0" strokeWidth={2.2} />
                    <AnimatePresence>
                      {!sidebarCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.15 }}
                          className="text-xs truncate overflow-hidden whitespace-nowrap"
                        >
                          {section.mainLabel}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Link>

                {/* Sub-item Expand Toggle Button */}
                {section.subItems && !sidebarCollapsed && (
                  <button
                    onClick={() => toggleHub(section.id)}
                    className="p-1 text-[#1E1E2A]/60 hover:text-[#1E1E2A] rounded-lg hover:bg-black/5"
                  >
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>

              {/* Sub-Items Collapsible Group */}
              <AnimatePresence>
                {section.subItems && isExpanded && !sidebarCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="pl-4 pt-1 space-y-0.5 border-l-2 border-[#1E1E2A]/20 ml-3"
                  >
                    {section.subItems.map((sub) => {
                      const active = isRouteActive(sub.href);
                      const SubIcon = sub.icon;
                      return (
                        <Link key={sub.href} href={sub.href}>
                          <div
                            className={`flex items-center gap-2 px-2 py-1 rounded-lg text-[11px] font-body transition-all ${
                              active
                                ? 'bg-[#FF7B6B] text-white font-bold border border-[#1E1E2A]'
                                : 'text-[#1E1E2A]/80 font-medium hover:bg-[#FFD6B8]/40 hover:text-[#1E1E2A]'
                            }`}
                          >
                            <SubIcon size={13} strokeWidth={active ? 2.2 : 1.8} />
                            <span className="truncate">{sub.label}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* AI PERSONALITY STATUS WIDGET (At Bottom of Sidebar) */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mx-2 mb-2 bg-[#FFF1D6] border-2 border-[#1E1E2A] rounded-2xl p-2.5 shadow-[2.5px_2.5px_0px_#1E1E2A] space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-heading font-black uppercase tracking-widest text-[#FF7B6B]">VECTOR AI</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-[11px] font-heading font-extrabold text-[#1E1E2A] leading-none">● Monitoring your business</p>
            <p className="text-[10px] text-[#1E1E2A]/75 font-body leading-tight">3 opportunities found today</p>
            <Link
              href="/workspace/cofounder"
              className="block text-center bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] text-[10px] font-heading font-extrabold py-1 rounded-xl border border-[#1E1E2A] shadow-[1.5px_1.5px_0px_#1E1E2A] transition-all"
            >
              Open AI Brief ✦
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer: Integrations, Settings & Collapse */}
      <div className="flex-shrink-0 border-t-2 border-[#1E1E2A] p-2 space-y-0.5 bg-[#FFF9EF]">
        <Link href="/workspace/integrations">
          <div className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            pathname === '/workspace/integrations'
              ? 'bg-[#FF7B6B] text-white font-bold border border-[#1E1E2A]'
              : 'text-[#1E1E2A]/80 hover:bg-[#FFD6B8]/40'
          }`}>
            <Plug size={15} />
            {!sidebarCollapsed && <span className="text-xs font-heading font-bold">Integrations</span>}
          </div>
        </Link>

        <Link href="/workspace/settings">
          <div className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            pathname === '/workspace/settings'
              ? 'bg-[#FF7B6B] text-white font-bold border border-[#1E1E2A]'
              : 'text-[#1E1E2A]/80 hover:bg-[#FFD6B8]/40'
          }`}>
            <Settings size={15} />
            {!sidebarCollapsed && <span className="text-xs font-heading font-bold">Settings</span>}
          </div>
        </Link>

        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl w-full text-[#1E1E2A]/60 hover:bg-[#FFD6B8]/40 hover:text-[#1E1E2A] transition-colors"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!sidebarCollapsed && <span className="text-xs font-heading font-semibold">Collapse Sidebar</span>}
        </button>
      </div>
    </motion.aside>
  );
}
