'use client';

import { motion } from 'framer-motion';
import WhyReasoning from '../WhyReasoning';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { MapPin, Navigation, Truck } from 'lucide-react';

interface Props {
  locationIntel: BusinessReportData['locationIntel'];
  city: string;
}

export default function LocationIntelSection({ locationIntel, city }: Props) {
  return (
    <section id="location-intel" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 font-heading font-bold text-xl flex items-center justify-center">
            3
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Location Intelligence & Fulfillment
            </h2>
            <p className="text-xs font-body text-text-muted">
              {locationIntel.isOffline ? `Top 3 recommended commercial areas in ${city}` : 'E-commerce fulfillment & regional dispatch nodes'}
            </p>
          </div>
        </div>

        {locationIntel.isOffline && locationIntel.offlineAreas ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {locationIntel.offlineAreas.slice(0, 3).map((area, idx) => (
              <div
                key={area.name}
                className="bg-brand-offwhite/70 rounded-2xl p-5 border border-gray-200/80 hover:border-brand-coral/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-7 h-7 rounded-xl bg-brand-coral text-white font-heading font-bold text-xs flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <span className="text-xs font-heading font-bold text-brand-coral bg-brand-coral/10 px-2.5 py-0.5 rounded-full">
                      {area.avgRent}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-brand-blue mb-3">
                    {area.name}
                  </h3>

                  <div className="space-y-2 text-xs font-body text-text-secondary mb-4">
                    <div className="flex justify-between border-b border-gray-200/60 pb-1">
                      <span className="text-text-muted">Daily Footfall:</span>
                      <span className="font-medium text-brand-blue">{area.footfall}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200/60 pb-1">
                      <span className="text-text-muted">Demographic:</span>
                      <span className="font-medium text-brand-blue">{area.nearbyCustomers}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200/60 pb-1">
                      <span className="text-text-muted">Competition:</span>
                      <span className="font-medium text-brand-blue">{area.competition}</span>
                    </div>
                    <div className="flex justify-between pb-1">
                      <span className="text-text-muted">Accessibility:</span>
                      <span className="font-medium text-brand-blue">{area.accessibility}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-100 text-xs font-body text-text-secondary italic">
                  💡 {area.reason}
                </div>
              </div>
            ))}
          </div>
        ) : (
          locationIntel.onlineZones && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-brand-offwhite/80 border border-gray-100 space-y-4">
                <div className="flex items-center gap-2">
                  <Truck className="text-brand-coral" size={20} />
                  <h3 className="font-heading font-bold text-base text-brand-blue">
                    Fulfillment & Warehouse Hub
                  </h3>
                </div>
                <div>
                  <span className="text-xs font-heading font-semibold text-text-muted uppercase block">
                    Recommended Location:
                  </span>
                  <p className="font-body text-sm font-semibold text-brand-blue mt-0.5">
                    {locationIntel.onlineZones.recommendedWarehouse}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-heading font-semibold text-text-muted uppercase block mb-1">
                    Fulfillment Centers:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {locationIntel.onlineZones.fulfillmentCenters.map((fc) => (
                      <span key={fc} className="px-2.5 py-1 bg-white border border-gray-200 text-xs font-body text-brand-blue rounded-lg">
                        {fc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-offwhite/80 border border-gray-100 space-y-4">
                <div className="flex items-center gap-2">
                  <Navigation className="text-brand-coral" size={20} />
                  <h3 className="font-heading font-bold text-base text-brand-blue">
                    Shipping & Target Cities
                  </h3>
                </div>
                <div>
                  <span className="text-xs font-heading font-semibold text-text-muted uppercase block mb-1">
                    Shipping Zones:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {locationIntel.onlineZones.shippingZones.map((sz) => (
                      <span key={sz} className="px-2.5 py-1 bg-white border border-gray-200 text-xs font-body text-brand-blue rounded-lg">
                        {sz}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-heading font-semibold text-text-muted uppercase block mb-1">
                    Top Priority Target Cities:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {locationIntel.onlineZones.targetCities.map((tc) => (
                      <span key={tc} className="px-2.5 py-1 bg-brand-coral/10 text-brand-coral text-xs font-heading font-semibold rounded-lg">
                        <MapPin size={12} className="inline mr-1" />
                        {tc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        <WhyReasoning title="Why these locations?" reasoning={locationIntel.reasoning} />
      </motion.div>
    </section>
  );
}
