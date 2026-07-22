'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Mail } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { loadTeamMembers, addTeamMember, DEFAULT_ROLES } from '@/lib/adaptive/teamService';
import { loadWorkspaceTasks } from '@/lib/adaptive/taskService';
import { TeamRole } from '@/lib/adaptive/types';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function TeamPage() {
  const { report } = useWorkspace();
  const [members, setMembers] = useState(loadTeamMembers());
  const [tasks] = useState(loadWorkspaceTasks(report, members));

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState<TeamRole>('Marketing');
  const [email, setEmail] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const updated = addTeamMember(name, role, email);
    setMembers(updated);
    setName('');
    setEmail('');
    setIsAdding(false);
  };

  // Workload calculations per member
  const memberWorkload = members.map((m) => {
    const assigned = tasks.filter((t) => t.suggestedRole === m.role || t.ownerId === m.id);
    const inProgress = assigned.filter((t) => t.status === 'In Progress').length;
    return {
      ...m,
      assignedCount: assigned.length,
      inProgress,
      isOverloaded: assigned.length >= 6,
    };
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Team Collaboration</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Team Overview & Workload</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">{members.length} active team members</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-2 bg-gradient-coral text-white text-xs font-heading font-semibold px-4 py-2.5 rounded-xl shadow-coral hover:opacity-90 transition-all"
        >
          <Plus size={14} /> Add Team Member
        </button>
      </div>

      {/* Add Member Form */}
      {isAdding && (
        <motion.form
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAdd}
          className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4 shadow-card"
        >
          <h3 className="font-heading font-bold text-brand-blue text-sm">Add New Team Member</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Member Name"
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as TeamRole)}
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral bg-white"
            >
              {DEFAULT_ROLES.map((r) => (
                <option key={r.role} value={r.role}>
                  {r.role}
                </option>
              ))}
            </select>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email (optional)"
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs font-body text-gray-500 px-4 py-2 rounded-xl hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs font-heading font-bold bg-brand-blue text-white px-4 py-2 rounded-xl"
            >
              Save Member
            </button>
          </div>
        </motion.form>
      )}

      {/* Workload Analysis Visualizer */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-brand-blue text-sm">Team Workload Distribution</h3>
          <span className="text-xs font-body text-gray-400">Task Allocation by Role</span>
        </div>

        <div className="space-y-3">
          {memberWorkload.map((m) => (
            <div key={m.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-body">
                <span className="font-semibold text-brand-blue flex items-center gap-2">
                  {m.name} <span className="text-[10px] text-gray-400 font-normal">({m.role})</span>
                </span>
                <span className="text-gray-500">
                  {m.assignedCount} Tasks assigned {m.isOverloaded && <span className="text-red-500 font-bold ml-1">⚠️ Overloaded</span>}
                </span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden flex">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    m.isOverloaded ? 'bg-red-500' : 'bg-brand-coral'
                  }`}
                  style={{ width: `${Math.min((m.assignedCount / 8) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Member Roster Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {memberWorkload.map((m) => (
          <motion.div
            key={m.id}
            variants={fade}
            initial="hidden"
            animate="visible"
            className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-brand-coral font-heading font-bold flex items-center justify-center text-sm">
                {m.name.charAt(0)}
              </div>
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                {m.role}
              </span>
            </div>

            <div>
              <h4 className="font-heading font-bold text-brand-blue text-base">{m.name}</h4>
              {m.email && (
                <p className="text-xs text-gray-400 font-body flex items-center gap-1 mt-0.5">
                  <Mail size={11} /> {m.email}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-gray-50 space-y-1">
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Responsibilities</p>
              <ul className="space-y-1">
                {m.responsibilities.map((res, i) => (
                  <li key={i} className="text-xs text-gray-600 font-body flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-brand-coral flex-shrink-0" /> {res}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
