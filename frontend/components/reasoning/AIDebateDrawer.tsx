'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShieldAlert, Sparkles, Scale } from 'lucide-react';
import { DebateResolution } from '@/lib/reasoning/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  debate: DebateResolution;
}

export default function AIDebateDrawer({ isOpen, onClose, debate }: Props) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex justify-end">
        <motion.div
          initial={{ x: 350, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 350, opacity: 0 }}
          className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-gray-100 p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral flex items-center gap-1">
                  <Sparkles size={12} /> Transparency & Reasoning
                </span>
                <h3 className="font-heading font-bold text-brand-blue text-lg">See How Vector Decided</h3>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            {/* Question & Final Moderator Decision */}
            <div className="bg-brand-blue text-white rounded-2xl p-4 space-y-2">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Vector Moderator Final Decision</span>
              <p className="text-xs font-heading font-bold text-white leading-relaxed">{debate.finalDecision}</p>
              <p className="text-[11px] text-white/70 font-body leading-relaxed">{debate.rationale}</p>
            </div>

            {/* 7 Expert Advisor Ratings */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider">7-Expert Advisor Ratings & Opinions</h4>
              <div className="grid grid-cols-1 gap-2.5">
                {debate.agentOpinions.map((op) => (
                  <div key={op.agentRole} className="bg-ws-subtle rounded-xl p-3 border border-gray-100 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-xs text-brand-blue">{op.title}</span>
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: op.score }).map((_, i) => (
                          <Star key={i} size={11} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-700 font-body">{op.keyArgument}</p>
                    {op.riskWarning && (
                      <p className="text-[10px] text-red-600 font-body flex items-center gap-1 bg-red-50 p-1.5 rounded-lg">
                        <ShieldAlert size={10} /> {op.riskWarning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Trade-off Resolutions */}
            {debate.tradeOffs.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-heading font-bold text-brand-blue text-xs uppercase tracking-wider flex items-center gap-1">
                  <Scale size={13} className="text-brand-coral" /> Reconciled Strategic Trade-offs
                </h4>
                {debate.tradeOffs.map((tf, i) => (
                  <div key={i} className="bg-orange-50/40 border border-orange-100 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">
                      {tf.conflictingAgents[0]} vs {tf.conflictingAgents[1]}
                    </span>
                    <p className="text-xs text-gray-600 font-body">{tf.conflictDescription}</p>
                    <p className="text-xs font-heading font-bold text-brand-blue pt-1">Resolution: {tf.resolutionText}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 py-3 bg-brand-blue text-white font-heading font-bold text-xs rounded-xl"
          >
            Close Reasoning Drawer
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
