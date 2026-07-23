'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Scale, Sparkles, UserCheck, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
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

function getCategoryPresets(text: string, city: string) {
  const t = text.toLowerCase();

  if (/cafe|coffee|restaurant|food|bakery|kitchen|bistro|diner|beverage/i.test(t)) {
    return [
      `Should I focus on Swiggy/Zomato delivery or high-street dine-in seating in ${city}?`,
      'Should I buy a commercial espresso machine outright or take an equipment lease?',
      'Is it better to invest in premium packaging or Instagram food-blogger marketing?',
    ];
  }
  if (/clothing|apparel|garment|d2c|fashion|wear|streetwear|brand|organic apparel|sustainable/i.test(t)) {
    return [
      `Should I source organic fabric from Ludhiana mills or CMT factories in Surat?`,
      'Should I launch with 3 core hero styles or a full 10-SKU seasonal collection?',
      `Is Meta ad spend or influencer lookbook seeding more cost-effective for Day 1 in ${city}?`,
    ];
  }
  if (/saas|software|tech|app|platform|cloud|digital|ai/i.test(t)) {
    return [
      'Should I launch a self-serve Freemium tier or target high-ticket Enterprise pilots?',
      'Should I prioritize inbound SEO content or direct LinkedIn founder outreach?',
      'Is AWS Cloud infrastructure with startup credits better than Vercel hosting?',
    ];
  }
  if (/gym|fitness|workout|yoga|studio|pilates/i.test(t)) {
    return [
      `Should I launch with a founding member presale discount or standard monthly passes in ${city}?`,
      'Should I lease commercial cardio equipment or purchase refurbished strength rigs?',
      'Is influencer seeding or local corporate wellness partnerships better for month 1?',
    ];
  }
  if (/salon|spa|beauty|skincare|cosmetics/i.test(t)) {
    return [
      'Should I launch a single Vitamin C signature serum or a 4-step routine bundle?',
      `Should I sell primarily D2C online or get into local boutique retail stores in ${city}?`,
      'Is CDSCO licensing or organic dermatological lab certification more urgent?',
    ];
  }

  return [
    `Should I launch online first or open a physical store/office in ${city}?`,
    'Should I allocate more budget to digital performance ads or product packaging?',
    'Is it better to bootstrap Month 1 or seek angel investors immediately?',
  ];
}

export default function ReasoningStudioPage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [selectedStyle, setSelectedStyle] = useState<AIAdvisoryStyle>('Strategic Advisor');
  const [debateResult, setDebateResult] = useState<DebateResolution | null>(null);
  const [isDebating, setIsDebating] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);
  const dna = computeBusinessDNA(profile);

  const presets = useMemo(() => {
    return getCategoryPresets((profile.businessType || '') + ' ' + (profile.businessName || ''), profile.city || 'India');
  }, [profile]);

  const [customQuestion, setCustomQuestion] = useState(presets[0]);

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
            🎓 AI Expert Panel <span className="text-xs bg-purple-50 text-purple-700 font-normal px-2.5 py-0.5 rounded-full border border-purple-100">7 Expert Advisors</span>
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
            placeholder={`Ask any strategic question for ${profile.businessName}...`}
          />

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[10px] text-gray-400 font-body">Startup specific presets:</span>
            {presets.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCustomQuestion(p);
                  handleRunDebate(p);
                }}
                className="text-[10px] font-body text-gray-700 bg-gray-100 hover:bg-gray-200 px-2.5 py-1.5 rounded-xl text-left transition-all"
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
