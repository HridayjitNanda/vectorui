'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Send, Bot, User, ArrowRight, Check, X, Zap } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { CoFounderMessage, DecisionLogRecord } from '@/lib/cofounder/types';
import ProactiveInsightsBanner from './ProactiveInsightsBanner';
import { generateProactiveInsights } from '@/lib/cofounder/memoryManager';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';

const PROMPT_CATEGORIES = [
  { label: '🚀 Launch', prompt: 'Improve my launch strategy for Month 1' },
  { label: '💰 Budget', prompt: 'Optimize my capital allocation to reduce risk' },
  { label: '🎯 Competitors', prompt: 'How can I beat existing market competitors?' },
  { label: '📈 Growth', prompt: 'Create a post-launch growth and scaling plan' },
  { label: '⚠️ Risks', prompt: 'What operational risks am I missing?' },
  { label: '🏬 Location', prompt: 'Review my location and fulfillment hub strategy' },
];

interface Props {
  messages: CoFounderMessage[];
  onSendMessage: (query: string) => Promise<void>;
  onLogDecision: (record: DecisionLogRecord) => void;
  isThinking: boolean;
}

export default function CoFounderChat({ messages, onSendMessage, onLogDecision, isThinking }: Props) {
  const { profile: rawProfile, report } = useWorkspace();
  const [input, setInput] = useState('');

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const proactiveInsights = generateProactiveInsights(rawProfile, report);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    onSendMessage(input);
    setInput('');
  };

  const handleDecisionAction = (
    msgId: string,
    candidate: NonNullable<CoFounderMessage['decisionCandidate']>,
    status: 'accepted' | 'rejected'
  ) => {
    const record: DecisionLogRecord = {
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
      title: candidate.title,
      description: candidate.description,
      impact: candidate.impact,
      cost: candidate.cost,
      status,
    };
    onLogDecision(record);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-ws-bg overflow-hidden p-6">
      {/* Header */}
      <div className="mb-4 flex-shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-gradient-coral flex items-center justify-center shadow-coral">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-brand-blue flex items-center gap-2">
              AI Co-Founder <span className="text-xs bg-emerald-50 text-emerald-700 font-normal px-2.5 py-0.5 rounded-full">Online</span>
            </h2>
            <p className="text-xs text-gray-400 font-body">Co-Founder for {profile.businessName} · Informed by real workspace state</p>
          </div>
        </div>
      </div>

      {/* Proactive Alert Banner */}
      <ProactiveInsightsBanner insights={proactiveInsights} />

      {/* Prompt Suggestions */}
      <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
        {PROMPT_CATEGORIES.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => onSendMessage(cat.prompt)}
            disabled={isThinking}
            className="text-xs bg-ws-surface border border-gray-200 hover:border-brand-coral hover:text-brand-coral font-body text-gray-600 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            <Zap size={11} className="text-brand-coral flex-shrink-0" />
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'user' ? 'bg-brand-blue text-white' : 'bg-gradient-coral text-white shadow-coral'
              }`}
            >
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            <div
              className={`max-w-xl rounded-2xl p-4 text-sm font-body leading-relaxed space-y-3 ${
                msg.sender === 'user'
                  ? 'bg-brand-blue text-white rounded-tr-none'
                  : 'bg-ws-surface border border-gray-100 text-gray-700 rounded-tl-none shadow-sm'
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>

              {/* Action Deep-Links */}
              {msg.actions && msg.actions.length > 0 && (
                <div className="pt-2 border-t border-gray-100/60 flex flex-wrap gap-2">
                  {msg.actions.map((act, aIdx) => (
                    <Link
                      key={aIdx}
                      href={act.href}
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-brand-coral bg-brand-coral/10 hover:bg-brand-coral/20 px-3 py-1.5 rounded-xl transition-all"
                    >
                      {act.label} <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              )}

              {/* Interactive Follow-up Choices */}
              {msg.followUpOptions && msg.followUpOptions.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">Strategic Follow-Up Choices</p>
                  <div className="space-y-1">
                    {msg.followUpOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => onSendMessage(`I choose: ${opt.label}`)}
                        className="w-full text-left bg-ws-subtle hover:bg-orange-50 border border-gray-100 hover:border-brand-coral p-2.5 rounded-xl transition-all"
                      >
                        <p className="text-xs font-heading font-bold text-brand-blue">{opt.label}</p>
                        {opt.description && <p className="text-[10px] text-gray-400 font-body">{opt.description}</p>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Decision Log Candidate */}
              {msg.decisionCandidate && (
                <div className="bg-orange-50/80 border border-orange-100 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Proposed Strategic Decision</span>
                    <span className="text-[10px] text-gray-400">Impact: {msg.decisionCandidate.impact}</span>
                  </div>
                  <p className="text-xs font-heading font-bold text-brand-blue">{msg.decisionCandidate.title}</p>
                  <p className="text-xs text-gray-600 font-body">{msg.decisionCandidate.description}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleDecisionAction(msg.id, msg.decisionCandidate!, 'accepted')}
                      className="inline-flex items-center gap-1 text-xs font-heading font-bold bg-emerald-600 text-white px-3 py-1 rounded-lg hover:bg-emerald-700 transition-all"
                    >
                      <Check size={12} /> Accept Decision
                    </button>
                    <button
                      onClick={() => handleDecisionAction(msg.id, msg.decisionCandidate!, 'rejected')}
                      className="inline-flex items-center gap-1 text-xs font-heading font-bold bg-gray-200 text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-300 transition-all"
                    >
                      <X size={12} /> Dismiss
                    </button>
                  </div>
                </div>
              )}

              <span className={`text-[10px] block mt-1 ${msg.sender === 'user' ? 'text-white/50 text-right' : 'text-gray-400'}`}>
                {msg.timestamp}
              </span>
            </div>
          </motion.div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-gray-400 font-body py-2">
            <div className="w-2 h-2 rounded-full bg-brand-coral animate-ping" />
            <span>AI Co-Founder is analyzing business context…</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 bg-ws-surface border border-gray-200 rounded-2xl p-2 flex-shrink-0 shadow-sm">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Discuss strategy, budget, or launch for ${profile.businessName}…`}
          className="flex-1 text-sm font-body outline-none px-3 text-brand-blue placeholder-gray-400 bg-transparent"
        />
        <button
          type="submit"
          disabled={!input.trim() || isThinking}
          className="w-9 h-9 rounded-xl bg-gradient-coral flex items-center justify-center text-white shadow-coral disabled:opacity-50 hover:opacity-90 transition-all"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
