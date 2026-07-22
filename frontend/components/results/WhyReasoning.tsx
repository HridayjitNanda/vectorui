'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface WhyReasoningProps {
  title?: string;
  reasoning: string;
}

export default function WhyReasoning({
  title = 'Why this analysis?',
  reasoning,
}: WhyReasoningProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-6 border-t border-gray-100 pt-4">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-between w-full text-left py-2 px-3 rounded-xl hover:bg-brand-coral/5 transition-colors cursor-pointer group"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🧠</span>
          <span className="font-heading font-semibold text-sm text-brand-blue group-hover:text-brand-coral transition-colors">
            {title}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-text-muted group-hover:text-brand-coral"
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-4 bg-brand-coral/5 border-l-4 border-brand-coral rounded-r-2xl font-body text-sm text-text-secondary leading-relaxed">
              <p className="font-heading font-bold text-xs uppercase tracking-wider text-brand-coral mb-1">
                Claude AI Reasoning:
              </p>
              {reasoning}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
