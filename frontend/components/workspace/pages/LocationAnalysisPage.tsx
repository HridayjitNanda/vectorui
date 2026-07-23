'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, DollarSign, Zap, Package, Globe, Server, Cpu, ShieldCheck, ArrowRight, Building2, Truck } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { computeDynamicLocationIntel } from '@/lib/vde/modules/locationIntelModule';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

function AreaCard({ area, active, onClick }: {
  area: { name: string; avgRent: string; footfall: string; nearbyCustomers: string; competition: string; accessibility: string; reason: string };
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className={`w-full text-left rounded-3xl border-3 p-4 transition-all duration-200 cursor-pointer ${
      active
        ? 'border-[#1E1E2A] bg-[#FFD84D] shadow-[4px_4px_0px_#1E1E2A]'
        : 'border-[#1E1E2A]/20 bg-white hover:border-[#1E1E2A]'
    }`}>
      <div className="flex items-center gap-2 mb-1">
        <MapPin size={15} className={active ? 'text-[#FF7B6B]' : 'text-[#1E1E2A]/50'} />
        <p className={`font-heading font-black text-sm ${active ? 'text-[#1E1E2A]' : 'text-[#1E1E2A]'}`}>{area.name}</p>
      </div>
      <p className="text-xs text-[#1E1E2A]/70 font-body font-semibold">{area.avgRent}</p>
    </button>
  );
}

