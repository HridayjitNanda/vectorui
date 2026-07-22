"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Card from "@/components/ui/Card";

const problems = [
  {
    id: "suppliers",
    emoji: "🔍",
    color: "#FF6B35",
    bg: "#FFF3EE",
    title: "Finding Suppliers",
    description:
      "Weeks spent cold-emailing manufacturers, comparing quotes, and guessing if you're getting a fair deal.",
  },
  {
    id: "market",
    emoji: "📊",
    color: "#60A5FA",
    bg: "#EEF4FF",
    title: "Understanding Markets",
    description:
      "Hours of research to figure out your TAM, SAM, SOM — and it's still mostly guesswork.",
  },
  {
    id: "budget",
    emoji: "💰",
    color: "#34D399",
    bg: "#EEFAF5",
    title: "Planning Budgets",
    description:
      "Spreadsheet chaos. Inconsistent cost estimates. No idea which startup costs to actually prioritize.",
  },
  {
    id: "competitors",
    emoji: "🏆",
    color: "#F472B6",
    bg: "#FFF0F8",
    title: "Researching Competitors",
    description:
      "You need to know who you're up against, what they charge, and where their gaps are. That takes time.",
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function WhyVectorSection() {
  return (
    <SectionWrapper id="features" background="white">
      <div className="text-center mb-16">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-brand-coral/10 text-brand-coral rounded-full text-sm font-heading font-semibold mb-4"
        >
          Why Vector Exists
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue leading-tight max-w-3xl mx-auto mb-6"
        >
          Starting a business shouldn&apos;t require{" "}
          <span className="text-gradient-coral">months of research.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          People spend weeks hunting for answers that should take minutes.
          Vector compresses months of business research into a single AI-powered conversation.
        </motion.p>
      </div>

      {/* Problem cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {problems.map((p) => (
          <motion.div key={p.id} variants={fadeUp}>
            <Card hover padding="lg" className="h-full group">
              {/* Illustration */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: p.bg }}
              >
                {p.emoji}
              </div>

              <h3 className="font-heading font-bold text-lg text-brand-blue mb-2">
                {p.title}
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                {p.description}
              </p>

              {/* Bottom accent bar */}
              <div
                className="mt-5 h-1 rounded-full w-12 transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: p.color }}
              />
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center"
      >
        {[
          { value: "80%", label: "Less planning time" },
          { value: "3 min", label: "Average report time" },
          { value: "7+", label: "Report sections" },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="font-heading font-extrabold text-3xl text-brand-coral">{stat.value}</div>
            <div className="font-body text-sm text-text-muted mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
