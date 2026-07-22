'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_MESSAGES = [
  'Analyzing market demand...',
  'Finding relevant suppliers...',
  'Researching competitors...',
  'Calculating budget allocation...',
  'Building your launch roadmap...',
  'Understanding your customer profile...',
  'Estimating business risks...',
  'Preparing your personalized report...',
];

export default function AnalyzingScreen() {
  const router = useRouter();
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress increment timer (~6 seconds total)
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 120);

    // Message rotation timer (every 1.5s)
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);

    // Navigate to results page after ~6.5 seconds
    const navigateTimeout = setTimeout(() => {
      router.push('/results');
    }, 6500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearTimeout(navigateTimeout);
    };
  }, [router]);

  return (
    <div className="fixed inset-0 z-50 bg-brand-offwhite flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 shadow-card border border-white/80 flex flex-col items-center"
      >
        {/* Animated Pulsing Brain / AI Icon */}
        <div className="relative mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-coral flex items-center justify-center text-4xl shadow-coral animate-pulse-soft">
            🧠
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-3 border-2 border-dashed border-brand-coral/40 rounded-full"
          />
        </div>

        <h2 className="font-heading font-extrabold text-2xl text-brand-blue mb-2">
          Analyzing your business...
        </h2>

        {/* Rotating Message */}
        <div className="h-10 flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="font-body text-sm text-brand-coral font-medium"
            >
              {LOADING_MESSAGES[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full bg-gradient-coral rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs font-body text-text-muted">
          {progress}% Complete
        </div>
      </motion.div>
    </div>
  );
}
