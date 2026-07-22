'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Check } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

export default function SettingsPage() {
  const { report, updateReport } = useWorkspace();
  const [bName, setBName] = useState(report?.businessName || '');
  const [saved, setSaved] = useState(false);

  if (!report) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateReport({ businessName: bName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Preferences</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Workspace Settings</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">Manage your workspace options and business branding</p>
      </motion.div>

      <form onSubmit={handleSave} className="bg-ws-surface rounded-2xl border border-gray-100 p-6 space-y-5">
        <div>
          <label className="block text-xs font-heading font-bold text-brand-blue uppercase tracking-wider mb-2">
            Business Name
          </label>
          <input
            value={bName}
            onChange={(e) => setBName(e.target.value)}
            className="w-full text-sm font-body border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-brand-coral transition-colors"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-heading font-bold text-brand-blue uppercase tracking-wider mb-2">
              Currency
            </label>
            <input
              value="INR (₹)"
              disabled
              className="w-full text-sm font-body border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-gray-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-heading font-bold text-brand-blue uppercase tracking-wider mb-2">
              Theme Mode
            </label>
            <input
              value="Clean Minimal (Default)"
              disabled
              className="w-full text-sm font-body border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-gray-400 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-gray-50">
          <span className="text-xs text-gray-400 font-body">Changes take effect immediately across all workspace views</span>
          <button
            type="submit"
            className="flex items-center gap-2 bg-brand-coral text-white px-5 py-2.5 rounded-xl font-heading font-semibold text-xs shadow-coral hover:opacity-90 transition-all"
          >
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? 'Saved!' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
