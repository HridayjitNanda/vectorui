"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const steps = [
  {
    number: "01",
    icon: "💡",
    color: "#FFD166",
    bgColor: "#FFF9E6",
    title: "Tell us your idea.",
    description:
      "Describe your business in plain English. No forms, no templates. Just talk to Vector like you'd talk to a co-founder.",
    example: '"I want to open a sustainable clothing brand targeting Gen Z."',
  },
  {
    number: "02",
    icon: "🧠",
    color: "#FF6B35",
    bgColor: "#FFF0EB",
    title: "AI interviews you.",
    description:
      "Vector asks smart, dynamic questions tailored to your specific business — budget, audience, timeline, goals.",
    example: '"Who is your ideal customer? What\'s your starting budget?"',
  },
  {
    number: "03",
    icon: "📋",
    color: "#34D399",
    bgColor: "#EEFAF5",
    title: "Receive your Business Intelligence Report.",
    description:
      "In minutes, get a complete business plan: market analysis, competitor breakdown, budget allocation, supplier list, and launch roadmap.",
    example: '"Your 18-page Business Intelligence Report is ready."',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.18, ease: "easeOut" as const },
  }),
};

function AnimatedArrow({ color }: { color: string }) {
  return (
    <div className="hidden lg:flex justify-center items-center relative">
      <motion.svg
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
        style={{ originX: "0%" }}
        width="80"
        height="40"
        viewBox="0 0 80 40"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M 4 20 Q 40 4, 76 20"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray="7 5"
          fill="none"
          strokeLinecap="round"
          animate={{ strokeDashoffset: [28, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <path d="M 68 14 L 76 20 L 68 26" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </div>
  );
}

export default function HowItWorksSection() {
  return (
    <SectionWrapper id="how-it-works" background="offwhite">
      {/* Heading */}
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-heading font-semibold mb-4"
        >
          How It Works
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue leading-tight"
        >
          From idea to strategy in{" "}
          <span className="text-gradient-coral">three steps.</span>
        </motion.h2>
      </div>

      {/* Steps grid */}
      <div className="flex flex-col lg:flex-row items-stretch gap-0">
        {steps.map((step, i) => (
          <div key={step.number} className="flex flex-col lg:flex-row items-center flex-1">
            {/* Step card */}
            <motion.div
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="flex-1 w-full"
            >
              <div className="bg-white rounded-3xl shadow-card p-8 h-full border border-white/80 group hover:-translate-y-2 transition-transform duration-300">
                {/* Number + Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: step.bgColor }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="font-heading font-extrabold text-4xl"
                    style={{ color: step.color, opacity: 0.3 }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-brand-blue mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-text-secondary text-sm leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* Example quote bubble */}
                <div
                  className="rounded-2xl px-4 py-3 border-l-4 text-sm font-body italic text-text-secondary"
                  style={{
                    backgroundColor: step.bgColor,
                    borderColor: step.color,
                  }}
                >
                  {step.example}
                </div>
              </div>
            </motion.div>

            {/* Animated arrow between steps */}
            {i < steps.length - 1 && (
              <div className="my-4 lg:my-0 lg:mx-2 flex-shrink-0">
                <AnimatedArrow color={steps[i + 1].color} />
                {/* Mobile arrow */}
                <div className="lg:hidden flex justify-center">
                  <svg width="24" height="40" viewBox="0 0 24 40" fill="none" aria-hidden="true">
                    <motion.path
                      d="M 12 4 L 12 28"
                      stroke={steps[i + 1].color}
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      animate={{ strokeDashoffset: [20, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                    <path d="M 6 22 L 12 30 L 18 22" stroke={steps[i + 1].color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
