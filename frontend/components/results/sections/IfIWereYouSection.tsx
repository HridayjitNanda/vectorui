'use client';

import { motion } from 'framer-motion';
import { Sparkles, MessageSquareQuote } from 'lucide-react';

interface Props {
  text: string;
  businessName: string;
}

export default function IfIWereYouSection({ text, businessName }: Props) {
  return (
    <section id="if-i-were-you" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-blue text-white rounded-3xl p-8 sm:p-10 shadow-card relative overflow-hidden"
      >
        {/* Decorative background morphing blobs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-brand-coral/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-brand-yellow/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 text-brand-yellow flex items-center justify-center font-heading font-bold text-2xl">
              🤝
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-yellow">
                  Section 10 · Co-Founder Note
                </span>
                <span className="px-2 py-0.5 rounded-full bg-brand-coral/30 text-brand-coral text-[10px] font-heading font-semibold border border-brand-coral/40">
                  <Sparkles size={10} className="inline mr-1" /> Unfiltered Advice
                </span>
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                If I Were You...
              </h2>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20 relative">
            <MessageSquareQuote
              size={40}
              className="text-white/20 absolute right-6 top-6 pointer-events-none"
            />
            <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed italic relative z-10">
              &ldquo;{text}&rdquo;
            </p>

            <div className="mt-6 pt-4 border-t border-white/15 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-coral flex items-center justify-center font-heading font-bold text-white text-sm shadow-coral">
                V
              </div>
              <div>
                <span className="font-heading font-bold text-sm text-white block">
                  Vector AI Co-Founder Strategist
                </span>
                <span className="text-xs font-body text-white/60">
                  Direct advice tailored for {businessName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
