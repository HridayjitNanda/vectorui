'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, CheckCircle2, ArrowRight, Download, X, Play } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { MeetingAgendaItem } from '@/lib/cofounder/types';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function StrategyMeetingModal({ isOpen, onClose }: Props) {
  const { profile: rawProfile, report } = useWorkspace();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [agendaItems, setAgendaItems] = useState<MeetingAgendaItem[]>([]);

  if (!isOpen || !rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const handleNextStep = async () => {
    if (step >= 5) {
      setCompleted(true);
      return;
    }

    setIsLoading(true);
    try {
      const nextStep = step + 1;
      const res = await fetch('/api/cofounder/meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: nextStep, profile, report }),
      });
      const data = await res.json();
      if (data.success && data.agendaItem) {
        setAgendaItems((prev) => [...prev, data.agendaItem]);
      }
      setStep(nextStep);
    } catch (err) {
      console.error('Meeting step error:', err);
      setStep((s) => Math.min(s + 1, 5));
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartMeeting = async () => {
    setStep(1);
    setCompleted(false);
    setIsLoading(true);
    try {
      const res = await fetch('/api/cofounder/meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: 1, profile, report }),
      });
      const data = await res.json();
      if (data.success && data.agendaItem) {
        setAgendaItems([data.agendaItem]);
      }
    } catch (err) {
      console.error('Meeting start error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const currentItem = agendaItems.find((i) => i.step === step) || agendaItems[agendaItems.length - 1];

  const handleDownloadNotes = () => {
    const text = `=== WEEKLY STRATEGY MEETING NOTES ===
Business: ${profile.businessName}
Date: ${new Date().toLocaleDateString()}
Total Budget: ${profile.budgetFormatted} | City: ${profile.city}

AGENDA RECAP:
${agendaItems.map((item) => `\nStep ${item.step}: ${item.title}\nQuestion: ${item.keyQuestion}\nNotes: ${item.aiNotes}\nAction Required: ${item.actionRequired}`).join('\n\n')}
`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.businessName.replace(/\s+/g, '_')}_Meeting_Notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-brand-blue text-white px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-coral flex items-center justify-center shadow-coral">
                <Users size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Weekly Strategy Meeting</h3>
                <p className="text-xs text-white/60 font-body">Simulated Co-Founder Alignment Session · Step {step}/5</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {agendaItems.length === 0 && !isLoading ? (
              <div className="text-center py-8">
                <Users size={40} className="text-brand-coral mx-auto mb-3" />
                <h4 className="font-heading font-bold text-brand-blue text-lg mb-2">Ready to Start Strategy Meeting?</h4>
                <p className="text-xs text-gray-500 font-body max-w-md mx-auto mb-6 leading-relaxed">
                  Your AI Co-Founder will lead a 5-step structured briefing evaluating launch progress, operational bottlenecks, key decisions, and growth channels.
                </p>
                <button
                  onClick={handleStartMeeting}
                  className="inline-flex items-center gap-2 bg-gradient-coral text-white font-heading font-bold text-sm px-6 py-3 rounded-2xl shadow-coral hover:opacity-90 transition-all"
                >
                  <Play size={16} /> Begin Strategy Meeting
                </button>
              </div>
            ) : isLoading ? (
              <div className="text-center py-16">
                <div className="w-8 h-8 rounded-full border-2 border-brand-coral border-t-transparent animate-spin mx-auto mb-3" />
                <p className="text-xs font-body text-gray-500">Co-Founder is preparing Agenda Step {step} briefing…</p>
              </div>
            ) : completed ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="font-heading font-bold text-brand-blue text-xl mb-2">Strategy Meeting Complete!</h4>
                <p className="text-xs text-gray-500 font-body max-w-md mx-auto mb-6">
                  All 5 meeting agenda items have been aligned. Download your meeting summary and action directives.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={handleDownloadNotes}
                    className="inline-flex items-center gap-2 bg-brand-blue text-white font-heading font-semibold text-xs px-5 py-2.5 rounded-xl hover:bg-brand-blue/90 transition-all"
                  >
                    <Download size={14} /> Download Meeting Notes
                  </button>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center gap-2 bg-ws-subtle text-gray-700 font-heading font-semibold text-xs px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 transition-all"
                  >
                    Return to Workspace
                  </button>
                </div>
              </div>
            ) : (
              currentItem && (
                <div className="space-y-4">
                  {/* Step Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-heading font-bold uppercase tracking-widest bg-brand-coral/10 text-brand-coral px-3 py-1 rounded-full">
                      Step {currentItem.step} of 5: {currentItem.title}
                    </span>
                    <span className="text-xs text-gray-400 font-body">{profile.businessName}</span>
                  </div>

                  {/* Key Question */}
                  <div className="bg-orange-50/60 border border-orange-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral mb-1">Co-Founder Question</p>
                    <h4 className="font-heading font-bold text-brand-blue text-sm">{currentItem.keyQuestion}</h4>
                  </div>

                  {/* AI Notes */}
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1">Strategic Briefing Notes</p>
                    <p className="text-xs font-body text-gray-700 leading-relaxed">{currentItem.aiNotes}</p>
                  </div>

                  {/* Action Directive */}
                  <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald-700 mb-1">Agreed Action Directive</p>
                    <p className="text-xs font-body font-semibold text-emerald-900">{currentItem.actionRequired}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="pt-2">
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-4">
                      <div className="h-full bg-gradient-coral rounded-full transition-all duration-300" style={{ width: `${(step / 5) * 100}%` }} />
                    </div>

                    <button
                      onClick={handleNextStep}
                      className="w-full inline-flex items-center justify-center gap-2 bg-gradient-coral text-white font-heading font-bold text-xs py-3 rounded-xl shadow-coral hover:opacity-90 transition-all"
                    >
                      {step === 5 ? 'Finalize Strategy Meeting' : `Proceed to Step ${step + 1}`} <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
