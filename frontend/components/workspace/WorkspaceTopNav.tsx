'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Users, Activity, ChevronDown, Plus, LayoutGrid, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import CommandPalette from './CommandPalette';
import NotificationDropdown from '../adaptive/NotificationDropdown';
import ModeSetupModal from '../adaptive/ModeSetupModal';
import NewStartupModal from './NewStartupModal';
import { getWorkspaceMode } from '@/lib/adaptive/modeStore';

function HealthBadge({ score }: { score: number }) {
  return (
    <span className="text-xs font-heading font-extrabold px-2.5 py-0.5 rounded-full bg-[#4FC3C8] text-[#1E1E2A] border border-[#1E1E2A] shadow-[1.5px_1.5px_0px_#1E1E2A]">
      {score}% Health
    </span>
  );
}

export default function WorkspaceTopNav() {
  const { report, activeWorkspace, workspaces, switchWorkspace, saveStatus } = useWorkspace();
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [modeModalOpen, setModeModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState(getWorkspaceMode());

  return (
    <>
      <header className="h-14 flex-shrink-0 bg-[#FFF9EF] border-b-2 border-[#1E1E2A] flex items-center px-6 gap-4 z-20 justify-between">
        
        {/* Left: Workspace Selector Dropdown + Auto Save Status */}
        <div className="flex items-center gap-3 min-w-0 relative">
          
          {/* Workspace Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border-2 border-[#1E1E2A] text-[#1E1E2A] font-heading font-black text-sm shadow-[2px_2px_0px_#1E1E2A] hover:bg-[#FFD6B8]/40 transition-all"
            >
              <Sparkles size={14} className="text-[#FF7B6B]" />
              <span className="truncate max-w-[140px] sm:max-w-[200px]">
                {activeWorkspace?.name || report?.businessName || 'My Startup'}
              </span>
              <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-[#FFF9EF] border-3 border-[#1E1E2A] rounded-2xl p-2 shadow-[6px_6px_0px_#1E1E2A] z-50 space-y-1"
                >
                  <p className="px-3 py-1 text-[10px] font-heading font-black uppercase text-[#1E1E2A]/60">
                    Switch Workspace
                  </p>

                  <div className="max-h-48 overflow-y-auto space-y-1">
                    {workspaces.map((ws) => (
                      <button
                        key={ws.id}
                        onClick={() => {
                          switchWorkspace(ws.id);
                          setDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-heading font-bold text-left transition-all ${
                          ws.id === activeWorkspace?.id
                            ? 'bg-[#FF7B6B] text-white border border-[#1E1E2A]'
                            : 'text-[#1E1E2A] hover:bg-[#FFD6B8]/50'
                        }`}
                      >
                        <span className="truncate">{ws.name}</span>
                        <span className="text-[10px] opacity-80">{ws.healthScore}%</span>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-[#1E1E2A]/20 pt-1 space-y-1">
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        router.push('/onboarding');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-extrabold bg-[#FFD84D] text-[#1E1E2A] border border-[#1E1E2A] shadow-[1.5px_1.5px_0px_#1E1E2A]"
                    >
                      <Plus size={14} />
                      <span>Create New Startup</span>
                    </button>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        router.push('/workspaces');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-bold text-[#1E1E2A] hover:bg-white transition-colors"
                    >
                      <LayoutGrid size={14} />
                      <span>Manage All Workspaces</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Health Badge */}
          {report && <HealthBadge score={report.readinessScore} />}

          {/* Notion-Style Auto Save Status Badge */}
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-heading font-extrabold text-[#1E1E2A]/70 bg-[#FFF1D6] px-2.5 py-1 rounded-lg border border-[#1E1E2A]">
            {saveStatus === 'saving' ? (
              <>
                <Loader2 size={12} className="animate-spin text-[#FF7B6B]" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={12} className="text-emerald-600" />
                <span>Saved ✓</span>
              </>
            )}
          </div>
        </div>

        {/* Center: Live AI Status Indicator Badge */}
        <div className="hidden lg:flex items-center gap-2 bg-[#FFD84D] border-2 border-[#1E1E2A] px-3 py-1 rounded-xl shadow-[2px_2px_0px_#1E1E2A] -rotate-1">
          <Activity size={13} className="text-[#FF7B6B] animate-pulse" />
          <span className="text-xs font-heading font-extrabold text-[#1E1E2A]">
            AI Status: <span className="font-bold text-[#FF7B6B]">Monitoring business</span>
          </span>
        </div>

        {/* Right: Actions (Command Palette ⌘K, Mode Switcher, Notifications, Avatar) */}
        <div className="flex items-center gap-2">
          {/* Command Menu (Raycast / Linear style ⌘K) */}
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}
            onClick={() => setPaletteOpen(true)}
            className="flex items-center gap-2 h-8 px-3 rounded-xl bg-white border-2 border-[#1E1E2A] text-[#1E1E2A] font-heading font-bold text-xs shadow-[2px_2px_0px_#1E1E2A]"
          >
            <Search size={13} />
            <span className="text-xs font-body hidden sm:block">Search capabilities</span>
            <kbd className="hidden sm:block text-[10px] bg-[#FFD6B8] text-[#1E1E2A] px-1.5 py-0.5 rounded-md font-mono border border-[#1E1E2A]">⌘K</kbd>
          </motion.button>

          {/* Mode Switcher Badge */}
          <button
            onClick={() => setModeModalOpen(true)}
            className="flex items-center gap-1.5 text-xs font-heading font-extrabold px-3 py-1 rounded-xl bg-[#FFD84D] border-2 border-[#1E1E2A] text-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] hover:bg-[#FF7B6B] hover:text-white transition-all"
          >
            {currentMode === 'team' ? <Users size={12} /> : <User size={12} />}
            <span className="capitalize">{currentMode} Mode</span>
          </button>

          {/* Notifications */}
          <NotificationDropdown />

          {/* Avatar Button -> links to /workspaces */}
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/workspaces')}
            title="Manage Workspaces"
            className="w-8 h-8 rounded-xl bg-[#FF7B6B] border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-white"
          >
            <User size={14} />
          </motion.button>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <ModeSetupModal
        isOpen={modeModalOpen}
        onClose={() => setModeModalOpen(false)}
        onSelectMode={(mode) => {
          setCurrentMode(mode);
          window.location.reload();
        }}
      />
      <NewStartupModal isOpen={wizardOpen} onClose={() => setWizardOpen(false)} />
    </>
  );
}
