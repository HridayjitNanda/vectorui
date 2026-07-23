'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, XCircle, AlertCircle, Lightbulb, Star, ShieldCheck, Zap, Scale, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { computeDynamicCompetition } from '@/lib/vde/modules/competitionIntelModule';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function CompetitionPage() {
  const { report, activeWorkspace } = useWorkspace();

  const compData = useMemo(() => {
    if (activeWorkspace) {
      return computeDynamicCompetition({
        businessName: activeWorkspace.name,
        businessType: activeWorkspace.industry || 'Startup',
        industry: activeWorkspace.industry || 'Startup',
        budgetValue: 500000,
        budgetFormatted: activeWorkspace.budget || '₹5,00,000',
        targetAudience: 'Young Urban Professionals',
        city: activeWorkspace.location || report?.location || 'India',
        isOnline: true,
        businessModel: 'Direct-to-Consumer (D2C)',
        timeline: '8 Weeks',
        experienceLevel: 'Intermediate',
        fundingSource: 'Bootstrapped',
        growthGoal: 'Market Leadership',
        manufacturingType: 'Domestic Factory',
        marketingGoals: ['Social Media Commerce'],
        riskAppetite: 'Medium',
        expansionGoals: 'Regional Growth',
        rawAnswers: {},
      });
    }

    if (report?.competition) {
      return report.competition;
    }

    return computeDynamicCompetition({
      businessName: report?.businessName || 'Vector Venture',
      businessType: report?.businessType || 'Startup',
      industry: report?.category || report?.businessType || 'Startup',
      budgetValue: report?.budgetValue || 500000,
      budgetFormatted: report?.budgetFormatted || '₹5,00,000',
      targetAudience: 'Target Customers',
      city: report?.location || 'India',
      isOnline: true,
      businessModel: 'Direct-to-Consumer',
      timeline: '8 Weeks',
      experienceLevel: 'Intermediate',
      fundingSource: 'Self-funded',
      growthGoal: 'Growth',
      manufacturingType: 'Factory',
      marketingGoals: ['Marketing'],
      riskAppetite: 'Medium',
      expansionGoals: 'Expansion',
      rawAnswers: {},
    });
  }, [activeWorkspace, report]);

  if (!report) return null;

  const ventureName = activeWorkspace?.name || report.businessName || 'Your Venture';
  const cityName = activeWorkspace?.location || report.location || 'India';

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-6">
      {/* Top Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-heading font-extrabold uppercase bg-[#FFD84D] text-[#1E1E2A] px-2.5 py-0.5 rounded-lg border border-[#1E1E2A]">
            Competitor Intelligence & Positioning
          </span>
          <span className="text-xs font-body text-[#1E1E2A]/60">• {cityName} Market</span>
        </div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-[#1E1E2A]">
          Competitor Analysis & Differentiation
        </h1>
        <p className="font-body text-xs sm:text-sm text-[#1E1E2A]/75">
          Real market players, complaint logs, and unfair advantage positioning for {ventureName}.
        </p>
      </motion.div>

      {/* Primary Differentiation Opportunity Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#1E1E2A] text-white rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#FF7B6B] space-y-2"
      >
        <div className="flex items-center gap-2 text-[#FFD84D]">
          <Lightbulb size={18} />
          <span className="text-xs font-heading font-black uppercase tracking-wider">
            Your Primary Differentiation Opportunity
          </span>
        </div>
        <h3 className="font-heading font-black text-lg sm:text-xl text-white leading-snug">
          {compData.biggestOpportunity}
        </h3>
      </motion.div>

      {/* Competitors Grid */}
      <motion.div variants={container} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {compData.competitors.map((item, idx) => (
          <motion.div
            key={idx}
            variants={fade}
            className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-[#1E1E2A]/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#FFF1D6] border border-[#1E1E2A] flex items-center justify-center font-heading font-black text-xs text-[#1E1E2A]">
                    #{idx + 1}
                  </span>
                  <h3 className="font-heading font-black text-base text-[#1E1E2A]">{item.name}</h3>
                </div>
                <div className="flex items-center gap-1 bg-[#FFD84D] text-[#1E1E2A] px-2.5 py-1 rounded-xl text-xs font-heading font-black border border-[#1E1E2A]">
                  <Star size={13} className="fill-[#1E1E2A] text-[#1E1E2A]" />
                  <span>{item.rating} / 5</span>
                </div>
              </div>

              {/* Strengths */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-heading font-extrabold uppercase tracking-wider text-[#1E1E2A]/60 flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-[#4FC3C8]" /> Key Strengths
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.strengths.map((str, sIdx) => (
                    <span key={sIdx} className="text-xs bg-[#FFF1D6] text-[#1E1E2A] font-body px-3 py-1 rounded-xl border border-[#1E1E2A]/40">
                      {str}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-heading font-extrabold uppercase tracking-wider text-[#1E1E2A]/60 flex items-center gap-1">
                  <XCircle size={12} className="text-[#FF7B6B]" /> Key Vulnerabilities & Weaknesses
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.weaknesses.map((wk, wIdx) => (
                    <span key={wIdx} className="text-xs bg-[#FF7B6B]/15 text-[#1E1E2A] font-body px-3 py-1 rounded-xl border border-[#FF7B6B]/40">
                      {wk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Complaints & Unmet Expectations */}
              <div className="bg-[#FFF9EF] rounded-2xl p-4 border-2 border-[#1E1E2A] space-y-2.5 text-xs font-body shadow-[2px_2px_0px_#1E1E2A]">
                <div>
                  <span className="font-heading font-bold text-[#FF7B6B] uppercase text-[10px] block">
                    Common Customer Complaints:
                  </span>
                  <p className="text-[#1E1E2A]/85 mt-0.5 leading-relaxed">&ldquo;{item.complaints}&rdquo;</p>
                </div>
                <div className="pt-2 border-t border-[#1E1E2A]/10">
                  <span className="font-heading font-bold text-[#4FC3C8] uppercase text-[10px] block">
                    Unmet Customer Expectations ({ventureName}&apos;s Advantage):
                  </span>
                  <p className="text-[#1E1E2A]/85 mt-0.5 leading-relaxed">&ldquo;{item.expectations}&rdquo;</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Feature Comparison Matrix Table */}
      <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-4">
        <div className="flex items-center gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
          <Scale size={18} className="text-[#FF7B6B]" />
          <h3 className="font-heading font-black text-lg text-[#1E1E2A]">
            Feature & Value Comparison Matrix
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[500px] text-xs font-body">
            <thead>
              <tr className="border-b-2 border-[#1E1E2A]">
                <th className="p-3 font-heading font-black text-[#1E1E2A]/70 uppercase">Strategic Axis</th>
                <th className="p-3 font-heading font-black text-[#FF7B6B] bg-[#FFF1D6] rounded-t-xl">{ventureName} (You)</th>
                {compData.competitors.slice(0, 2).map((c, i) => (
                  <th key={i} className="p-3 font-heading font-bold text-[#1E1E2A]">{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1E2A]/10">
              <tr>
                <td className="p-3 font-heading font-bold text-[#1E1E2A]">Fulfillment SLA</td>
                <td className="p-3 font-heading font-black text-[#4FC3C8] bg-[#FFF1D6]">24-48 Hours Express</td>
                <td className="p-3 text-[#1E1E2A]/70">5-7 Days Standard</td>
                <td className="p-3 text-[#1E1E2A]/70">3-5 Days Variable</td>
              </tr>
              <tr>
                <td className="p-3 font-heading font-bold text-[#1E1E2A]">Pricing Model</td>
                <td className="p-3 font-heading font-black text-[#1E1E2A] bg-[#FFF1D6]">Transparent & Accessible</td>
                <td className="p-3 text-[#1E1E2A]/70">High Enterprise Markup</td>
                <td className="p-3 text-[#1E1E2A]/70">Discount / Low Margin</td>
              </tr>
              <tr>
                <td className="p-3 font-heading font-bold text-[#1E1E2A]">Customer Support</td>
                <td className="p-3 font-heading font-black text-[#4FC3C8] bg-[#FFF1D6]">Instant WhatsApp & AI 24/7</td>
                <td className="p-3 text-[#1E1E2A]/70">Email Ticket Queue</td>
                <td className="p-3 text-[#1E1E2A]/70">Slow Chat Bot</td>
              </tr>
              <tr>
                <td className="p-3 font-heading font-bold text-[#1E1E2A]">Setup & Onboarding</td>
                <td className="p-3 font-heading font-black text-[#4FC3C8] bg-[#FFF1D6]">Instant 5-Minute Launch</td>
                <td className="p-3 text-[#1E1E2A]/70">3-Week Onboarding</td>
                <td className="p-3 text-[#1E1E2A]/70">Self-serve basic</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Competitive Strategy Recommendation */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="visible"
        className="bg-[#FFD84D] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] space-y-2"
      >
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-[#FF7B6B]" />
          <h3 className="font-heading font-black text-sm uppercase text-[#1E1E2A]">
            Vector AI Positioning Blueprint
          </h3>
        </div>
        <p className="text-xs sm:text-sm font-body text-[#1E1E2A] leading-relaxed font-medium">
          To capture market share from legacy players in {cityName}, position {ventureName} around fast local fulfillment, superior customer communication, and zero hidden price markups. Focus 60% of early ad budget on highlighting competitor complaint vulnerabilities.
        </p>
      </motion.div>
    </div>
  );
}
