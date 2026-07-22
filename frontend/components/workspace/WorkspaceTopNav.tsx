'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, User, Users } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import CommandPalette from './CommandPalette';
import NotificationDropdown from '../adaptive/NotificationDropdown';
import ModeSetupModal from '../adaptive/ModeSetupModal';
import { getWorkspaceMode } from '@/lib/adaptive/modeStore';

function HealthBadge({ score }: { score: number }) {
  const color = score >= 75 ? 'text-emerald-600 bg-emerald-50' : score >= 50 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50';
  return (
    <span className={`text-xs font-heading font-bold px-2 py-0.5 rounded-full ${color}`}>
      {score}/100
    </span>
  );
}

export default function WorkspaceTopNav() {
  const { report } = useWorkspace();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [modeModalOpen, setModeModalOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState(getWorkspaceMode());

  return (
    <>
      <header className="h-14 flex-shrink-0 bg-ws-surface border-b border-gray-100 flex items-center px-6 gap-4 z-20">
        {/* Left: business name + score */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-bold text-brand-blue text-sm truncate">
                {report?.businessName || 'Your Business'}
              </h1>
              {report && <HealthBadge score={report.readinessScore} />}
            </div>
            <p className="text-[10px] text-ws-muted font-body truncate">
              {report?.businessType || 'Business Workspace'} · {report?.location || '—'}
            </p>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {/* Mode Switcher Badge */}
          <button
            onClick={() => setModeModalOpen(true)}
            className="flex items-center gap-1.5 text-xs font-heading font-semibold px-2.5 py-1 rounded-xl bg-ws-subtle border border-gray-200 text-brand-blue hover:border-brand-coral transition-colors"
          >
            {currentMode === 'team' ? <Users size={12} className="text-blue-600" /> : <User size={12} className="text-brand-coral" />}
            <span className="capitalize">{currentMode} Mode</span>
          </button>

          {/* Search / Command Palette */}
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setPaletteOpen(true)}
            className="flex items-center gap-2 h-8 px-3 rounded-lg bg-ws-subtle border border-gray-200 text-ws-muted hover:border-gray-300 transition-colors"
          >
            <Search size={13} />
            <span className="text-xs font-body hidden sm:block">Search</span>
            <kbd className="hidden sm:block text-[10px] bg-gray-200 text-gray-500 px-1 py-0.5 rounded font-mono">⌘K</kbd>
          </motion.button>

          {/* Notifications */}
          <NotificationDropdown />

          {/* Export */}
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors"
            title="Export Report"
          >
            <Download size={16} />
          </motion.button>

          {/* Divider */}
          <div className="w-px h-5 bg-gray-200 mx-1" />

          {/* Avatar */}
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="w-7 h-7 rounded-full bg-gradient-coral flex items-center justify-center shadow-sm"
          >
            <User size={13} className="text-white" />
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
    </>
  );
}
