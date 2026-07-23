"use client";

import { motion } from "framer-motion";
import { Search, BarChart3, Wallet, Target, Sparkles, MessageSquare } from "lucide-react";

export default function WhyVectorSection() {
  return (
    <section id="features" className="py-24 bg-[#FFF1D6] relative overflow-hidden border-t-2 border-b-2 border-[#1E1E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block bg-[#FFD84D] text-[#1E1E2A] px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider -rotate-1">
            AI Co-Founder Features ✦
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#1E1E2A] leading-tight max-w-3xl mx-auto">
            Starting a business shouldn&apos;t require{" "}
            <span className="marker-pink">months of research.</span>
          </h2>

          <p className="font-body text-base sm:text-lg text-[#1E1E2A]/85 max-w-2xl mx-auto leading-relaxed">
            Vector compresses months of market research, competitor benchmarks, supplier sourcing, and financial planning into a single AI-powered platform.
          </p>
        </div>

        {/* 4 Poster Feature Collectible Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* 1. Market Intelligence (Teal Card) */}
          <motion.div
            whileHover={{ y: -6, rotate: -1 }}
            className="bg-[#4FC3C8] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] flex flex-col justify-between space-y-6 relative"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#1E1E2A] flex items-center justify-center text-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A]">
                <BarChart3 size={24} />
              </div>
              <span className="inline-block bg-[#FFD84D] text-[#1E1E2A] text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md border border-[#1E1E2A]">
                Market Intelligence
              </span>
              <h3 className="font-heading font-extrabold text-xl text-[#1E1E2A]">Real-World Demand</h3>
              <p className="font-body text-xs text-[#1E1E2A]/90 leading-relaxed">
                Analyze target market demographics, seasonality, TAM/SAM/SOM sizing, and regional growth scores.
              </p>
            </div>

            {/* Mini Visual Widget */}
            <div className="bg-white border-2 border-[#1E1E2A] rounded-2xl p-3 shadow-[3px_3px_0px_#1E1E2A] space-y-1">
              <div className="flex justify-between text-[10px] font-heading font-bold text-[#1E1E2A]">
                <span>Regional Demand</span>
                <span>+14.8% YoY</span>
              </div>
              <div className="w-full bg-[#FFF1D6] border border-[#1E1E2A] h-2 rounded-full overflow-hidden">
                <div className="bg-[#FF7B6B] h-full w-4/5" />
              </div>
            </div>

            {/* Floating Sticker */}
            <div className="absolute -top-3 -right-2 bg-[#FF7B6B] text-white text-[9px] font-heading font-extrabold px-2.5 py-1 rounded-lg border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] rotate-6">
              Opportunity Found ✦
            </div>
          </motion.div>

          {/* 2. Budget Intelligence (Yellow Card) */}
          <motion.div
            whileHover={{ y: -6, rotate: 1 }}
            className="bg-[#FFD84D] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] flex flex-col justify-between space-y-6 relative"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#1E1E2A] flex items-center justify-center text-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A]">
                <Wallet size={24} />
              </div>
              <span className="inline-block bg-[#FF7B6B] text-white text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md border border-[#1E1E2A]">
                Budget Planning
              </span>
              <h3 className="font-heading font-extrabold text-xl text-[#1E1E2A]">Capital Optimizer</h3>
              <p className="font-body text-xs text-[#1E1E2A]/90 leading-relaxed">
                Automate line-item cost estimates, inventory allocation, and emergency cash flow buffers.
              </p>
            </div>

            {/* Mini Visual Widget */}
            <div className="bg-white border-2 border-[#1E1E2A] rounded-2xl p-3 shadow-[3px_3px_0px_#1E1E2A] flex items-center justify-between">
              <span className="text-[10px] font-heading font-bold text-[#1E1E2A]">Stored Budget</span>
              <span className="text-xs font-heading font-extrabold text-[#FF7B6B]">₹2,00,000</span>
            </div>

            {/* Floating Sticker */}
            <div className="absolute -top-3 -right-2 bg-[#4FC3C8] text-[#1E1E2A] text-[9px] font-heading font-extrabold px-2.5 py-1 rounded-lg border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] -rotate-3">
              Capital Saved 💰
            </div>
          </motion.div>

          {/* 3. Competition Radar (Pink Card) */}
          <motion.div
            whileHover={{ y: -6, rotate: -1 }}
            className="bg-[#FF6FAE] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] flex flex-col justify-between space-y-6 relative text-white"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#1E1E2A] flex items-center justify-center text-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A]">
                <Target size={24} />
              </div>
              <span className="inline-block bg-[#1E1E2A] text-white text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md border border-white">
                Competitor Intel
              </span>
              <h3 className="font-heading font-extrabold text-xl text-white">Review Complaint Patterns</h3>
              <p className="font-body text-xs text-white/90 leading-relaxed">
                Scan Google Reviews of nearby incumbents to find underserved customer pain points and unfulfilled gaps.
              </p>
            </div>

            {/* Mini Visual Widget */}
            <div className="bg-white text-[#1E1E2A] border-2 border-[#1E1E2A] rounded-2xl p-3 shadow-[3px_3px_0px_#1E1E2A] space-y-1">
              <span className="text-[9px] font-heading font-bold text-[#FF7B6B]">Unserved Moat</span>
              <p className="text-[10px] font-body font-semibold">Offer 24-hr local city delivery guarantee</p>
            </div>

            {/* Floating Sticker */}
            <div className="absolute -top-3 -right-2 bg-[#FFD84D] text-[#1E1E2A] text-[9px] font-heading font-extrabold px-2.5 py-1 rounded-lg border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] rotate-3">
              Moat Unlocked 🎯
            </div>
          </motion.div>

          {/* 4. AI Advisor Chat Notebook (Purple Card) */}
          <motion.div
            whileHover={{ y: -6, rotate: 1 }}
            className="bg-[#D8B4FE] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] flex flex-col justify-between space-y-6 relative"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#1E1E2A] flex items-center justify-center text-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A]">
                <MessageSquare size={24} />
              </div>
              <span className="inline-block bg-[#4FC3C8] text-[#1E1E2A] text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md border border-[#1E1E2A]">
                AI Co-Founder Panel
              </span>
              <h3 className="font-heading font-extrabold text-xl text-[#1E1E2A]">7-Expert Reasoning</h3>
              <p className="font-body text-xs text-[#1E1E2A]/90 leading-relaxed">
                Convene specialized AI advisors (*Finance, Marketing, Operations, Risk, Customer, Growth, Competition*) to debate trade-offs.
              </p>
            </div>

            {/* Mini Visual Notebook Widget */}
            <div className="bg-white border-2 border-[#1E1E2A] rounded-2xl p-3 shadow-[3px_3px_0px_#1E1E2A] space-y-1">
              <p className="text-[11px] handwritten text-[#FF7B6B] font-bold">
                “Prioritize Meta ads testing over physical store lease for Month 1.”
              </p>
            </div>

            {/* Floating Sticker */}
            <div className="absolute -top-3 -right-2 bg-[#FF6FAE] text-white text-[9px] font-heading font-extrabold px-2.5 py-1 rounded-lg border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] -rotate-3">
              Advisor Active 🎓
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