function MetricPill({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ElementType; color: string }) {
  return (
    <div className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] ${color}`}>
      <Icon size={16} className="flex-shrink-0" />
      <div>
        <p className="text-[10px] font-heading font-extrabold uppercase tracking-wider opacity-70">{label}</p>
        <p className="text-xs sm:text-sm font-heading font-black">{value}</p>
      </div>
    </div>
  );
}

export default function LocationAnalysisPage() {
  const { report, activeWorkspace } = useWorkspace();
  const [activeIdx, setActiveIdx] = useState(0);

  const locIntel = useMemo(() => {
    if (activeWorkspace) {
      return computeDynamicLocationIntel({
        businessName: activeWorkspace.name,
        businessType: activeWorkspace.industry || 'Startup',
        industry: activeWorkspace.industry || 'Startup',
        budgetValue: 500000,
        budgetFormatted: activeWorkspace.budget || '₹5,00,000',
        targetAudience: 'Young Urban Professionals',
        city: activeWorkspace.location || report?.location || 'Pune',
        isOnline: true,
        businessModel: 'Direct-to-Consumer (D2C)',
        timeline: '8 Weeks',
        experienceLevel: 'Intermediate',
        fundingSource: 'Bootstrapped',
        growthGoal: 'Market Leadership',
        manufacturingType: 'Factory',
        marketingGoals: ['Marketing'],
        riskAppetite: 'Medium',
        expansionGoals: 'Expansion',
        rawAnswers: {},
      });
    }

    if (report?.locationIntel) {
      return report.locationIntel;
    }

    return computeDynamicLocationIntel({
      businessName: report?.businessName || 'Vector Venture',
      businessType: report?.businessType || 'Startup',
      industry: report?.category || report?.businessType || 'Startup',
      budgetValue: report?.budgetValue || 500000,
      budgetFormatted: report?.budgetFormatted || '₹5,00,000',
      targetAudience: 'Target Customers',
      city: report?.location || 'Pune',
      isOnline: true,
      businessModel: 'Direct-to-Consumer',
      timeline: '8 Weeks',
      experienceLevel: 'Intermediate',
      fundingSource: 'Self-funded',
      growthGoal: 'Growth',
      manufacturingType: 'Factory',
      marketingGoals: ['Marketing'],
      riskAppetite: 'Medium',
      expansionGoals: 'Expansion',
      rawAnswers: {},
    });
  }, [activeWorkspace, report]);

  if (!report) return null;

  const isOffline = locIntel.isOffline;
  const areas = locIntel.offlineAreas || [];
  const online = locIntel.onlineZones;
  const activeArea = areas[activeIdx] || areas[0];

  const ventureName = activeWorkspace?.name || report.businessName || 'Startup';
  const cityName = activeWorkspace?.location || report.location || 'Pune';
  const category = (activeWorkspace?.industry || report.businessType || '').toLowerCase();
  const isTech = /saas|ai|software|tech|app|platform|digital/i.test(category);

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-heading font-extrabold uppercase bg-[#FFD84D] text-[#1E1E2A] px-2.5 py-0.5 rounded-lg border border-[#1E1E2A]">
            {isOffline ? 'Physical Commercial Intelligence' : isTech ? 'Cloud & Server Infrastructure' : 'E-Commerce Fulfillment Strategy'}
          </span>
          <span className="text-xs font-body text-[#1E1E2A]/60">• {cityName} Metro</span>
        </div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-[#1E1E2A]">
          {isOffline ? 'Top Recommended Commercial Areas' : isTech ? 'Cloud Architecture & Global Nodes' : 'Logistics & Distribution Strategy'}
        </h1>
        <p className="font-body text-xs sm:text-sm text-[#1E1E2A]/75">
          {isOffline
            ? `Top performing commercial corridors in ${cityName} evaluated for rent, footfall, and competition.`
            : `Infrastructure roadmap for ${ventureName} optimized for sub-35ms latency and regional fulfillment.`}
        </p>
      </motion.div>

      {/* Offline Mode: Commercial Area Selector Grid */}
      {isOffline && areas.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Area Selector Column */}
          <div className="space-y-3">
            <span className="text-xs font-heading font-extrabold text-[#1E1E2A]/70 uppercase tracking-wider">
              Select Commercial Zone:
            </span>
            <div className="space-y-2.5">
              {areas.map((area, i) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <AreaCard area={area} active={activeIdx === i} onClick={() => setActiveIdx(i)} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Area Detail Inspection Box */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {activeArea && (
                <motion.div
                  key={activeArea.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-5"
                >
                  <div className="flex items-center gap-3 border-b-2 border-[#1E1E2A]/10 pb-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF7B6B] border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-white">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-black text-xl text-[#1E1E2A]">{activeArea.name}</h3>
                      <p className="text-xs font-body text-[#1E1E2A]/70">{cityName} Metro Zone</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <MetricPill label="Avg Lease Overhead" value={activeArea.avgRent} icon={DollarSign} color="bg-[#FFF1D6] text-[#1E1E2A]" />
                    <MetricPill label="Footfall Density" value={activeArea.footfall} icon={Users} color="bg-[#FFD84D] text-[#1E1E2A]" />
                    <MetricPill label="Competitor Saturation" value={activeArea.competition} icon={Zap} color="bg-[#FFF1D6] text-[#1E1E2A]" />
                    <MetricPill label="Transit & Parking" value={activeArea.accessibility} icon={MapPin} color="bg-[#4FC3C8]/30 text-[#1E1E2A]" />
                  </div>

                  <div className="bg-[#FFF9EF] rounded-2xl p-4 border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] space-y-1">
                    <span className="text-[10px] font-heading font-black uppercase tracking-wider text-[#FF7B6B]">
                      Demographic Target Reach:
                    </span>
                    <p className="text-xs font-body font-bold text-[#1E1E2A]">{activeArea.nearbyCustomers}</p>
                  </div>

                  <div className="bg-[#1E1E2A] text-white rounded-2xl p-4 border-2 border-[#1E1E2A] space-y-1">
                    <span className="text-[10px] font-heading font-black uppercase tracking-wider text-[#FFD84D]">
                      Strategic Location Rationale:
                    </span>
                    <p className="text-xs font-body text-white/90 leading-relaxed">{activeArea.reason}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* Online / Tech / SaaS / D2C Mode */
        <motion.div variants={fade} initial="hidden" animate="visible" className="space-y-5">
          {online && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-3">
                  <div className="flex items-center gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
                    {isTech ? <Server size={18} className="text-[#FF7B6B]" /> : <Package size={18} className="text-[#FF7B6B]" />}
                    <h3 className="font-heading font-black text-base text-[#1E1E2A]">
                      {isTech ? 'Primary Cloud Data Center' : 'Recommended 3PL Warehouse'}
                    </h3>
                  </div>
                  <p className="text-base sm:text-lg font-heading font-black text-[#1E1E2A]">
                    {online.recommendedWarehouse}
                  </p>
                </div>

                <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-3">
                  <div className="flex items-center gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
                    <Globe size={18} className="text-[#4FC3C8]" />
                    <h3 className="font-heading font-black text-base text-[#1E1E2A]">
                      {isTech ? 'Target Customer Tech Hubs' : 'Target Regional Metros'}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {online.targetCities.map((c) => (
                      <span key={c} className="text-xs font-heading font-bold bg-[#FFD84D] text-[#1E1E2A] px-3 py-1 rounded-xl border border-[#1E1E2A]">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-3">
                  <h3 className="font-heading font-black text-base text-[#1E1E2A] flex items-center gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
                    {isTech ? <Cpu size={16} className="text-[#FF7B6B]" /> : <Truck size={16} className="text-[#FF7B6B]" />}
                    <span>{isTech ? 'Backup API Gateways & Edge' : 'Fulfillment Centers'}</span>
                  </h3>
                  <ul className="space-y-2">
                    {online.fulfillmentCenters.map((c) => (
                      <li key={c} className="text-xs font-body text-[#1E1E2A] flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#FF7B6B] flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-3">
                  <h3 className="font-heading font-black text-base text-[#1E1E2A] flex items-center gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
                    <ShieldCheck size={16} className="text-[#4FC3C8]" />
                    <span>{isTech ? 'Network Latency & SLA Metrics' : 'Express Shipping SLA Zones'}</span>
                  </h3>
                  <ul className="space-y-2">
                    {online.shippingZones.map((z) => (
                      <li key={z} className="text-xs font-body text-[#1E1E2A] flex items-center gap-2 font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#4FC3C8] flex-shrink-0" />
                        <span>{z}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* AI Location Strategy Rationale Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-[#1E1E2A] text-white rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#FFD84D] space-y-2"
      >
        <div className="flex items-center gap-2 text-[#FFD84D]">
          <MapPin size={18} />
          <h3 className="font-heading font-black text-sm uppercase">
            AI Location Strategy & Capital Optimization
          </h3>
        </div>
        <p className="text-xs sm:text-sm font-body text-white/90 leading-relaxed font-medium">
          {locIntel.reasoning}
        </p>
      </motion.div>
    </div>
  );
}
