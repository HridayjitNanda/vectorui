"use client";

import { motion } from "framer-motion";
import { Lightbulb, MessageCircle, BarChart3, Rocket, CheckCircle2 } from "lucide-react";

const journeySteps = [
  {
    step: "01",
    title: "Idea",
    icon: Lightbulb,
    badgeColor: "bg-[#FFD84D]",
    textColor: "text-[#1E1E2A]",
    desc: "Tell Vector your business concept in plain language.",
  },
  {
    step: "02",
    title: "AI Interview",
    icon: MessageCircle,
    badgeColor: "bg-[#FF7B6B]",
    textColor: "text-white",
    desc: "Answer dynamic consultant questions tailored to your goals.",
  },
  {
    step: "03",
    title: "Market Analysis",
    icon: BarChart3,
    badgeColor: "bg-[#4FC3C8]",
    textColor: "text-[#1E1E2A]",
    desc: "AI gathers TAM/SAM/SOM demand & competitor reviews.",
  },
  {
    step: "04",
    title: "Execution Plan",
    icon: CheckCircle2,
    badgeColor: "bg-[#FF6FAE]",
    textColor: "text-white",
    desc: "Convert insights into tasks, budgets, documents & emails.",
  },
  {
    step: "05",
    title: "Launch",
    icon: Rocket,
    badgeColor: "bg-[#D8B4FE]",
    textColor: "text-[#1E1E2A]",
    desc: "Pitch investors, execute team tasks, and launch your business.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-[#FFF1D6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block bg-[#FF7B6B] text-white px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider rotate-1">
            5-Stage Playful Journey ⚡
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#1E1E2A]">
            From idea to strategy in <span className="marker-yellow">three simple steps.</span>
          </h2>

          <p className="font-body text-base text-[#1E1E2A]/85 max-w-xl mx-auto">
            No templates. No blank pages. Vector guides you step-by-step from raw idea to investor-ready business.
          </p>
        </div>

        {/* 5-Step Hand-Drawn Journey Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {journeySteps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[5px_5px_0px_#1E1E2A] space-y-3 relative flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-heading font-black px-2.5 py-1 rounded-lg border border-[#1E1E2A] ${s.badgeColor} ${s.textColor}`}>
                      Step {s.step}
                    </span>
                    <Icon size={20} className="text-[#1E1E2A]" />
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-[#1E1E2A]">{s.title}</h3>
                  <p className="font-body text-xs text-[#1E1E2A]/80 leading-relaxed">{s.desc}</p>
                </div>

                {/* Step Connector Arrow */}
                {idx < journeySteps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 font-heading font-black text-lg text-[#FF7B6B]">
                    ➔
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
