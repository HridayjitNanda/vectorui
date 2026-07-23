"use client";

import { motion } from "framer-motion";
import { Sparkles, Rocket, TrendingUp, Target, DollarSign, CheckCircle2, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#FFF1D6] overflow-hidden pt-24 pb-16"
    >
      {/* Background Animated Blobs & Doodles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-12 left-10 w-72 h-72 bg-[#FFD6B8] blob-1 opacity-70 filter blur-xl animate-float-slow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#4FC3C8] blob-2 opacity-50 filter blur-2xl animate-float-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#FF6FAE] blob-3 opacity-40 filter blur-xl animate-float-slow" style={{ animationDelay: "4s" }} />

        {/* Hand-drawn Doodles & Sparkles */}
        <span className="absolute top-28 left-1/4 text-2xl text-[#1E1E2A] animate-spin-slow opacity-60">✦</span>
        <span className="absolute bottom-20 left-12 text-3xl text-[#FF7B6B] rotate-12 opacity-80">★</span>
        <span className="absolute top-40 right-16 text-4xl text-[#FFD84D] -rotate-12 opacity-80">✹</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── Left Column: Headline & Sticker Content (7 cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Top Sticker Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FFD84D] text-[#1E1E2A] px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] -rotate-1 font-heading font-extrabold text-xs uppercase tracking-wider">
              <Sparkles size={14} className="text-[#FF7B6B]" />
              <span>AI Business Co-Founder 🚀</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-[#1E1E2A] leading-[1.08] tracking-tight">
              Turn your idea into{" "}
              <span className="relative inline-block px-3 py-1 bg-[#FF6FAE] text-white rounded-2xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] rotate-1">
                reality
              </span>{" "}
              with <span className="marker-yellow">Vector.</span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-base sm:text-xl text-[#1E1E2A]/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Every great business starts with one idea. Vector converts your vision into market research, budgets, competitors, suppliers, and launch roadmaps — powered by AI reasoning, not templates.
            </p>

            {/* Sticker CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="/login"
                className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-extrabold text-sm sm:text-base px-7 py-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[5px_5px_0px_#1E1E2A] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1E1E2A] transition-all flex items-center gap-2 -rotate-1"
              >
                <span>Start Building Now</span>
                <Rocket size={18} />
              </a>

              <a
                href="#features"
                className="bg-[#FFFFFF] text-[#1E1E2A] font-heading font-bold text-sm sm:text-base px-6 py-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] hover:bg-[#FFD6B8] transition-all flex items-center gap-2 rotate-1"
              >
                <span>Explore Features</span>
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Social Proof Sticker */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <div className="bg-[#FFF9EF] px-4 py-2 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#FF7B6B", "#FFD84D", "#4FC3C8", "#FF6FAE"].map((c, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 rounded-full border-2 border-[#1E1E2A] flex items-center justify-center text-[10px] font-bold text-[#1E1E2A]"
                      style={{ backgroundColor: c }}
                    >
                      {["S", "A", "M", "K"][idx]}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="font-heading font-extrabold text-xs text-[#1E1E2A]">2,400+ Founders</p>
                  <p className="text-[10px] text-[#1E1E2A]/70 font-body">Building with Vector</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right Column: AI Founder Workspace Card Poster (5 cols) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Workspace Poster Canvas */}
            <div className="bg-white border-3 border-[#1E1E2A] rounded-3xl p-5 shadow-[8px_8px_0px_#1E1E2A] space-y-4 relative">
              
              {/* Workspace Header */}
              <div className="flex items-center justify-between border-b-2 border-[#1E1E2A] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF7B6B] border border-[#1E1E2A]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFD84D] border border-[#1E1E2A]" />
                  <div className="w-3 h-3 rounded-full bg-[#4FC3C8] border border-[#1E1E2A]" />
                </div>
                <span className="font-heading font-bold text-xs text-[#1E1E2A] bg-[#FFF1D6] px-2.5 py-0.5 rounded-lg border border-[#1E1E2A]">
                  Vector OS v2.0 ✦
                </span>
              </div>

              {/* Inner Dashboard Cards */}
              <div className="space-y-3 font-body">
                {/* Executive Summary Widget */}
                <div className="bg-[#FFD6B8] border-2 border-[#1E1E2A] rounded-2xl p-3.5 space-y-1 shadow-[3px_3px_0px_#1E1E2A]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]">AI Executive Strategy</span>
                    <span className="text-[10px] bg-white text-[#1E1E2A] font-bold px-2 py-0.5 rounded-md border border-[#1E1E2A]">98.4% Confidence</span>
                  </div>
                  <p className="text-xs text-[#1E1E2A] font-semibold leading-snug">
                    Launch D2C Eco-Fashion store in Chandigarh. High regional demand detected (+14.8% YoY).
                  </p>
                </div>

                {/* Grid Widgets */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-[#4FC3C8]/30 border-2 border-[#1E1E2A] rounded-2xl p-3 space-y-1 shadow-[2.5px_2.5px_0px_#1E1E2A]">
                    <div className="flex items-center gap-1 text-[10px] font-heading font-extrabold text-[#1E1E2A]">
                      <TrendingUp size={12} /> Demand Score
                    </div>
                    <p className="text-xl font-heading font-black text-[#1E1E2A]">88/100</p>
                  </div>

                  <div className="bg-[#FFD84D]/40 border-2 border-[#1E1E2A] rounded-2xl p-3 space-y-1 shadow-[2.5px_2.5px_0px_#1E1E2A]">
                    <div className="flex items-center gap-1 text-[10px] font-heading font-extrabold text-[#1E1E2A]">
                      <DollarSign size={12} /> Target Budget
                    </div>
                    <p className="text-xl font-heading font-black text-[#1E1E2A]">₹2,00,000</p>
                  </div>
                </div>

                {/* Timeline Mini Roadmap Widget */}
                <div className="bg-[#FFF1D6] border-2 border-[#1E1E2A] rounded-2xl p-3 space-y-2 shadow-[3px_3px_0px_#1E1E2A]">
                  <div className="flex items-center justify-between text-[10px] font-heading font-extrabold text-[#1E1E2A]">
                    <span>5-Week Launch Roadmap</span>
                    <CheckCircle2 size={12} className="text-[#FF7B6B]" />
                  </div>
                  <div className="w-full bg-white border border-[#1E1E2A] h-3 rounded-full overflow-hidden p-0.5">
                    <div className="bg-[#FF7B6B] h-full rounded-full w-4/5" />
                  </div>
                </div>
              </div>

              {/* ── FLOATING STICKERS SURROUNDING HERO ── */}

              {/* Sticker 1: Market Found */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-2, 1, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-[#4FC3C8] text-[#1E1E2A] px-3.5 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase flex items-center gap-1.5 -rotate-3"
              >
                <span>Market Found ✦</span>
              </motion.div>

              {/* Sticker 2: AI Strategy Ready */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [3, -1, 3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -right-4 bg-[#FFD84D] text-[#1E1E2A] px-4 py-2 rounded-xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase flex items-center gap-1.5 rotate-3"
              >
                <span>AI Strategy Ready 🚀</span>
              </motion.div>

              {/* Sticker 3: Competitor Detected */}
              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -right-8 bg-[#FF6FAE] text-white px-3 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3.5px_3.5px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase flex items-center gap-1.5 rotate-6"
              >
                <span>Competitor Detected 🎯</span>
              </motion.div>

              {/* Sticker 4: Roadmap Generated */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-5 -left-6 bg-[#FF7B6B] text-white px-3.5 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3.5px_3.5px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase flex items-center gap-1.5 -rotate-6"
              >
                <span>Roadmap Generated 📋</span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
