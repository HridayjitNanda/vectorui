'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Bot, User, Zap } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const PROMPTS = [
  'How can I reduce startup risks for my budget?',
  'What are the best suppliers for my business type?',
  'How should I optimize my Week 1 launch roadmap?',
  'Analyze my competitor pricing strategy',
];

interface ChatMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  timestamp: string;
}

export default function AIAdvisorPage() {
  const { report, profile } = useWorkspace();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'advisor',
      text: report
        ? `Hello! I have analyzed your business profile for ${report.businessName}. Based on your ₹${report.budgetValue.toLocaleString('en-IN')} budget and ${report.location} market focus, I am ready to advise you on strategy, operations, supplier negotiation, or marketing. What would you like to explore?`
        : 'Welcome to your AI Advisor. How can I help you today?',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  if (!report) return null;

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsThinking(true);

    try {
      const res = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          profile,
          report,
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'advisor',
        text: data.reply || 'I analyzed your request against your business profile and recommend sticking closely to your planned budget allocation.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Advisor error:', err);
      const fallbackMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'advisor',
        text: `Based on your ${report.businessType} model, my top recommendation is to focus heavily on pre-launch marketing to build an early waitlist before capital expenditure on inventory.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto flex flex-col h-[calc(100vh-4rem)]">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-coral flex items-center justify-center shadow-coral">
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-brand-blue">AI Business Advisor</h2>
            <p className="text-xs text-gray-400 font-body">Tailored strategic advice for {report.businessName}</p>
          </div>
        </div>
      </motion.div>

      {/* Recommended Prompt Chips */}
      <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
        {PROMPTS.map((prompt, pIdx) => (
          <button
            key={pIdx}
            onClick={() => handleSend(prompt)}
            className="text-xs bg-ws-surface border border-gray-200 hover:border-brand-coral hover:text-brand-coral font-body text-gray-600 px-3 py-1.5 rounded-xl transition-all text-left flex items-center gap-1.5"
          >
            <Zap size={11} className="text-brand-coral flex-shrink-0" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
              msg.sender === 'user' ? 'bg-brand-blue text-white' : 'bg-gradient-coral text-white shadow-coral'
            }`}>
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            <div className={`max-w-xl rounded-2xl p-4 text-sm font-body leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-brand-blue text-white rounded-tr-none'
                : 'bg-ws-surface border border-gray-100 text-gray-700 rounded-tl-none shadow-sm'
            }`}>
              <p className="whitespace-pre-line">{msg.text}</p>
              <span className={`text-[10px] block mt-2 ${msg.sender === 'user' ? 'text-white/50 text-right' : 'text-gray-400'}`}>
                {msg.timestamp}
              </span>
            </div>
          </motion.div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-gray-400 font-body py-2">
            <div className="w-2 h-2 rounded-full bg-brand-coral animate-ping" />
            <span>Consulting AI business advisor models…</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="flex items-center gap-2 bg-ws-surface border border-gray-200 rounded-2xl p-2 flex-shrink-0 shadow-sm"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask anything about ${report.businessName}…`}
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
