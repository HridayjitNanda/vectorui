'use client';

import { useState } from 'react';
import { HelpCircle, Layers } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { PitchDeckSlide } from '@/lib/executionHub/types';
import { generatePitchDeckSlides, getMarketSizing } from '@/lib/executionHub/investorPitchService';
import { getInvestorSimulatorQuestions, computeInvestorReadinessScore } from '@/lib/executionHub/investorSimulatorService';
import InvestorQuestionModal from '@/components/investor/InvestorQuestionModal';

export default function InvestorModePage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [slides, setSlides] = useState<PitchDeckSlide[]>([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [simModalOpen, setSimModalOpen] = useState(false);

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const sizing = getMarketSizing(profile);
  const questions = getInvestorSimulatorQuestions(profile);
  const readiness = computeInvestorReadinessScore(profile);

  const handleGenerateDeck = async () => {
    setIsGenerating(true);
    try {
      const generated = await generatePitchDeckSlides(profile, report);
      setSlides(generated);
    } catch (err) {
      console.error('Deck gen error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const activeSlide = slides.length > 0 ? slides[activeSlideIdx] : null;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Fundraising & Investor Readiness</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue flex items-center gap-2">
            💼 Investor Mode Studio <span className="text-xs bg-blue-50 text-blue-700 font-normal px-2.5 py-0.5 rounded-full border border-blue-100">Seed Pitch Deck</span>
          </h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Prepare fundraising decks, TAM/SAM/SOM market sizing, and practice AI Investor Q&A</p>
        </div>

        <button
          onClick={() => setSimModalOpen(true)}
          className="inline-flex items-center gap-2 bg-gradient-coral text-white text-xs font-heading font-semibold px-4 py-2.5 rounded-xl shadow-coral hover:opacity-90 transition-all"
        >
          <HelpCircle size={14} /> Practice AI Investor Q&A
        </button>
      </div>

      {/* Founder Investor Readiness Score */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-brand-blue text-sm">Investor Readiness Score</h3>
            <p className="text-xs text-gray-400 font-body">Evaluated across 5 institutional fundraising categories</p>
          </div>
          <span className="text-xs font-heading font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            {readiness.readinessLabel}: {readiness.overallScore}/100
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-ws-subtle rounded-xl p-3 text-center border border-gray-100">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Business Model</p>
            <p className="text-lg font-heading font-extrabold text-brand-blue">{readiness.businessModelScore}%</p>
          </div>
          <div className="bg-ws-subtle rounded-xl p-3 text-center border border-gray-100">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Market Understanding</p>
            <p className="text-lg font-heading font-extrabold text-brand-coral">{readiness.marketUnderstandingScore}%</p>
          </div>
          <div className="bg-ws-subtle rounded-xl p-3 text-center border border-gray-100">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Financial Planning</p>
            <p className="text-lg font-heading font-extrabold text-brand-blue">{readiness.financialPlanningScore}%</p>
          </div>
          <div className="bg-ws-subtle rounded-xl p-3 text-center border border-gray-100">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Execution Readiness</p>
            <p className="text-lg font-heading font-extrabold text-emerald-600">{readiness.executionReadinessScore}%</p>
          </div>
          <div className="bg-ws-subtle rounded-xl p-3 text-center border border-gray-100">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Competitive Moat</p>
            <p className="text-lg font-heading font-extrabold text-purple-600">{readiness.competitivePositionScore}%</p>
          </div>
        </div>
      </div>

      {/* TAM / SAM / SOM Concentric Sizing */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <h3 className="font-heading font-bold text-brand-blue text-sm">TAM / SAM / SOM Concentric Market Sizing</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50/40 border border-blue-100 rounded-2xl p-4 space-y-1">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-blue-700">TAM · Total Opportunity</span>
            <p className="text-2xl font-heading font-extrabold text-brand-blue">{sizing.tamFormatted}</p>
            <p className="text-xs text-gray-600 font-body">{sizing.tamReasoning}</p>
          </div>

          <div className="bg-orange-50/40 border border-orange-100 rounded-2xl p-4 space-y-1">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">SAM · Regional Reachable</span>
            <p className="text-2xl font-heading font-extrabold text-brand-coral">{sizing.samFormatted}</p>
            <p className="text-xs text-gray-600 font-body">{sizing.samReasoning}</p>
          </div>

          <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 space-y-1">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald-700">SOM · Year 1 Target</span>
            <p className="text-2xl font-heading font-extrabold text-emerald-600">{sizing.somFormatted}</p>
            <p className="text-xs text-gray-600 font-body">{sizing.somReasoning}</p>
          </div>
        </div>
      </div>

      {/* 12-Slide Pitch Deck Generator */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-brand-blue text-sm">12-Slide Institutional Pitch Deck</h3>
            <p className="text-xs text-gray-400 font-body">Generated automatically using workspace strategy parameters</p>
          </div>

          <button
            onClick={handleGenerateDeck}
            disabled={isGenerating}
            className="bg-brand-blue text-white text-xs font-heading font-bold px-4 py-2 rounded-xl hover:bg-brand-blue/90 disabled:opacity-50"
          >
            {isGenerating ? 'Generating Deck…' : slides.length > 0 ? 'Regenerate Deck' : 'Generate Pitch Deck'}
          </button>
        </div>

        {slides.length > 0 ? (
          <div className="space-y-4">
            {/* Slide Navigation Tabs */}
            <div className="flex gap-1 overflow-x-auto pb-2">
              {slides.map((s, idx) => (
                <button
                  key={s.slideNumber}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl whitespace-nowrap ${
                    activeSlideIdx === idx ? 'bg-brand-coral text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {s.slideNumber}. {s.title.replace(/^\d+\.\s*/, '')}
                </button>
              ))}
            </div>

            {/* Active Slide Presentation Canvas */}
            {activeSlide && (
              <div className="bg-slate-900 text-white rounded-3xl p-8 space-y-4 shadow-xl border border-slate-800 min-h-[260px] flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-brand-coral">
                      Slide {activeSlide.slideNumber} of 12
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{profile.businessName}</span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl text-white">{activeSlide.title}</h3>
                  <p className="text-sm font-body text-slate-300 italic">{activeSlide.subtitle}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-800">
                  {activeSlide.bullets.map((b, idx) => (
                    <li key={idx} className="text-xs text-slate-200 font-body flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-coral" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-ws-subtle rounded-2xl border border-gray-100">
            <Layers size={36} className="text-brand-coral mx-auto mb-2" />
            <p className="text-xs text-gray-500 font-body mb-3">Click below to generate a 12-Slide investor presentation for {profile.businessName}.</p>
            <button
              onClick={handleGenerateDeck}
              disabled={isGenerating}
              className="bg-gradient-coral text-white font-heading font-bold text-xs px-5 py-2.5 rounded-xl shadow-coral"
            >
              Generate Pitch Deck
            </button>
          </div>
        )}
      </div>

      {/* Simulator Modal */}
      <InvestorQuestionModal
        isOpen={simModalOpen}
        onClose={() => setSimModalOpen(false)}
        questions={questions}
      />
    </div>
  );
}
