"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const deliverables = [
  {
    id: "market",
    emoji: "📊",
    color: "#60A5FA",
    bg: "#EEF4FF",
    title: "Market Research",
    description: "TAM, SAM, SOM analysis. Trends, growth rates, and your addressable audience — all mapped.",
  },
  {
    id: "budget",
    emoji: "💰",
    color: "#34D399",
    bg: "#EEFAF5",
    title: "Budget Allocation",
    description: "Startup cost breakdown. Where to spend, where to save, and realistic runway estimates.",
  },
  {
    id: "competition",
    emoji: "🏆",
    color: "#F472B6",
    bg: "#FFF0F8",
    title: "Competition Analysis",
    description: "Who your competitors are, what they charge, their weaknesses, and your competitive edge.",
  },
  {
    id: "suppliers",
    emoji: "🤝",
    color: "#818CF8",
    bg: "#F0EEFF",
    title: "Supplier Recommendations",
    description: "Curated list of suppliers and manufacturers relevant to your product category.",
  },
  {
    id: "roadmap",
    emoji: "🚀",
    color: "#FF6B35",
    bg: "#FFF3EE",
    title: "Launch Roadmap",
    description: "Week-by-week execution plan from idea validation to first sale — no fluff.",
  },
  {
    id: "risk",
    emoji: "⚠️",
    color: "#FFD166",
    bg: "#FFF9E6",
    title: "Risk Analysis",
    description: "Top risks ranked by impact. Mitigation strategies included so you're never blindsided.",
  },
  {
    id: "strategy",
    emoji: "♟️",
    color: "#1B2A4A",
    bg: "#EEF0F5",
    title: "Business Strategy",
    description: "GTM strategy, pricing model, revenue streams, and your 90-day action plan.",
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function WhatYouReceiveSection() {
  return (
    <SectionWrapper id="deliverables" background="white">
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-brand-mint/20 text-green-700 rounded-full text-sm font-heading font-semibold mb-4"
        >
          What You Receive
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue leading-tight"
        >
          One report.{" "}
          <span className="text-gradient-coral">Everything you need.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-text-secondary text-lg max-w-xl mx-auto mt-4"
        >
          Your Business Intelligence Report covers every angle of your startup — delivered in minutes, not months.
        </motion.p>
      </div>

      {/* Cards grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        {deliverables.map((item, i) => (
          <motion.div
            key={item.id}
            variants={card}
            whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className={`group bg-white rounded-3xl p-6 shadow-card border border-gray-100 cursor-default
              ${i === 6 ? "sm:col-span-2 lg:col-span-3 xl:col-span-1" : ""}
            `}
          >
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: item.bg }}
            >
              {item.emoji}
            </div>

            {/* Title */}
            <h3 className="font-heading font-bold text-brand-blue text-base mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="font-body text-text-muted text-sm leading-relaxed">
              {item.description}
            </p>

            {/* Hover color indicator */}
            <div
              className="mt-4 h-0.5 rounded-full transition-all duration-300 w-0 group-hover:w-full"
              style={{ backgroundColor: item.color }}
            />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
