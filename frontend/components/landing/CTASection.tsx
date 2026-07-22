"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand-blue py-28 lg:py-36"
    >
      {/* Background blobs */}
      <div
        className="blob-1 absolute -top-20 -right-20 w-80 h-80 opacity-20"
        style={{ background: "linear-gradient(135deg, #FF6B35, #FFD166)" }}
        aria-hidden="true"
      />
      <div
        className="blob-2 absolute -bottom-20 -left-20 w-64 h-64 opacity-15"
        style={{ background: "linear-gradient(135deg, #60A5FA, #34D399)" }}
        aria-hidden="true"
      />

      {/* Floating shapes */}
      <div className="absolute top-12 left-1/4 animate-float-slow opacity-20" aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M20 2L23.5 14H36L26 21.5L29.5 33.5L20 26L10.5 33.5L14 21.5L4 14H16.5L20 2Z" fill="#FFD166" />
        </svg>
      </div>
      <div className="absolute bottom-16 right-1/4 animate-float-medium opacity-20" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="#FF6B35" strokeWidth="3" strokeDasharray="8 4" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-sm font-heading font-semibold mb-6"
        >
          ✨ Free to get started
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6"
        >
          Ready to build{" "}
          <span
            className="inline-block"
            style={{
              background: "linear-gradient(135deg, #FFD166 0%, #FF6B35 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            your business?
          </span>
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-white/70 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join thousands of founders who stopped guessing and started building.
          Your idea deserves a real strategy — not a template.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="/onboarding">
            <Button variant="primary" size="lg">
              Start Building — It&apos;s Free →
            </Button>
          </a>
          <button className="font-body text-white/70 text-sm hover:text-white transition-colors underline underline-offset-4">
            See an example report first
          </button>
        </motion.div>

        {/* Small reassurance */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 font-body text-white/40 text-xs"
        >
          No credit card required · Report ready in under 5 minutes · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}
