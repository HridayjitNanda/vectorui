'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, X, Sparkles } from 'lucide-react';

interface WhatIfSimulatorSectionProps {
  onRunSimulation?: (scenarioId: string, changedFields: string[], scenarioTitle: string) => Promise<void>;
}

const SIMULATOR_SCENARIOS = [
  {
    id: 'budget',
    title: 'Increase Budget by 2x',
    description: 'See how double funding accelerates inventory size, ad speed & team hiring.',
    icon: '💰',
    badge: 'Budget Scenario',
    changedFields: ['budget', 'budgetValue', 'budgetFormatted'],
  },
  {
    id: 'location',
    title: 'Change Target City / Location',
    description: 'Recalculate local footfall, rent overhead & demographic demand for a new city.',
    icon: '📍',
    badge: 'Geo Scenario',
    changedFields: ['location', 'city'],
  },
  {
    id: 'audience',
    title: 'Pivot Target Audience',
    description: 'Test pricing models, product positioning & channels for a different demographic.',
    icon: '👥',
    badge: 'Audience Scenario',
    changedFields: ['targetAudience', 'target_age'],
  },
  {
    id: 'channel',
    title: 'Switch Online vs Offline Model',
    description: 'Compare pure D2C vs physical retail lease overheads & ROI timelines.',
    icon: '⚡',
    badge: 'Model Scenario',
    changedFields: ['businessModel', 'isOnline'],
  },
  {
    id: 'timeline',
    title: 'Accelerate Launch Date',
    description: 'Compress 12-week execution into a 4-week fast-track launch sprint.',
    icon: '🚀',
    badge: 'Speed Scenario',
    changedFields: ['launchDate', 'timeline'],
  },
];

export default function WhatIfSimulatorSection({
  onRunSimulation,
}: WhatIfSimulatorSectionProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [simulating, setSimulating] = useState(false);

  const selectedScenario = SIMULATOR_SCENARIOS.find((s) => s.id === activeModal);

  const handleExecuteSimulation = async () => {
    if (!selectedScenario) return;
    setSimulating(true);

    try {
      if (onRunSimulation) {
        await onRunSimulation(
          selectedScenario.id,
          selectedScenario.changedFields,
          selectedScenario.title
        );
      }
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setSimulating(false);
      setActiveModal(null);
    }
  };

  return (
    <section id="simulator" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 font-heading font-bold text-xl flex items-center justify-center">
            12
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
                What-If Strategy Simulator
              </h2>
              <span className="bg-brand-coral text-white text-[10px] font-heading font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Flagship Feature
              </span>
            </div>
            <p className="text-xs font-body text-text-muted">
              Simulate strategic shifts and calculate instantaneous impact on risk, budget & timeline via AI Partial Dependency Engine
            </p>
          </div>
        </div>

        {/* Scenario Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SIMULATOR_SCENARIOS.map((sc) => (
            <motion.button
              key={sc.id}
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveModal(sc.id)}
              className="p-5 rounded-2xl bg-brand-offwhite/80 border border-gray-100 hover:border-brand-coral/40 text-left transition-all shadow-soft cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{sc.icon}</span>
                  <span className="text-[10px] font-heading font-bold text-brand-coral bg-brand-coral/10 px-2 py-0.5 rounded-full">
                    {sc.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-brand-blue group-hover:text-brand-coral transition-colors mb-1">
                  {sc.title}
                </h3>
                <p className="font-body text-xs text-text-muted leading-relaxed">
                  {sc.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-200/50 text-xs font-heading font-semibold text-brand-coral">
                <span>Run Simulation</span>
                <Sliders size={14} />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Interactive Modal */}
        <AnimatePresence>
          {activeModal && selectedScenario && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-card relative border border-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{selectedScenario.icon}</span>
                  <div>
                    <span className="text-xs font-heading font-bold text-brand-coral bg-brand-coral/10 px-2 py-0.5 rounded-full">
                      {selectedScenario.badge}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-brand-blue mt-1">
                      {selectedScenario.title}
                    </h3>
                  </div>
                </div>

                <p className="font-body text-sm text-text-secondary leading-relaxed mb-6">
                  {selectedScenario.description}
                </p>

                <div className="p-4 bg-brand-offwhite rounded-2xl border border-gray-100 space-y-3 mb-6">
                  <div className="flex items-center justify-between text-xs font-body">
                    <span className="text-text-muted">Target Recalculation Engine:</span>
                    <span className="font-semibold text-brand-coral">AI Partial Dependency Orchestrator</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-body">
                    <span className="text-text-muted">Affected AI Agents:</span>
                    <span className="font-semibold text-brand-blue truncate max-w-[200px]">
                      {selectedScenario.changedFields.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="flex-1 py-3 border border-gray-200 text-brand-blue font-heading font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleExecuteSimulation}
                    disabled={simulating}
                    className="flex-1 py-3 bg-gradient-coral text-white font-heading font-semibold text-sm rounded-xl shadow-coral hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {simulating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Recalculating...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        <span>Execute Scenario</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
