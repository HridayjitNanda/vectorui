'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { AIAdvisoryStyle, DebateResolution } from '@/lib/reasoning/types';
import { computeBusinessDNA } from '@/lib/reasoning/businessDNA';
import { runMultiAgentDebate } from '@/lib/reasoning/debateEngine';
import AIDebateDrawer from '@/components/reasoning/AIDebateDrawer';

const STYLES: AIAdvisoryStyle[] = [
  'Strategic Advisor',
  'Aggressive Growth Partner',
  'Conservative Consultant',
  'Creative Brand Partner',
];

const PRESETS = [
  'Should I launch online first or open a physical store in my city?',
  'Should I allocate more budget to Meta ads or supplier packaging?',
  'Is it better to bootstrap or seek angel investors for Month 1?',
];

export default function ReasoningStudioPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [selectedStyle, setSelectedStyle] = useState<AIAdvisoryStyle>('Strategic Advisor');
  const [customQuestion, setCustomQuestion] = useState(PRESETS[0]);
  const [debateResult, setDebateResult] = useState<DebateResolution | null>(null);
  const [isDebating, setIsDebating] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);
  const dna = computeBusinessDNA(profile);

  const handleRunDebate = async (q: string) => {
    setIsDebating(true);
    try {
      const res = await runMultiAgentDebate(q, profile, selectedStyle);
      setDebateResult(res);
    } catch (err) {
      console.error('Debate error:', err);
    } finally {
      setIsDebating(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Multi-Agent Advisory Board</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue flex items-center gap-2">
            🎓 AI Reasoning & Expert Panel <span className="text-xs bg-purple-50 text-purple-700 font-normal px-2.5 py-0.5 rounded-full border border-purple-100">7 Expert Advisors</span>
          </h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Vector evaluates decisions through Finance, Marketing, Operations, Risk, Customer, Growth, and Competition perspectives.</p>
        </div>
      </div>

      {/* AI Style Selector */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-3">
        <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Select Personal AI Advisory Style</p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          {STYLES.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStyle(st)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedStyle === st
                  ? 'border-brand-coral bg-orange-50/40 text-brand-blue ring-2 ring-brand-coral/20 font-bold'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300 font-medium'
              }`}
            >
              <p className="text-xs font-heading">{st}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Question Input & Presets */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Submit Strategic Decision to Expert Panel</p>

        <div className="space-y-2">
          <textarea
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            rows={2}
            className="w-full text-xs font-body border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-coral bg-gray-50/50"
            placeholder="Type any strategic business question..."
          />

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] text-gray-400 font-body">Or choose preset:</span>
            {PRESETS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCustomQuestion(p);
                  handleRunDebate(p);
                }}
                className="text-[10px] font-body text-gray-600 bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded-lg truncate max-w-xs"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => handleRunDebate(customQuestion)}
          disabled={isDebating || !customQuestion.trim()}
          className="inline-flex items-center gap-2 bg-gradient-coral text-white text-xs font-heading font-bold px-6 py-3 rounded-xl shadow-coral hover:opacity-90 disabled:opacity-50 transition-all"
        >
          {isDebating ? 'Convening 7 AI Advisors…' : 'Convene AI Expert Panel'}
        </button>
      </div>

      {/* Vector Final Decision Card */}
      {debateResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-ws-surface rounded-2xl border border-emerald-100 p-6 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">
              Vector Moderator Decision · {debateResult.confidenceScore}% Confidence
            </span>
            <button
              onClick={() => setDrawerOpen(true)}
              className="text-xs font-heading font-bold text-brand-coral hover:underline flex items-center gap-1"
            >
              <Scale size={14} /> See How Vector Decided →
            </button>
          </div>

          <div>
            <h3 className="font-heading font-bold text-brand-blue text-base leading-snug">{debateResult.finalDecision}</h3>
            <p className="text-xs text-gray-600 font-body mt-2 leading-relaxed">{debateResult.rationale}</p>
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-body">
            <span>Style: <strong className="text-brand-blue">{debateResult.aiStyle}</strong></span>
            <span>Assumptions: {debateResult.assumptions.join(', ')}</span>
          </div>
        </motion.div>
      )}

      {/* Business DNA Spectrum */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-brand-blue text-sm">Strategic Business DNA Profile</h3>
          <span className="text-xs text-gray-400 font-body">Learned Founder DNA</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-body">
              <span className="text-brand-blue font-semibold">Premium Quality Focus</span>
              <span className="text-gray-500 font-bold">{dna.qualityFocus}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-brand-coral rounded-full" style={{ width: `${dna.qualityFocus}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-body">
              <span className="text-brand-blue font-semibold">Risk Appetite</span>
              <span className="text-gray-500 font-bold">{dna.riskAppetite}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${dna.riskAppetite}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-body">
              <span className="text-brand-blue font-semibold">Growth Speed</span>
              <span className="text-gray-500 font-bold">{dna.growthSpeed}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${dna.growthSpeed}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-body">
              <span className="text-brand-blue font-semibold">Customer Experience Focus</span>
              <span className="text-gray-500 font-bold">{dna.customerExperienceFocus}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full" style={{ width: `${dna.customerExperienceFocus}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* AI Debate Drawer */}
      {debateResult && (
        <AIDebateDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          debate={debateResult}
        />
      )}
    </div>
  );
}
