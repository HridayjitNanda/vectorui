"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";

const testimonials = [
  {
    id: "1",
    name: "Arjun Mehta",
    role: "Startup Founder, EdTech",
    avatarColor: "#FF6B35",
    avatarInitial: "A",
    rating: 5,
    quote:
      "Vector replaced 3 months of market research for me. I gave it my idea on a Tuesday evening, and by Wednesday morning I had a complete business plan with suppliers, competitors, and a launch roadmap. My co-founder thought I'd hired a consultant.",
    tag: "Used for EdTech startup",
  },
  {
    id: "2",
    name: "Priya Nair",
    role: "Cafe Owner, Mumbai",
    avatarColor: "#34D399",
    avatarInitial: "P",
    rating: 5,
    quote:
      "I had zero business background when I decided to open my cafe. Vector walked me through everything — budget allocation, local competition, even supplier recommendations for organic coffee beans. It was like having an MBA on call.",
    tag: "Used for F&B business",
  },
  {
    id: "3",
    name: "Kabir Siddiqui",
    role: "Student Entrepreneur, IIT Delhi",
    avatarColor: "#818CF8",
    avatarInitial: "K",
    rating: 5,
    quote:
      "I built my capstone business plan using Vector. My professor asked me how I had such detailed market research and a proper go-to-market strategy. The report Vector generated was honestly better than what the MBA students presented.",
    tag: "Used for university capstone",
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-brand-yellow text-base">★</span>
      ))}
    </div>
  );
}

function Avatar({ color, initial }: { color: string; initial: string }) {
  return (
    <div
      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-heading font-bold text-xl flex-shrink-0"
      style={{ backgroundColor: color }}
    >
      {initial}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" background="white">
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 bg-brand-yellow/30 text-yellow-700 rounded-full text-sm font-heading font-semibold mb-4"
        >
          Founder Stories
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-blue"
        >
          Built by dreamers,{" "}
          <span className="text-gradient-coral">powered by Vector.</span>
        </motion.h2>
      </div>

      {/* Testimonial cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            variants={fadeUp}
            whileHover={{ y: -6, rotate: 0.5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className="bg-brand-offwhite rounded-3xl p-7 border border-white shadow-soft group cursor-default"
          >
            {/* Tag */}
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-heading font-semibold mb-4"
              style={{ backgroundColor: `${t.avatarColor}20`, color: t.avatarColor }}
            >
              {t.tag}
            </div>

            {/* Rating */}
            <StarRating count={t.rating} />

            {/* Quote */}
            <blockquote className="font-body text-text-secondary text-sm leading-relaxed my-4 italic">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3 mt-5 pt-5 border-t border-gray-100">
              <Avatar color={t.avatarColor} initial={t.avatarInitial} />
              <div>
                <div className="font-heading font-bold text-brand-blue text-sm">{t.name}</div>
                <div className="font-body text-text-muted text-xs">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
