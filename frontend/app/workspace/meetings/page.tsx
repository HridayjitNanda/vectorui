'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Clock, Plus, CheckCircle2 } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { loadWorkspaceMeetings, createMeeting } from '@/lib/adaptive/meetingService';
import { MeetingItem, MeetingType } from '@/lib/adaptive/types';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<MeetingItem[]>(loadWorkspaceMeetings());
  const [isCreating, setIsCreating] = useState(false);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<MeetingType>('Weekly Strategy');
  const [date] = useState(new Date().toLocaleDateString());
  const [time, setTime] = useState('10:00 AM');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const updated = createMeeting(title, type, date, time, ['Founder', 'Core Team'], ['Review progress', 'Align action items']);
    setMeetings(updated);
    setTitle('');
    setIsCreating(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Collaboration System</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue">Team Meetings & AI Briefings</h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Pre-meeting agendas, decision tracking, and AI summaries</p>
        </div>

        <button
          onClick={() => setIsCreating(!isCreating)}
          className="inline-flex items-center gap-2 bg-gradient-coral text-white text-xs font-heading font-semibold px-4 py-2.5 rounded-xl shadow-coral hover:opacity-90 transition-all"
        >
          <Plus size={14} /> Schedule Meeting
        </button>
      </div>

      {/* Create Form */}
      {isCreating && (
        <motion.form
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleCreate}
          className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4 shadow-card"
        >
          <h3 className="font-heading font-bold text-brand-blue text-sm">Schedule Strategy Meeting</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Meeting Title"
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as MeetingType)}
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral bg-white"
            >
              <option value="Weekly Strategy">Weekly Strategy</option>
              <option value="Sprint Planning">Sprint Planning</option>
              <option value="Investor Pitch">Investor Pitch</option>
              <option value="Vendor Sync">Vendor Sync</option>
            </select>
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Time (e.g. 10:00 AM)"
              className="text-xs font-body border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-brand-coral"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsCreating(false)} className="text-xs text-gray-500 px-4 py-2">
              Cancel
            </button>
            <button type="submit" className="text-xs font-heading font-bold bg-brand-blue text-white px-4 py-2 rounded-xl">
              Save Meeting
            </button>
          </div>
        </motion.form>
      )}

      {/* Meetings List */}
      <div className="space-y-4">
        {meetings.map((mtg) => (
          <motion.div
            key={mtg.id}
            variants={fade}
            initial="hidden"
            animate="visible"
            className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-brand-coral flex items-center justify-center">
                  <Users size={18} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-brand-blue text-base">{mtg.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-400 font-body mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} /> {mtg.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {mtg.time}
                    </span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                {mtg.type}
              </span>
            </div>

            {/* Agenda */}
            <div>
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1.5">Pre-Meeting Agenda</p>
              <ul className="space-y-1">
                {mtg.agenda.map((ag, i) => (
                  <li key={i} className="text-xs text-gray-600 font-body flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-coral flex-shrink-0" /> {ag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Decisions Made */}
            {mtg.decisionsMade && (
              <div className="bg-gray-50 rounded-xl p-3 space-y-1">
                <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-emerald-600" /> Decisions Recorded
                </p>
                {mtg.decisionsMade.map((dec, i) => (
                  <p key={i} className="text-xs font-body text-gray-700 font-medium">
                    • {dec}
                  </p>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
