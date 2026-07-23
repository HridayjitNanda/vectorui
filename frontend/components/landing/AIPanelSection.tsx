"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Bot, User, ArrowRight, CornerDownLeft, RefreshCw, CheckCircle2 } from "lucide-react";

const SUGGESTIONS = [
  "💡 Validate my startup idea",
  "📊 Generate a business model",
  "🎯 Find competitors & market gaps",
  "📈 Analyze regional market demand",
  "💰 Estimate startup costs & budget",
  "🚀 Create a 6-week launch roadmap",
  "🏷️ Improve my pricing strategy",
  "👥 Identify ideal target audience",
];

const PRESET_RESPONSES: Record<string, { text: string; reasoning: string[]; score?: string }> = {
  "💡 Validate my startup idea": {
    text: "I analyzed your business idea against live regional market data. Based on your target city and category, I found high demand (+14.8% YoY growth) with medium competitor density. Unit economics indicate a healthy 42% gross margin.",
    reasoning: [
      "Gathering regional market search volume...",
      "Cross-referencing 3 local incumbents...",
      "Calculating projected Customer Acquisition Cost (CAC)...",
    ],
    score: "88/100 Viability",
  },
  "📊 Generate a business model": {
    text: "Here is your optimized business model: Direct-to-Consumer (D2C) with a hybrid subscription tier. Target AOV is ₹1,450 with a projected LTV:CAC ratio of 3.4x within 6 months.",
    reasoning: [
      "Evaluating pricing strategy against purchasing power...",
      "Structuring inventory turnover cadence...",
      "Projecting Month 1 to Month 12 payback period...",
    ],
  },
  "🎯 Find competitors & market gaps": {
    text: "I scanned Google reviews and feedback for top regional competitors. 42% of negative reviews cite slow customer support and rigid return policies. Offering 24-hr local delivery and hassle-free returns creates an immediate moat.",
    reasoning: [
      "Scraping review sentiment across 4 competitors...",
      "Clustering customer dissatisfaction themes...",
      "Identifying unfulfilled product features...",
    ],
  },
  "📈 Analyze regional market demand": {
    text: "Regional market demand is surging. Search intent for eco-friendly apparel in Tier-1 & Tier-2 cities has grown 28% over the past 12 months, with peak conversion happening between Thursday and Sunday.",
    reasoning: [
      "Analyzing Google Search trends & social mentions...",
      "Mapping foot traffic vs online intent...",
    ],
  },
  "💰 Estimate startup costs & budget": {
    text: "For a ₹2,00,000 starting budget, here is the optimal allocation: ₹80,000 (40%) for initial inventory, ₹50,000 (25%) for digital ads & influencer seeding, ₹30,000 (15%) for branding & packaging, and ₹40,000 (20%) as cash buffer.",
    reasoning: [
      "Calculating min MOQ with regional suppliers...",
      "Estimating Meta CPMs for target demographic...",
    ],
  },
  "🚀 Create a 6-week launch roadmap": {
    text: "Your 6-Week Execution Plan: Week 1: Supplier Sourcing & Samples ➔ Week 2: Brand Kit & Landing Page ➔ Week 3: Pre-orders & Teaser Campaign ➔ Week 4: Official Launch & Ad Seeding ➔ Weeks 5-6: Customer Feedback & Retention Loop.",
    reasoning: [
      "Sequencing critical path dependencies...",
      "Setting milestone check-ins...",
    ],
  },
  "🏷️ Improve my pricing strategy": {
    text: "Your current target price point of ₹999 is positioned in the competitive middle ground. I recommend introducing a Premium Bundle at ₹1,799 (58% margin) and a Starter Pack at ₹699 to maximize top-of-funnel trial.",
    reasoning: [
      "Simulating price elasticity curve...",
      "Benchmarking perceived value against incumbents...",
    ],
  },
  "👥 Identify ideal target audience": {
    text: "Primary Demographic: Urban professionals aged 22–34 with high disposable income who value sustainability and speed. Secondary: College students seeking aesthetic lifestyle products.",
    reasoning: [
      "Segmenting purchasing behavior by age bracket...",
      "Mapping channel affinity (Instagram 68%, WhatsApp 22%)...",
    ],
  },
};

