"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import FloatingShapes from "@/components/landing/FloatingShapes";

/* ── Animated hero flow diagram ────────────────────────────────── */
const flowNodes = [
  { id: "idea", label: "Your Idea", emoji: "💡", color: "#FFD166", x: 50, y: 20 },
  { id: "ai", label: "AI Reasoning", emoji: "🧠", color: "#FF6B35", x: 50, y: 110 },
  { id: "market", label: "Market Research", emoji: "📊", color: "#60A5FA", x: 10, y: 210 },
  { id: "budget", label: "Budget Plan", emoji: "💰", color: "#34D399", x: 90, y: 210 },
  { id: "compete", label: "Competitors", emoji: "🏆", color: "#F472B6", x: 10, y: 310 },
  { id: "supplier", label: "Suppliers", emoji: "🤝", color: "#818CF8", x: 90, y: 310 },
  { id: "launch", label: "Launch Plan", emoji: "🚀", color: "#FF6B35", x: 50, y: 400 },
  { id: "report", label: "Business Report", emoji: "📋", color: "#1B2A4A", x: 50, y: 490 },
];

/* SVG connection paths */
const paths = [
  "M 130 55 L 130 120",               // idea → ai
  "M 105 160 L 60 220",              // ai → market (left)
  "M 155 160 L 195 220",             // ai → budget (right)
  "M 55 255 L 55 320",               // market → compete
  "M 195 255 L 195 320",             // budget → supplier
  "M 80 355 L 120 415",             // compete → launch
  "M 195 355 L 160 415",            // supplier → launch
  "M 130 440 L 130 505",            // launch → report
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 280, damping: 22 } },
};

const pathVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 0.6, ease: 'easeInOut' as const } },
};

function HeroIllustration() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative w-full max-w-sm mx-auto"
    >
      <svg
        viewBox="0 0 250 560"
        className="w-full h-auto"
        fill="none"
        aria-label="AI business planning flow diagram"
      >
        {/* Connection paths */}
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#D1C8BE"
            strokeWidth="2"
            strokeDasharray="6 5"
            variants={pathVariants}
            style={{ originX: "0%", originY: "0%" }}
          />
        ))}

        {/* Animated flow dots on paths */}
        {paths.map((_, i) => (
          <motion.circle
            key={`dot-${i}`}
            r="4"
            fill="#FF6B35"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: i * 0.35 + 1,
              ease: "easeInOut",
            }}
            style={{ offsetPath: `path("${paths[i]}")` }}
          />
        ))}

        {/* Flow nodes */}
        {flowNodes.map((node) => {
          const cx = (node.x / 100) * 250;
          const cy = node.y;
          return (
            <motion.g key={node.id} variants={nodeVariants}>
              {/* Node circle */}
              <circle cx={cx} cy={cy + 20} r={28} fill={node.color} opacity={0.15} />
              <circle cx={cx} cy={cy + 20} r={22} fill="white" stroke={node.color} strokeWidth="2.5" />
              {/* Emoji */}
              <text
                x={cx}
                y={cy + 26}
                textAnchor="middle"
                fontSize="16"
                fontFamily="system-ui"
              >
                {node.emoji}
              </text>
              {/* Label */}
              <text
                x={cx}
                y={cy + 60}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Outfit, sans-serif"
                fontWeight="600"
                fill="#1B2A4A"
              >
                {node.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* Floating badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-1/3 bg-white rounded-2xl shadow-card px-4 py-3 border border-white/80"
      >
        <div className="text-xs text-text-muted font-body">Generated in</div>
        <div className="text-lg font-heading font-bold text-brand-coral">3 mins</div>
      </motion.div>

      {/* Another floating badge */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.5 }}
        className="absolute -left-6 top-1/2 bg-white rounded-2xl shadow-card px-4 py-3 border border-white/80"
      >
        <div className="text-xs text-text-muted font-body">Accuracy</div>
        <div className="text-lg font-heading font-bold text-brand-blue">98.2%</div>
      </motion.div>
    </motion.div>
  );
}

/* ── Hero text variants ─────────────────────────────────────────── */
const textContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const textItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-brand-offwhite overflow-hidden pt-20"
    >
      <FloatingShapes />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left: Text ── */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textContainer}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={textItem} className="inline-flex items-center gap-2 mb-6">
              <span className="px-4 py-1.5 bg-brand-yellow/30 text-brand-blue rounded-full text-sm font-heading font-semibold border border-brand-yellow/50">
                ✨ AI Business Co-Founder
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={textItem}
              className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-brand-blue leading-[1.08] tracking-tight mb-6"
            >
              Every Great Business{" "}
              <span className="text-gradient-coral">Starts With</span>{" "}
              One Idea.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={textItem}
              className="font-body text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Turn any business idea into a complete execution strategy —
              market research, budgets, competitors, suppliers, and your
              launch roadmap — powered by AI reasoning, not templates.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={textItem}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="/onboarding">
                <Button variant="primary" size="lg">
                  Start Building →
                </Button>
              </a>
              <Button variant="secondary" size="lg">
                See Example Report
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={textItem}
              className="mt-10 flex items-center gap-6 justify-center lg:justify-start"
            >
              {/* Avatars */}
              <div className="flex -space-x-3">
                {["#FF6B35", "#FFD166", "#34D399", "#60A5FA"].map((color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-brand-offwhite flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {["S", "A", "M", "K"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-brand-blue font-heading font-bold text-sm">2,400+ founders</div>
                <div className="text-text-muted text-xs font-body">built their plan with Vector</div>
              </div>
              <div className="text-brand-yellow text-sm">★★★★★</div>
            </motion.div>
          </motion.div>

          {/* ── Right: Illustration ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-offwhite to-transparent pointer-events-none" />
    </section>
  );
}
