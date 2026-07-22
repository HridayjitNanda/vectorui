'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, DollarSign, Zap, Package, Globe } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

function AreaCard({ area, active, onClick }: {
  area: { name: string; avgRent: string; footfall: string; nearbyCustomers: string; competition: string; accessibility: string; reason: string };
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className={`w-full text-left rounded-2xl border p-4 transition-all duration-200 ${
      active ? 'border-brand-coral bg-ws-active' : 'border-gray-100 bg-ws-surface hover:border-gray-200'
    }`}>
      <div className="flex items-center gap-2 mb-1">
        <MapPin size={13} className={active ? 'text-brand-coral' : 'text-gray-400'} />
        <p className={`font-heading font-bold text-sm ${active ? 'text-brand-coral' : 'text-brand-blue'}`}>{area.name}</p>
      </div>
      <p className="text-xs text-gray-500 font-body">{area.avgRent} / month</p>
    </button>
  );
}

function Pill({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ElementType; color: string }) {
  return (
    <div className={`flex items-center gap-3 p-3.5 rounded-xl ${color}`}>
      <Icon size={14} className="flex-shrink-0" />
      <div>
        <p className="text-[10px] font-heading font-bold uppercase tracking-wider opacity-70">{label}</p>
        <p className="text-sm font-body font-semibold">{value}</p>
      </div>
    </div>
  );
}

export default function LocationAnalysisPage() {
  const { report } = useWorkspace();
  const [activeIdx, setActiveIdx] = useState(0);
  if (!report) return null;

  const li = report.locationIntel;
  const isOffline = li.isOffline;
  const areas = li.offlineAreas || [];
  const online = li.onlineZones;
  const activeArea = areas[activeIdx];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Location Analysis</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">
          {isOffline ? 'Top Commercial Areas' : 'E-Commerce Intelligence'}
        </h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">
          {isOffline ? `Recommended locations in ${report.location}` : 'Fulfillment & distribution strategy'}
        </p>
      </motion.div>

      {isOffline && areas.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Area selector */}
          <div className="space-y-2">
            {areas.map((area, i) => (
              <motion.div key={area.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}>
                <AreaCard area={area} active={activeIdx === i} onClick={() => setActiveIdx(i)} />
              </motion.div>
            ))}
          </div>

          {/* Area detail */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {activeArea && (
                <motion.div key={activeArea.name} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.25 }}
                  className="bg-ws-surface rounded-2xl border border-gray-100 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-8 h-8 rounded-xl bg-brand-coral flex items-center justify-center">
                      <MapPin size={15} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-brand-blue">{activeArea.name}</h3>
                      <p className="text-xs text-gray-400">{report.location}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <Pill label="Avg Rent" value={activeArea.avgRent} icon={DollarSign} color="bg-orange-50 text-orange-700" />
                    <Pill label="Foot Traffic" value={activeArea.footfall} icon={Users} color="bg-blue-50 text-blue-700" />
                    <Pill label="Competition" value={activeArea.competition} icon={Zap} color="bg-purple-50 text-purple-700" />
                    <Pill label="Accessibility" value={activeArea.accessibility} icon={MapPin} color="bg-emerald-50 text-emerald-700" />
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1">Why this area?</p>
                    <p className="text-sm font-body text-gray-600 leading-relaxed">{activeArea.reason}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* Online mode */
        <motion.div variants={fade} initial="hidden" animate="visible" className="space-y-4">
          {online && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Package size={14} className="text-purple-500" />
                    <h3 className="font-heading font-bold text-brand-blue text-sm">Recommended Warehouse</h3>
                  </div>
                  <p className="text-lg font-heading font-bold text-brand-blue">{online.recommendedWarehouse}</p>
                </div>
                <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe size={14} className="text-blue-500" />
                    <h3 className="font-heading font-bold text-brand-blue text-sm">Target Cities</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {online.targetCities.map(c => (
                      <span key={c} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-body">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
                  <h3 className="font-heading font-bold text-brand-blue text-sm mb-3">Fulfillment Centers</h3>
                  <ul className="space-y-1">
                    {online.fulfillmentCenters.map(c => (
                      <li key={c} className="text-sm font-body text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-coral flex-shrink-0" />{c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5">
                  <h3 className="font-heading font-bold text-brand-blue text-sm mb-3">Shipping Zones</h3>
                  <ul className="space-y-1">
                    {online.shippingZones.map(z => (
                      <li key={z} className="text-sm font-body text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />{z}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Reasoning */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="mt-5 bg-ws-surface rounded-2xl border border-gray-100 p-5">
        <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-2">AI Location Reasoning</p>
        <p className="text-sm font-body text-gray-600 leading-relaxed">{li.reasoning}</p>
      </motion.div>
    </div>
  );
}