export default function AIPanelSection() {
  const [messages, setMessages] = useState<
    Array<{ sender: "ai" | "user"; text: string; reasoning?: string[]; score?: string }>
  >([
    {
      sender: "ai",
      text: "Hello! I'm Vector, your AI Co-Founder. Ask me anything about your startup idea, market demand, budget allocations, or competitor gaps.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingStep, setThinkingStep] = useState("");

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    // Add User Message
    const newMsgs = [...messages, { sender: "user" as const, text: userText }];
    setMessages(newMsgs);
    setInput("");
    setIsThinking(true);
    setThinkingStep("Vector is reasoning across finance, operations & market data...");

    // Match preset or fallback
    const matched = PRESET_RESPONSES[userText] || {
      text: `Based on my multi-agent analysis for "${userText}", I recommend validating customer demand via a targeted MVP campaign. I found high engagement potential and manageable setup costs.`,
      reasoning: [
        "Synthesizing financial, marketing, and operations advisor inputs...",
        "Evaluating risk metrics and execution timeline...",
      ],
      score: "85/100 Score",
    };

    setTimeout(() => {
      setThinkingStep("Fusing consensus from 7 AI Domain Advisors...");
    }, 900);

    setTimeout(() => {
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: matched.text,
          reasoning: matched.reasoning,
          score: matched.score,
        },
      ]);
    }, 1800);
  };

  return (
    <section id="ai-panel" className="py-24 bg-[#FFF1D6] relative overflow-hidden border-b-2 border-[#1E1E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-[#FFD84D] text-[#1E1E2A] px-4 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider -rotate-1">
            <Sparkles size={14} className="text-[#FF7B6B]" />
            AI Co-Founder Panel 🎓
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#1E1E2A]">
            Vector AI Co-Founder
          </h2>

          <p className="font-body text-base sm:text-lg text-[#1E1E2A]/85 max-w-xl mx-auto">
            &ldquo;Ask anything about your startup.&rdquo; Talk directly to your 24/7 strategic advisor.
          </p>
        </div>

        {/* Main Conversational Poster Canvas */}
        <div className="max-w-4xl mx-auto bg-white border-3 border-[#1E1E2A] rounded-3xl p-4 sm:p-8 shadow-[8px_8px_0px_#1E1E2A] space-y-6 relative">
          
          {/* Canvas Window Header */}
          <div className="flex items-center justify-between border-b-2 border-[#1E1E2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FF7B6B] border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-white -rotate-2">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base text-[#1E1E2A]">Vector AI Co-Founder</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[#1E1E2A]/70 font-body">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Active · Multi-Agent Reasoning Engine</span>
                </div>
              </div>
            </div>

            <span className="hidden sm:inline-block text-xs font-heading font-extrabold bg-[#4FC3C8] text-[#1E1E2A] px-3 py-1 rounded-xl border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]">
              7 Advisors Live 🧠
            </span>
          </div>

          {/* Clickable Suggestion Chips Grid */}
          <div className="space-y-2">
            <p className="text-xs font-heading font-extrabold text-[#1E1E2A]/70 uppercase tracking-wider">
              Suggested Strategy Prompts:
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((sug) => (
                <button
                  key={sug}
                  onClick={() => handleSend(sug)}
                  disabled={isThinking}
                  className="bg-[#FFF1D6] hover:bg-[#FF7B6B] hover:text-white text-[#1E1E2A] text-xs font-heading font-extrabold px-3 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#1E1E2A]"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Messages Feed */}
          <div className="min-h-[280px] max-h-[420px] overflow-y-auto space-y-4 pr-2 font-body">
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "ai" && (
                  <div className="w-8 h-8 rounded-xl bg-[#FF7B6B] text-white border-2 border-[#1E1E2A] flex items-center justify-center flex-shrink-0 shadow-[1.5px_1.5px_0px_#1E1E2A]">
                    <Bot size={16} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] space-y-2 ${
                    m.sender === "user"
                      ? "bg-[#FFD84D] text-[#1E1E2A]"
                      : "bg-[#FFF9EF] text-[#1E1E2A]"
                  }`}
                >
                  {/* Reasoning thoughts badge if AI */}
                  {m.reasoning && (
                    <div className="bg-[#4FC3C8]/30 border border-[#1E1E2A] rounded-xl p-2 space-y-1">
                      <div className="flex items-center gap-1 text-[10px] font-heading font-extrabold text-[#1E1E2A]">
                        <Sparkles size={12} className="text-[#FF7B6B]" />
                        <span>AI Reasoning Chain:</span>
                      </div>
                      {m.reasoning.map((r, rIdx) => (
                        <p key={rIdx} className="text-[10px] font-mono text-[#1E1E2A]/80 flex items-center gap-1">
                          <span>✓</span> {r}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Main text message */}
                  <p className="text-xs sm:text-sm font-body font-medium leading-relaxed">{m.text}</p>

                  {/* Optional Viability Score Badge */}
                  {m.score && (
                    <div className="pt-1">
                      <span className="inline-block bg-[#FF7B6B] text-white text-[10px] font-heading font-extrabold px-2.5 py-0.5 rounded-lg border border-[#1E1E2A] shadow-[1px_1px_0px_#1E1E2A]">
                        {m.score} ✦
                      </span>
                    </div>
                  )}
                </div>

                {m.sender === "user" && (
                  <div className="w-8 h-8 rounded-xl bg-[#1E1E2A] text-white border-2 border-[#1E1E2A] flex items-center justify-center flex-shrink-0 shadow-[1.5px_1.5px_0px_#1E1E2A]">
                    <User size={16} />
                  </div>
                )}
              </motion.div>
            ))}

            {/* AI Thinking Animation */}
            {isThinking && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-[#FF7B6B] text-white border-2 border-[#1E1E2A] flex items-center justify-center flex-shrink-0 animate-spin-slow">
                  <RefreshCw size={16} />
                </div>
                <div className="bg-[#FFD6B8] border-2 border-[#1E1E2A] rounded-2xl px-4 py-2.5 shadow-[2px_2px_0px_#1E1E2A] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF7B6B] animate-ping" />
                  <span className="text-xs font-heading font-extrabold text-[#1E1E2A]">{thinkingStep}</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Interactive Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="pt-2"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Vector about market size, pricing, suppliers, or competitors..."
                className="w-full bg-[#FFF1D6] text-[#1E1E2A] placeholder:text-[#1E1E2A]/50 font-body text-xs sm:text-sm px-4 py-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none focus:bg-white"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="absolute right-2 bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] p-2 rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] transition-all disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </form>

          {/* Workspace Footer Action */}
          <div className="pt-2 flex items-center justify-between border-t-2 border-[#1E1E2A] text-xs">
            <span className="font-body text-[#1E1E2A]/70">Powered by Vector 7-Advisor Debate Engine</span>
            <a
              href="/workspace/reasoning"
              className="font-heading font-extrabold text-[#FF7B6B] hover:underline flex items-center gap-1"
            >
              <span>Explore Full AI Strategy Studio</span>
              <ArrowRight size={14} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
