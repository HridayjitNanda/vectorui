"use client";

import { motion } from "framer-motion";
import { Sparkles, Rocket, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section id="cta" className="py-24 bg-[#FFF1D6] relative overflow-hidden px-4 sm:px-6 lg:px-8">
      
      {/* Giant Festival Poster Canvas */}
      <div className="max-w-5xl mx-auto bg-[#FF7B6B] border-4 border-[#1E1E2A] rounded-3xl p-8 sm:p-14 shadow-[10px_10px_0px_#1E1E2A] relative overflow-hidden text-center space-y-8">
        
        {/* Floating Doodles & Stickers */}
        <div className="absolute top-4 left-6 bg-[#FFD84D] text-[#1E1E2A] px-3 py-1 rounded-xl border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase -rotate-6">
          Limited Edition ✦
        </div>

        <div className="absolute bottom-6 right-6 bg-[#4FC3C8] text-[#1E1E2A] px-3.5 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase rotate-6 hidden sm:block">
          Launch Ready 🚀
        </div>

        {/* Header Tag */}
        <div className="inline-flex items-center gap-2 bg-white text-[#1E1E2A] px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider rotate-1">
          <Sparkles size={14} className="text-[#FF7B6B]" />
          <span>Your Idea Deserves a Strategy</span>
        </div>

        {/* Main Headline */}
        <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-tight max-w-3xl mx-auto">
          Ready to build something <span className="underline decoration-[#FFD84D] decoration-wavy">extraordinary?</span>
        </h2>

        {/* Description */}
        <p className="font-body text-base sm:text-xl text-white/95 max-w-xl mx-auto leading-relaxed">
          Join thousands of entrepreneurs using Vector as their AI co-founder to research markets, optimize budgets, and launch with confidence.
        </p>

        {/* Sticker CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href="/login"
            className="bg-[#FFD84D] hover:bg-white text-[#1E1E2A] font-heading font-extrabold text-base px-8 py-4 rounded-2xl border-3 border-[#1E1E2A] shadow-[5px_5px_0px_#1E1E2A] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1E1E2A] transition-all flex items-center gap-2 -rotate-1"
          >
            <span>Start Building Now</span>
            <Rocket size={20} />
          </a>

          <a
            href="#features"
            className="bg-white text-[#1E1E2A] font-heading font-bold text-base px-7 py-4 rounded-2xl border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] hover:bg-[#FFD6B8] transition-all flex items-center gap-2 rotate-1"
          >
            <span>Explore All Features</span>
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
