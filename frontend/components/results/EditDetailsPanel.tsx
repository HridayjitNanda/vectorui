'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, RefreshCw, Edit } from 'lucide-react';
import type { BusinessReportData } from '@/lib/results/reportGenerator';

interface EditDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: BusinessReportData;
  onSave: (updated: Partial<BusinessReportData>, changedFields: string[]) => Promise<void>;
}

export default function EditDetailsPanel({
  isOpen,
  onClose,
  data,
  onSave,
}: EditDetailsPanelProps) {
  const [location, setLocation] = useState(data.location);
  const [budget, setBudget] = useState(data.budgetFormatted);
  const [audience, setAudience] = useState(data.summary.targetAudience);
  const [timeline, setTimeline] = useState(data.summary.launchTimeline);
  const [model, setModel] = useState(data.summary.businessModel);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);

    const changedFields: string[] = [];
    if (location !== data.location) changedFields.push('location', 'city');
    if (budget !== data.budgetFormatted) changedFields.push('budget', 'budgetValue', 'budgetFormatted');
    if (audience !== data.summary.targetAudience) changedFields.push('targetAudience', 'target_age');
    if (timeline !== data.summary.launchTimeline) changedFields.push('launchDate', 'timeline');
    if (model !== data.summary.businessModel) changedFields.push('businessModel', 'isOnline');

    if (changedFields.length === 0) changedFields.push('budget'); // fallback if unchanged

    try {
      await onSave(
        {
          location,
          budgetFormatted: budget,
          summary: {
            ...data.summary,
            targetAudience: audience,
            launchTimeline: timeline,
            businessModel: model,
          },
        },
        changedFields
      );
    } catch (err) {
      console.error('Error saving edits:', err);
    } finally {
      setSaving(false);
      onClose();
    }
  };

  return (
    <>
      {/* Floating Edit Quick Trigger Button */}
      <button
        type="button"
        onClick={onClose}
        className="fixed bottom-6 right-6 z-40 bg-gradient-coral text-white p-4 rounded-full shadow-coral hover:scale-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer font-heading font-bold text-sm"
      >
        <Edit size={18} />
        <span className="hidden sm:inline">Edit Parameters</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-brand-blue/50 backdrop-blur-xs"
            />

            {/* Slide-Over Drawer */}
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-screen max-w-md bg-white shadow-card p-6 sm:p-8 flex flex-col justify-between overflow-y-auto relative"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
                    <div>
                      <h2 className="font-heading font-extrabold text-xl text-brand-blue">
                        Edit Business Parameters
                      </h2>
                      <p className="text-xs font-body text-text-muted">
                        AI Partial Dependency Engine will recalculate affected agents only
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {saving ? (
                    <div className="py-20 text-center flex flex-col items-center justify-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-coral flex items-center justify-center text-white text-2xl shadow-coral animate-spin">
                        <RefreshCw size={24} />
                      </div>
                      <h3 className="font-heading font-extrabold text-lg text-brand-blue">
                        Recalculating affected AI agents...
                      </h3>
                      <p className="font-body text-xs text-text-muted max-w-xs">
                        Executing specialized agent modules for changed parameters. Untouched strategy sections remain preserved.
                      </p>
                    </div>
                  ) : (
                    <form className="space-y-5">
                      <div>
                        <label className="block text-xs font-heading font-semibold text-brand-blue mb-1.5">
                          Location / City
                        </label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-xl font-body text-sm text-brand-blue focus:outline-none focus:border-brand-coral"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-semibold text-brand-blue mb-1.5">
                          Estimated Budget
                        </label>
                        <input
                          type="text"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-xl font-body text-sm text-brand-blue focus:outline-none focus:border-brand-coral"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-semibold text-brand-blue mb-1.5">
                          Target Audience
                        </label>
                        <input
                          type="text"
                          value={audience}
                          onChange={(e) => setAudience(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-xl font-body text-sm text-brand-blue focus:outline-none focus:border-brand-coral"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-semibold text-brand-blue mb-1.5">
                          Business Model
                        </label>
                        <input
                          type="text"
                          value={model}
                          onChange={(e) => setModel(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-xl font-body text-sm text-brand-blue focus:outline-none focus:border-brand-coral"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-semibold text-brand-blue mb-1.5">
                          Launch Timeline
                        </label>
                        <input
                          type="text"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-xl font-body text-sm text-brand-blue focus:outline-none focus:border-brand-coral"
                        />
                      </div>
                    </form>
                  )}
                </div>

                {!saving && (
                  <div className="pt-6 border-t border-gray-100 flex gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3 border border-gray-200 text-brand-blue font-heading font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSave}
                      className="flex-1 py-3 bg-gradient-coral text-white font-heading font-semibold text-sm rounded-xl shadow-coral hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Save size={16} />
                      <span>Save & Recalculate</span>
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
