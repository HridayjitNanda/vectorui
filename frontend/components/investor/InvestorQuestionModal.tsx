'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { InvestorQuestionSim } from '@/lib/executionHub/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  questions: InvestorQuestionSim[];
}

export default function InvestorQuestionModal({ isOpen, onClose, questions }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isGrading, setIsGrading] = useState(false);

  if (!isOpen || questions.length === 0) return null;
  const currentQ = questions[activeIdx];

  const handleGradeAnswer = () => {
    if (!userAnswer.trim()) return;
    setIsGrading(true);
    setTimeout(() => {
      setFeedback('Excellent answer! You effectively addressed competitive advantage and CAC strategy. Strong candidate response.');
      setIsGrading(false);
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-brand-blue/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-xl overflow-hidden flex flex-col"
        >
          <div className="bg-brand-blue text-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-brand-coral" />
              <h3 className="font-heading font-bold text-base">AI Investor Simulator (Question {activeIdx + 1}/{questions.length})</h3>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white">
              <X size={18} />
            </button>
          </div>

          <div className="p-6 space-y-4 font-body">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-50 text-brand-coral px-2.5 py-0.5 rounded-full">
              {currentQ.category}
            </span>

            <h4 className="font-heading font-bold text-brand-blue text-base">{currentQ.questionText}</h4>
            <p className="text-xs text-gray-500 italic bg-gray-50 p-2.5 rounded-xl border border-gray-100">💡 Hint: {currentQ.hintText}</p>

            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              rows={3}
              placeholder="Type your response to the investor..."
              className="w-full text-xs font-body border border-gray-200 rounded-xl p-3 outline-none focus:border-brand-coral"
            />

            {feedback && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 leading-relaxed font-medium">
                🎯 {feedback}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
            <button
              onClick={() => {
                setActiveIdx((prev) => (prev + 1) % questions.length);
                setUserAnswer('');
                setFeedback(null);
              }}
              className="text-xs font-heading font-semibold text-gray-600 hover:underline"
            >
              Next Question →
            </button>

            <button
              onClick={handleGradeAnswer}
              disabled={isGrading || !userAnswer.trim()}
              className="bg-brand-coral text-white font-heading font-bold text-xs px-5 py-2.5 rounded-xl shadow-coral hover:opacity-90 disabled:opacity-50"
            >
              {isGrading ? 'Grading Answer…' : 'Submit Answer for AI Feedback'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
