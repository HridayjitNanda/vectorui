'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const AGENTS = [
  { id: 'profile',    label: 'Building Business Profile',     icon: '🧩', delay: 0 },
  { id: 'market',     label: 'Analyzing Market Demand',        icon: '📊', delay: 0.4 },
  { id: 'location',   label: 'Mapping Location Intelligence',  icon: '📍', delay: 0.8 },
  { id: 'suppliers',  label: 'Sourcing Suppliers',             icon: '🏭', delay: 1.2 },
  { id: 'budget',     label: 'Allocating Budget',              icon: '💰', delay: 1.6 },
  { id: 'competition','label': 'Mapping Competitors',          icon: '🎯', delay: 2.0 },
  { id: 'risks',      label: 'Calculating Risk Factors',       icon: '⚠️', delay: 2.4 },
  { id: 'roadmap',    label: 'Building Launch Roadmap',        icon: '🚀', delay: 2.8 },
  { id: 'strategy',   label: 'Comparing Strategies',           icon: '⚖️', delay: 3.2 },
  { id: 'advisor',    label: 'Crafting AI Recommendations',    icon: '🧠', delay: 3.6 },
  { id: 'finalizing', label: 'Finalizing Your Workspace',      icon: '✨', delay: 4.0 },
];

export default function ResultsPage() {
  const router = useRouter();
  const [completedAgents, setCompletedAgents] = useState<Set<string>>(new Set());
  const [currentAgent, setCurrentAgent] = useState(0);
  const [businessName, setBusinessName] = useState('Your Business');
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function run() {
      try {
        const stored = localStorage.getItem('vector_interview_v1');
        let bType = 'Business';
        let answers: Record<string, string> = {};
        if (stored) {
          const parsed = JSON.parse(stored) as { businessType?: string; answers?: Record<string, string> };
          bType = parsed.businessType || bType;
          answers = parsed.answers || {};
          setBusinessName(bType);
        }

        // Animate agents stepping through
        AGENTS.forEach((agent, idx) => {
          setTimeout(() => {
            setCurrentAgent(idx);
            setCompletedAgents(prev => {
              const next = new Set(prev);
              if (idx > 0) next.add(AGENTS[idx - 1].id);
              return next;
            });
          }, agent.delay * 1000);
        });

        // Execute Vector Decision Engine (VDE) Pipeline
        const res = await fetch('/api/vde/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ businessType: bType, answers }),
        });
        const vdeData = await res.json();

        if (vdeData.success && vdeData.report) {
          const report = vdeData.report;
          // Transform VDE report to legacy shape for full backward workspace compatibility
          const workspaceReport = {
            ...report.summary.data,
            businessName: report.profile.businessName,
            businessType: report.profile.businessType,
            category: report.profile.industry,
            location: report.profile.city,
            budgetFormatted: report.profile.budgetFormatted,
            budgetValue: report.profile.budgetValue,
            readinessScore: report.healthScore.data.overallScore,
            isOnline: report.profile.isOnline,
            summary: { ...report.summary.data, reasoning: report.summary.reasoning },
            marketResearch: { ...report.marketIntel.data, reasoning: report.marketIntel.reasoning },
            locationIntel: { ...report.locationIntel.data, reasoning: report.locationIntel.reasoning },
            suppliers: report.supplierIntel.data,
            budgetItems: report.budgetOptimizer.data.items,
            budgetReasoning: report.budgetOptimizer.reasoning,
            competition: { ...report.competitionIntel.data, reasoning: report.competitionIntel.reasoning },
            risks: report.riskAnalyzer.data,
            roadmap: report.launchPlanner.data,
            growth: report.growthPlanner.data,
            recommendations: report.expertRecommendation.data.keyDirectives.map((d: string, i: number) => ({
              id: `rec-${i}`,
              title: d,
              description: report.expertRecommendation.data.advice,
              impact: 'Critical',
              priority: 'P1',
              reasoning: report.expertRecommendation.reasoning,
            })),
            ifIWereYou: report.expertRecommendation.data.advice,
            alternatives: report.alternativeStrategies.data.map((a: { name: string; pros: string[]; cons: string[]; tradeoffs: string; bestFor: string }) => ({
              name: a.name,
              pros: a.pros,
              cons: a.cons,
              budgetDiff: a.tradeoffs,
              riskDiff: a.bestFor,
              expectedOutcome: a.bestFor,
            })),
            vdeFullReport: report, // Attach full VDE object for deep inspection
          };

          localStorage.setItem('vector_workspace_report_v1', JSON.stringify(workspaceReport));
          localStorage.setItem('vector_workspace_profile_v1', JSON.stringify(report.profile));

          // Save workspace into persistent store
          const newWsItem = {
            id: `ws-${Date.now()}`,
            name: report.profile.businessName || bType,
            industry: report.profile.industry || bType,
            location: report.profile.city || 'India',
            budget: report.profile.budgetFormatted || '₹5,00,000',
            goals: report.summary.data?.goal || 'Launch startup',
            healthScore: report.healthScore?.data?.overallScore || 89,
            progress: 40,
            lastOpened: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            profile: report.profile,
            report: workspaceReport,
            decisions: [
              {
                id: `dec-${Date.now()}`,
                timestamp: new Date().toISOString(),
                title: `Startup Generated: ${report.profile.businessName || bType}`,
                description: `Created initial AI strategy report for ${report.profile.industry} in ${report.profile.city}.`,
                type: 'created' as const,
              },
            ],
          };

          const { saveWorkspace, setActiveWorkspaceId } = await import('@/lib/workspace/store');
          saveWorkspace(newWsItem);
          setActiveWorkspaceId(newWsItem.id);
        }

        // Mark all agents done, show success, then redirect
        setTimeout(() => {
          setCompletedAgents(new Set(AGENTS.map(a => a.id)));
          setDone(true);
          setTimeout(() => router.push('/workspace'), 1800);
        }, Math.max(4200, 800)); // wait for agents OR report, whichever is longer
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Something went wrong';
        setError(msg);
      }
    }
    void run();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-brand-blue flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #FF6B35 0%, transparent 70%)' }}
      />

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg z-10">
            {/* Logo + header */}
            <div className="text-center mb-10">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-coral flex items-center justify-center shadow-coral"
              >
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                  <path d="M3 4L10 16L17 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10" cy="10" r="2.5" fill="white" />
                </svg>
              </motion.div>
              <h1 className="text-white font-heading font-bold text-2xl mb-1">Analyzing {businessName}</h1>
              <p className="text-white/50 font-body text-sm">Our AI consultants are reviewing your business</p>
            </div>

            {/* Agent list */}
            <div className="space-y-2">
              {AGENTS.map((agent, idx) => {
                const isDone = completedAgents.has(agent.id);
                const isActive = idx === currentAgent && !isDone;
                return (
                  <motion.div key={agent.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: idx <= currentAgent || isDone ? 1 : 0.25, x: 0 }}
                    transition={{ delay: agent.delay * 0.15, duration: 0.4 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive ? 'bg-white/10 border border-white/20' :
                      isDone ? 'bg-white/5' : ''
                    }`}
                  >
                    <span className="text-base w-6 text-center">{agent.icon}</span>
                    <span className={`font-body text-sm flex-1 ${isActive ? 'text-white' : isDone ? 'text-white/60' : 'text-white/30'}`}>
                      {agent.label}
                    </span>
                    {isDone && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.div>
                    )}
                    {isActive && (
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-brand-coral" />
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-8 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-coral rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${((completedAgents.size) / AGENTS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-white/30 text-xs font-body text-center mt-3">
              {completedAgents.size}/{AGENTS.length} agents completed
            </p>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="text-center z-10">
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-brand-mint flex items-center justify-center shadow-[0_0_60px_rgba(52,211,153,0.4)]"
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M8 18L15 25L28 11" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
            <h2 className="text-white font-heading font-bold text-2xl mb-2">Workspace Ready</h2>
            <p className="text-white/50 font-body text-sm">Opening your business command center…</p>
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }}
              className="flex items-center justify-center gap-1 mt-4">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-2 h-2 rounded-full bg-brand-coral"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-xl text-sm font-body z-50">
          {error} — <button onClick={() => window.location.reload()} className="underline">Retry</button>
        </div>
      )}
    </div>
  );
}
