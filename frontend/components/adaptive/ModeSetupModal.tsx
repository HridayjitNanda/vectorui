'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Users, Check, ArrowRight, X } from 'lucide-react';
import { WorkspaceMode, TeamRole } from '@/lib/adaptive/types';
import { setWorkspaceMode } from '@/lib/adaptive/modeStore';
import { addTeamMember } from '@/lib/adaptive/teamService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectMode: (mode: WorkspaceMode) => void;
}

export default function ModeSetupModal({ isOpen, onClose, onSelectMode }: Props) {
  const [selected, setSelected] = useState<WorkspaceMode>('solo');
  const [step, setStep] = useState<1 | 2>(1);
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState<TeamRole>('Marketing');
  const [memberEmail, setMemberEmail] = useState('');

  if (!isOpen) return null;

  const handleConfirmMode = () => {
    if (selected === 'team' && step === 1) {
      setStep(2);
      return;
    }

    setWorkspaceMode(selected);
    onSelectMode(selected);
    onClose();
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) return;
    addTeamMember(memberName, memberRole, memberEmail);
    setMemberName('');
    setMemberEmail('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-brand-blue text-white px-6 py-5 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-brand-coral">Adaptive Workspace Setup</span>
              <h3 className="font-heading font-bold text-lg">Who&apos;s building this business?</h3>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {step === 1 ? (
              <div className="space-y-4">
                <p className="text-xs text-gray-500 font-body">Choose your workspace layout. You can change this anytime in Settings.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Solo Option */}
                  <div
                    onClick={() => setSelected('solo')}
                    className={`rounded-2xl border p-5 cursor-pointer transition-all ${
                      selected === 'solo'
                        ? 'border-brand-coral bg-orange-50/40 ring-2 ring-brand-coral/20'
                        : 'border-gray-200 bg-ws-surface hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-orange-100 text-brand-coral flex items-center justify-center">
                        <User size={20} />
                      </div>
                      {selected === 'solo' && <Check size={16} className="text-brand-coral" />}
                    </div>
                    <h4 className="font-heading font-bold text-brand-blue text-base">Just Me</h4>
                    <p className="text-xs text-gray-500 font-body mt-1 leading-relaxed">
                      Building alone. Clean, lightweight workspace with AI handling heavy lifting.
                    </p>
                  </div>

                  {/* Team Option */}
                  <div
                    onClick={() => setSelected('team')}
                    className={`rounded-2xl border p-5 cursor-pointer transition-all ${
                      selected === 'team'
                        ? 'border-brand-coral bg-orange-50/40 ring-2 ring-brand-coral/20'
                        : 'border-gray-200 bg-ws-surface hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Users size={20} />
                      </div>
                      {selected === 'team' && <Check size={16} className="text-brand-coral" />}
                    </div>
                    <h4 className="font-heading font-bold text-brand-blue text-base">My Team</h4>
                    <p className="text-xs text-gray-500 font-body mt-1 leading-relaxed">
                      Building with co-founders or team. Unlocks Kanban Tasks, Meetings, and Workload.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleConfirmMode}
                  className="w-full mt-4 inline-flex items-center justify-center gap-2 bg-gradient-coral text-white font-heading font-bold text-xs py-3 rounded-xl shadow-coral hover:opacity-90 transition-all"
                >
                  {selected === 'team' ? 'Continue to Team Roster' : 'Launch Workspace'} <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              /* Step 2: Add Team Member */
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-heading font-bold text-brand-blue text-base">Who is on your team?</h4>
                  <button onClick={handleConfirmMode} className="text-xs text-brand-coral font-semibold hover:underline">
                    Skip for now →
                  </button>
                </div>

                <form onSubmit={handleAddMember} className="bg-gray-50 rounded-2xl p-4 space-y-3">
                  <div>
                    <label className="block text-[10px] font-heading font-bold uppercase tracking-wider text-gray-500 mb-1">Teammate Name</label>
                    <input
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="w-full text-xs font-body border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-brand-coral bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-heading font-bold uppercase tracking-wider text-gray-500 mb-1">Role</label>
                      <select
                        value={memberRole}
                        onChange={(e) => setMemberRole(e.target.value as TeamRole)}
                        className="w-full text-xs font-body border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-brand-coral bg-white"
                      >
                        <option value="Co-Founder">Co-Founder</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Finance">Finance</option>
                        <option value="Operations">Operations</option>
                        <option value="Design">Design</option>
                        <option value="Legal">Legal</option>
                        <option value="Sales">Sales</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-heading font-bold uppercase tracking-wider text-gray-500 mb-1">Email (Optional)</label>
                      <input
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                        placeholder="alex@startup.com"
                        className="w-full text-xs font-body border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-brand-coral bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-blue text-white font-heading font-bold text-xs py-2.5 rounded-xl hover:bg-brand-blue/90 transition-all"
                  >
                    + Add Team Member
                  </button>
                </form>

                <button
                  onClick={handleConfirmMode}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-coral text-white font-heading font-bold text-xs py-3 rounded-xl shadow-coral hover:opacity-90 transition-all"
                >
                  Complete Setup & Open Workspace <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
