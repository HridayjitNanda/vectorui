'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, AlertTriangle, TrendingUp, X, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { WeeklyReviewData } from '@/lib/cofounder/types';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WeeklyReviewModal({ isOpen, onClose }: Props) {
  const { profile: rawProfile, report } = useWorkspace();
  const [review, setReview] = useState<WeeklyReviewData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const profile = rawProfile ? toNormalizedProfile(rawProfile, report) : null;

  useEffect(() => {
    if (isOpen && profile) {
      setIsLoading(true);
      fetch('/api/cofounder/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, report }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.review) setReview(data.review);
        })
        .catch((err) => console.error('Review error:', err))
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, profile, report]);

  if (!isOpen || !profile) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-brand-blue text-white px-6 py-5 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-coral flex items-center justify-center shadow-coral">
                <Award size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Weekly Business Review</h3>
                <p className="text-xs text-white/60 font-body">360° AI Audit for {profile.businessName}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-5">
            {isLoading ? (
              <div className="text-center py-16">
                <Sparkles size={32} className="text-brand-coral animate-spin mx-auto mb-3" />
                <p className="text-xs text-gray-500 font-body">Compiling 360-Degree Weekly Review for {profile.businessName}…</p>
              </div>
            ) : review ? (
              <>
                {/* Summary */}
                <div className="bg-ws-subtle border border-gray-200/60 rounded-2xl p-5">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Executive Assessment</span>
                  <p className="text-sm font-body text-brand-blue mt-1 leading-relaxed">{review.progressSummary}</p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Strengths */}
                  <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald-700 mb-2 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Key Strengths
                    </p>
                    <ul className="space-y-1.5">
                      {review.strengths.map((item, i) => (
                        <li key={i} className="text-xs text-emerald-900 font-body flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-amber-700 mb-2 flex items-center gap-1">
                      <AlertTriangle size={12} /> Areas to Improve
                    </p>
                    <ul className="space-y-1.5">
                      {review.weaknesses.map((item, i) => (
                        <li key={i} className="text-xs text-amber-900 font-body flex items-start gap-1.5">
                          <span className="text-amber-500 font-bold">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* New Opportunities */}
                  <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-blue-700 mb-2 flex items-center gap-1">
                      <TrendingUp size={12} /> Growth Opportunities
                    </p>
                    <ul className="space-y-1.5">
                      {review.newOpportunities.map((item, i) => (
                        <li key={i} className="text-xs text-blue-900 font-body flex items-start gap-1.5">
                          <span className="text-blue-500 font-bold">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Immediate Next Steps */}
                  <div className="bg-purple-50/60 border border-purple-100 rounded-2xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-purple-700 mb-2 flex items-center gap-1">
                      <Sparkles size={12} /> Priority Next Steps
                    </p>
                    <ul className="space-y-1.5">
                      {review.nextSteps.map((item, i) => (
                        <li key={i} className="text-xs text-purple-900 font-body flex items-start gap-1.5">
                          <span className="text-purple-500 font-bold">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
