'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ArrowRight, ArrowLeft, Rocket, Building2, MapPin, DollarSign, Target, CheckCircle2, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useWorkspace } from '@/contexts/WorkspaceContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewStartupModal({ isOpen, onClose }: Props) {
  const { createStartup, switchWorkspace } = useWorkspace();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    industry: 'Food & Beverage',
    location: 'Pune, Maharashtra',
    idea: '',
    budget: '₹2,00,000',
    goals: 'Launch within 6 weeks and achieve breakeven',
  });

  const industries = [
    'Food & Beverage',
    'Apparel & D2C',
    'B2B Software / AI SaaS',
    'Health & Wellness',
    'Fintech & Payments',
    'Logistics & Mobility',
    'Education & EdTech',
    'Retail & E-commerce',
  ];

  const handleFinish = async () => {
    setIsGenerating(true);
    try {
      const newWs = await createStartup({
        name: formData.name || 'New Startup',
        industry: formData.industry,
        location: formData.location,
        idea: formData.idea || `Innovative ${formData.industry} venture in ${formData.location}`,
        budget: formData.budget,
        goals: formData.goals,
      });

      switchWorkspace(newWs.id);
      setIsGenerating(false);
      onClose();
      setStep(1);
      router.push('/workspace');
    } catch (err) {
      console.error(err);
      setIsGenerating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-[#1E1E2A]/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#FFF9EF] border-4 border-[#1E1E2A] rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0px_#1E1E2A] max-w-xl w-full relative space-y-6 overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-[#FF7B6B] text-white rounded-xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] hover:bg-[#FFD84D] hover:text-[#1E1E2A] transition-colors"
          >
            <X size={18} />
          </button>

          {/* Modal Header */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-[#FFD84D] text-[#1E1E2A] px-3 py-1 rounded-xl border-2 border-[#1E1E2A] font-heading font-extrabold text-[10px] uppercase shadow-[1.5px_1.5px_0px_#1E1E2A]">
              <Sparkles size={12} className="text-[#FF7B6B]" />
              <span>Step {step} of 6 · New Startup Wizard</span>
            </div>
            <h2 className="font-heading font-black text-2xl text-[#1E1E2A]">Create New Startup Workspace</h2>
          </div>

          {/* Step Indicators */}
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full border border-[#1E1E2A] transition-all ${
                  i <= step ? 'bg-[#FF7B6B]' : 'bg-[#FFF1D6]'
                }`}
              />
            ))}
          </div>

          {/* Form Step Bodies */}
          {isGenerating ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FF7B6B] border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] flex items-center justify-center text-white mx-auto animate-bounce">
                <Sparkles size={32} className="text-[#FFD84D]" />
              </div>
              <h3 className="font-heading font-black text-xl text-[#1E1E2A]">
                Vector AI is generating {formData.name || 'Startup'}...
              </h3>
              <p className="font-body text-xs text-[#1E1E2A]/75 max-w-sm mx-auto">
                Synthesizing market demand, financial budgets, supplier databases, and competitors for {formData.location}...
              </p>
            </div>
          ) : (
            <div className="min-h-[220px] flex flex-col justify-between space-y-4">
              {/* STEP 1: Business Name */}
              {step === 1 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <Building2 size={18} className="text-[#FF7B6B]" />
                    <span>What is your startup or business name?</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Artisan Brew Cafe, Pulse AI, EcoThread"
                    autoFocus
                    className="w-full bg-white text-[#1E1E2A] font-heading font-bold text-base px-4 py-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 2: Industry */}
              {step === 2 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <Rocket size={18} className="text-[#4FC3C8]" />
                    <span>Select your industry or category:</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {industries.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() => setFormData({ ...formData, industry: ind })}
                        className={`px-3 py-2.5 rounded-xl border-2 border-[#1E1E2A] font-heading font-bold text-xs text-left transition-all ${
                          formData.industry === ind
                            ? 'bg-[#FF7B6B] text-white shadow-[2.5px_2.5px_0px_#1E1E2A]'
                            : 'bg-white text-[#1E1E2A] hover:bg-[#FFD6B8]/40'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: City / Location */}
              {step === 3 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <MapPin size={18} className="text-[#FF6FAE]" />
                    <span>Where is your target city or location?</span>
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Pune, Mumbai, Bengaluru, Delhi NCR"
                    autoFocus
                    className="w-full bg-white text-[#1E1E2A] font-heading font-bold text-base px-4 py-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 4: Idea Description */}
              {step === 4 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <Sparkles size={18} className="text-[#FFD84D]" />
                    <span>Describe your business concept in plain English:</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.idea}
                    onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
                    placeholder="e.g. Drive-thru organic coffee roasters targeting young IT professionals with fast 2-minute order pickups..."
                    autoFocus
                    className="w-full bg-white text-[#1E1E2A] font-body text-xs sm:text-sm p-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 5: Budget */}
              {step === 5 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <DollarSign size={18} className="text-[#4FC3C8]" />
                    <span>What is your starting target budget?</span>
                  </label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g. ₹2,00,000 or ₹5 Lakhs"
                    autoFocus
                    className="w-full bg-white text-[#1E1E2A] font-heading font-extrabold text-lg px-4 py-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none"
                  />
                </div>
              )}

              {/* STEP 6: Goals */}
              {step === 6 && (
                <div className="space-y-3">
                  <label className="text-sm font-heading font-extrabold text-[#1E1E2A] flex items-center gap-2">
                    <Target size={18} className="text-[#FF7B6B]" />
                    <span>What are your key milestone goals?</span>
                  </label>
                  <input
                    type="text"
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    placeholder="e.g. Launch within 6 weeks, reach breakeven in Month 4"
                    autoFocus
                    className="w-full bg-white text-[#1E1E2A] font-heading font-bold text-sm px-4 py-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] focus:outline-none"
                  />
                </div>
              )}

              {/* Footer Controls */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-[#1E1E2A]">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="px-4 py-2 bg-white text-[#1E1E2A] font-heading font-bold text-xs rounded-xl border-2 border-[#1E1E2A] disabled:opacity-40"
                >
                  <ArrowLeft size={14} className="inline mr-1" /> Back
                </button>

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(6, s + 1))}
                    disabled={step === 1 && !formData.name.trim()}
                    className="px-5 py-2.5 bg-[#FF7B6B] text-white font-heading font-extrabold text-xs rounded-xl border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A] hover:bg-[#FFD84D] hover:text-[#1E1E2A] transition-all disabled:opacity-40"
                  >
                    Next Step <ArrowRight size={14} className="inline ml-1" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="px-6 py-3 bg-[#FF7B6B] text-white font-heading font-black text-xs uppercase tracking-wider rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] hover:bg-[#FFD84D] hover:text-[#1E1E2A] transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle2 size={16} />
                    <span>Build Startup Workspace ✨</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
