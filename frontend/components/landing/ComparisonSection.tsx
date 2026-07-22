"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { X, Check } from "lucide-react";

const withoutVector = [
  "Weeks of exhausting research",
  "Expensive business consultants",
  "Random YouTube rabbit holes",
  "Messy Excel spreadsheets",
  "Guessing your target market",
  "No idea if the idea is viable",
];

const withVector = [
  "One AI-powered conversation",
  "Complete Business Intelligence Report",
  "Market research in minutes",
  "Budget allocation done for you",
  "Competitor analysis included",
  "Ready to execute immediately",
];

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const listItem = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export default function ComparisonSection() {
  return (
    <SectionWrapper id="comparison" background="offwhite">
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-heading font-semibold mb-4"
        >
          The Difference
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue"
        >
          The old way vs.{" "}
          <span className="text-gradient-coral">the Vector way.</span>
        </motion.h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {/* Without Vector */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeLeft}
          className="bg-white rounded-3xl p-8 shadow-soft border border-gray-100"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <span className="text-xl">😰</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-gray-500">Without Vector</h3>
              <p className="text-xs text-gray-400 font-body">The painful way</p>
            </div>
          </div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
            className="space-y-3"
          >
            {withoutVector.map((item) => (
              <motion.li key={item} variants={listItem} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <X size={12} className="text-red-500" />
                </div>
                <span className="font-body text-gray-500 text-sm line-through decoration-gray-300">
                  {item}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          {/* Time indicator */}
          <div className="mt-8 p-4 bg-gray-50 rounded-2xl text-center">
            <div className="font-heading font-bold text-2xl text-gray-400">4–12 weeks</div>
            <div className="font-body text-xs text-gray-400 mt-1">average planning time</div>
          </div>
        </motion.div>

        {/* With Vector */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeRight}
          className="bg-gradient-blue rounded-3xl p-8 shadow-card relative overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-coral/20 blob-1" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-yellow/20 blob-2" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-xl">🚀</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white">With Vector</h3>
                <p className="text-xs text-white/60 font-body">The smart way</p>
              </div>
            </div>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
              className="space-y-3"
            >
              {withVector.map((item) => (
                <motion.li key={item} variants={listItem} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-mint/30 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-brand-mint" />
                  </div>
                  <span className="font-body text-white text-sm font-medium">
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Time indicator */}
            <div className="mt-8 p-4 bg-white/10 rounded-2xl text-center border border-white/20">
              <div className="font-heading font-bold text-2xl text-brand-yellow">Under 5 minutes</div>
              <div className="font-body text-xs text-white/60 mt-1">from idea to full report</div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
