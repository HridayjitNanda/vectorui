"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, TrendingUp, DollarSign, Target, ShieldAlert, Award, FileText, PieChart, MessageSquare, ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";

export default function InvestorModeSection() {
  const [activeModal, setActiveModal] = useState<"pitch" | "financials" | "onepager" | "qa" | null>(null);

  const sections = [
    {
      title: "Funding Readiness",
      score: "91/100",
      color: "bg-[#FFD84D]",
      icon: Award,
      desc: "Capital structure, cap table hygiene, and allocation plan fully audited for seed investors.",
    },
    {
      title: "Business Strength",
      score: "88/100",
      color: "bg-[#4FC3C8]",
      icon: TrendingUp,
      desc: "High gross margin (45%) with ₹1,450 projected average order value (AOV).",
    },
    {
      title: "Financial Overview",
      score: "85/100",
      color: "bg-[#FF7B6B]",
      icon: DollarSign,
      desc: "Breakeven projected in Month 4; ₹2.4L MoM revenue target backed by unit economics.",
    },
    {
      title: "Market Opportunity",
      score: "94/100",
      color: "bg-[#FF6FAE]",
      icon: Target,
      desc: "TAM: ₹1,200 Cr | SAM: ₹180 Cr | Serviceable Obtainable Market (SOM): ₹14.5 Cr.",
    },
    {
      title: "Competitive Advantage",
      score: "90/100",
      color: "bg-[#D8B4FE]",
      icon: ShieldAlert,
      desc: "24-hr local city fulfillment guarantee versus competitor 4-day shipping lag.",
    },
    {
      title: "Risk Assessment",
      score: "87/100",
      color: "bg-[#FFD6B8]",
      icon: PieChart,
      desc: "Supply chain risk mitigated by contracts with 2 regional fallback manufacturers.",
    },
  ];

  return (
    <section id="investor" className="py-24 bg-[#FFF1D6] relative overflow-hidden border-b-2 border-[#1E1E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-[#FF7B6B] text-white px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider rotate-1">
            <Briefcase size={14} className="text-[#FFD84D]" />
            Investor Mode Showcase 💼
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#1E1E2A]">
            Investor Readiness: <span className="marker-yellow">91%</span>
          </h2>

          <p className="font-body text-base sm:text-lg text-[#1E1E2A]/85 max-w-xl mx-auto">
            Vector prepares your startup for venture capital, angel funding, and institutional pitch meetings.
          </p>
        </div>

        {/* Top Hero Pitch Card */}
        <div className="bg-white border-3 border-[#1E1E2A] rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0px_#1E1E2A] mb-12 relative space-y-8">
          
          {/* Recommendation Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Score Card */}
            <div className="bg-[#FFD84D] border-2 border-[#1E1E2A] rounded-2xl p-5 shadow-[4px_4px_0px_#1E1E2A] space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]">Investment Score</span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-black text-4xl text-[#1E1E2A]">91%</span>
                <span className="text-xs font-heading font-bold text-[#FF7B6B]">Top 5% Tier</span>
              </div>
              <span className="text-[10px] bg-white text-[#1E1E2A] px-2 py-0.5 rounded-md font-bold border border-[#1E1E2A]">
                Investor Confidence: 89%
              </span>
            </div>

            {/* Stage Card */}
            <div className="bg-[#4FC3C8] border-2 border-[#1E1E2A] rounded-2xl p-5 shadow-[4px_4px_0px_#1E1E2A] space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]">Recommended Stage</span>
              <p className="font-heading font-black text-3xl text-[#1E1E2A]">Pre-Seed</p>
              <span className="text-[10px] bg-white text-[#1E1E2A] px-2 py-0.5 rounded-md font-bold border border-[#1E1E2A]">
                Optimal Target Window
              </span>
            </div>

            {/* Target Raise Card */}
            <div className="bg-[#FF6FAE] border-2 border-[#1E1E2A] rounded-2xl p-5 shadow-[4px_4px_0px_#1E1E2A] space-y-2 flex flex-col justify-between text-white">
              <span className="text-[10px] font-heading font-extrabold uppercase text-white">Estimated Raise</span>
              <p className="font-heading font-black text-2xl sm:text-3xl text-white">₹35L – ₹50L</p>
              <span className="text-[10px] bg-[#1E1E2A] text-white px-2 py-0.5 rounded-md font-bold border border-white">
                18-Month Runway Target
              </span>
            </div>

            {/* Valuation Card */}
            <div className="bg-[#D8B4FE] border-2 border-[#1E1E2A] rounded-2xl p-5 shadow-[4px_4px_0px_#1E1E2A] space-y-2 flex flex-col justify-between">
              <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]">Pre-Money Valuation</span>
              <p className="font-heading font-black text-2xl sm:text-3xl text-[#1E1E2A]">₹2.5Cr – ₹4.0Cr</p>
              <span className="text-[10px] bg-white text-[#1E1E2A] px-2 py-0.5 rounded-md font-bold border border-[#1E1E2A]">
                Regional Peer Benchmark
              </span>
            </div>

          </div>

          {/* AI Investor Quote Banner */}
          <div className="bg-[#FFF1D6] border-2 border-[#1E1E2A] rounded-2xl p-5 shadow-[4px_4px_0px_#1E1E2A] flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FF7B6B] text-white border-2 border-[#1E1E2A] flex items-center justify-center flex-shrink-0 font-heading font-black text-lg shadow-[2px_2px_0px_#1E1E2A]">
              VC
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-heading font-extrabold uppercase text-[#FF7B6B] tracking-wider">
                AI Investor Verdict:
              </span>
              <p className="font-heading font-extrabold text-sm sm:text-base text-[#1E1E2A] leading-snug">
                &ldquo;If I were an investor, I would fund this business after validating customer acquisition through a 6-week MVP. The unit economics are solid with a 3.4x LTV:CAC projection.&rdquo;
              </p>
            </div>
          </div>

          {/* Interactive Action Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            <button
              onClick={() => setActiveModal("pitch")}
              className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>Generate Pitch Deck</span>
            </button>

            <button
              onClick={() => setActiveModal("financials")}
              className="bg-[#4FC3C8] hover:bg-[#FFD84D] text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
            >
              <PieChart size={16} />
              <span>Generate Financials</span>
            </button>

            <button
              onClick={() => setActiveModal("onepager")}
              className="bg-[#FFD84D] hover:bg-[#FF7B6B] text-[#1E1E2A] hover:text-white font-heading font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
            >
              <FileText size={16} />
              <span>Generate One-Pager</span>
            </button>

            <button
              onClick={() => setActiveModal("qa")}
              className="bg-[#D8B4FE] hover:bg-[#FFD84D] text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm py-3.5 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare size={16} />
              <span>Practice Investor Q&A</span>
            </button>
          </div>

        </div>

        {/* 6 Investor Readiness Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={sec.title}
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-2xl ${sec.color} border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A]`}>
                      <Icon size={20} />
                    </div>
                    <span className="font-heading font-black text-sm text-[#1E1E2A] bg-[#FFF1D6] px-2.5 py-1 rounded-xl border border-[#1E1E2A]">
                      {sec.score}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-[#1E1E2A]">{sec.title}</h3>
                  <p className="font-body text-xs text-[#1E1E2A]/85 leading-relaxed">{sec.desc}</p>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-heading font-extrabold text-[#FF7B6B]">
                  <CheckCircle2 size={14} />
                  <span>Audited by Vector Investor Engine</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Interactive Feature Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1E1E2A]/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFF9EF] border-4 border-[#1E1E2A] rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0px_#1E1E2A] max-w-xl w-full space-y-6 relative"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-2 bg-[#FF7B6B] text-white rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]"
              >
                <X size={18} />
              </button>

              {activeModal === "pitch" && (
                <div className="space-y-4">
                  <span className="bg-[#FFD84D] text-[#1E1E2A] text-xs font-heading font-extrabold px-3 py-1 rounded-xl border border-[#1E1E2A]">
                    12-Slide VC Deck Ready 📊
                  </span>
                  <h3 className="font-heading font-black text-2xl text-[#1E1E2A]">Generated Investor Pitch Deck</h3>
                  <p className="font-body text-xs text-[#1E1E2A]/85 leading-relaxed">
                    Vector has generated your 12-slide presentation covering Problem, Solution, Market Size, Traction, Business Model, Team, and Financial Projections.
                  </p>
                  <a
                    href="/workspace/investor"
                    className="block text-center bg-[#FF7B6B] text-white font-heading font-extrabold text-sm py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]"
                  >
                    Open Pitch Deck Studio in Workspace →
                  </a>
                </div>
              )}

              {activeModal === "financials" && (
                <div className="space-y-4">
                  <span className="bg-[#4FC3C8] text-[#1E1E2A] text-xs font-heading font-extrabold px-3 py-1 rounded-xl border border-[#1E1E2A]">
                    12-Month Financial Model 📈
                  </span>
                  <h3 className="font-heading font-black text-2xl text-[#1E1E2A]">Financial Projection Summary</h3>
                  <div className="bg-white border-2 border-[#1E1E2A] rounded-2xl p-4 space-y-2 text-xs font-body">
                    <div className="flex justify-between font-bold"><span>Month 1 Revenue:</span><span>₹45,000</span></div>
                    <div className="flex justify-between font-bold"><span>Month 4 (Breakeven):</span><span>₹1,85,000</span></div>
                    <div className="flex justify-between font-bold text-[#FF7B6B]"><span>Month 12 Target:</span><span>₹8,50,000</span></div>
                  </div>
                  <a
                    href="/workspace/budget"
                    className="block text-center bg-[#4FC3C8] text-[#1E1E2A] font-heading font-extrabold text-sm py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]"
                  >
                    Open Financial Planner →
                  </a>
                </div>
              )}

              {activeModal === "onepager" && (
                <div className="space-y-4">
                  <span className="bg-[#FF6FAE] text-white text-xs font-heading font-extrabold px-3 py-1 rounded-xl border border-[#1E1E2A]">
                    Executive Summary Sheet 📋
                  </span>
                  <h3 className="font-heading font-black text-2xl text-[#1E1E2A]">1-Page Teaser Summary</h3>
                  <p className="font-body text-xs text-[#1E1E2A]/85 leading-relaxed">
                    Designed for cold investor emails and intro warm leads. Highlights TAM/SAM/SOM, unit economics, founding team, and funding ask.
                  </p>
                  <a
                    href="/workspace/documents"
                    className="block text-center bg-[#FF6FAE] text-white font-heading font-extrabold text-sm py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]"
                  >
                    Download One-Pager PDF →
                  </a>
                </div>
              )}

              {activeModal === "qa" && (
                <div className="space-y-4">
                  <span className="bg-[#D8B4FE] text-[#1E1E2A] text-xs font-heading font-extrabold px-3 py-1 rounded-xl border border-[#1E1E2A]">
                    AI VC Simulator 💬
                  </span>
                  <h3 className="font-heading font-black text-2xl text-[#1E1E2A]">Practice Investor Q&A</h3>
                  <div className="bg-white border-2 border-[#1E1E2A] rounded-2xl p-4 text-xs font-body space-y-1">
                    <p className="font-bold text-[#FF7B6B]">Investor Q: &ldquo;What stops a larger competitor from copying you?&rdquo;</p>
                    <p className="text-[#1E1E2A]/80 font-medium">Vector Recommended A: &ldquo;Our moat lies in our 24-hr hyper-local fulfillment network and proprietary supplier contracts.&rdquo;</p>
                  </div>
                  <a
                    href="/workspace/investor"
                    className="block text-center bg-[#D8B4FE] text-[#1E1E2A] font-heading font-extrabold text-sm py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]"
                  >
                    Start AI Investor Simulator →
                  </a>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
