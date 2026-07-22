'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, Star } from 'lucide-react';
import { LocationMapPin } from '@/lib/intelligence/types';

interface Props {
  pins: LocationMapPin[];
}

export default function IntelligenceMapModal({ pins }: Props) {
  const [selectedPin, setSelectedPin] = useState<LocationMapPin | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredPins = pins.filter((p) => activeCategory === 'All' || p.category === activeCategory);

  const getPinColor = (cat: string) => {
    switch (cat) {
      case 'Recommended Area':
        return 'bg-emerald-500 text-white ring-4 ring-emerald-100';
      case 'Competitor':
        return 'bg-red-500 text-white ring-4 ring-red-100';
      case 'Supplier':
        return 'bg-brand-coral text-white ring-4 ring-orange-100';
      default:
        return 'bg-blue-600 text-white ring-4 ring-blue-100';
    }
  };

  return (
    <div className="bg-ws-surface rounded-3xl border border-gray-100 p-5 space-y-4 overflow-hidden relative shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Interactive Map Canvas</span>
          <h3 className="font-heading font-bold text-brand-blue text-base">Location & Competitor Density Map</h3>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-1.5">
          {['All', 'Recommended Area', 'Competitor', 'Supplier', 'Customer Cluster'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] font-heading font-bold px-2.5 py-1 rounded-xl transition-all ${
                activeCategory === cat
                  ? 'bg-brand-blue text-white'
                  : 'bg-ws-subtle text-gray-500 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map Graphic Canvas Simulation */}
      <div className="relative w-full h-80 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center p-4">
        {/* Grid lines background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />

        {/* City Overlay Text */}
        <div className="absolute top-4 left-4 pointer-events-none">
          <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-emerald-400">Live GIS Data Layer Active</p>
          <p className="text-xs font-heading font-extrabold text-white">City Intelligence Grid</p>
        </div>

        {/* Simulated Map Pins */}
        <div className="relative w-full h-full">
          {filteredPins.map((pin, idx) => {
            // Simulated positions
            const topPct = 20 + ((idx * 23) % 60);
            const leftPct = 15 + ((idx * 27) % 70);

            return (
              <motion.div
                key={pin.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.15 }}
                onClick={() => setSelectedPin(pin)}
                className={`absolute cursor-pointer rounded-full p-2.5 flex items-center justify-center transition-all ${getPinColor(
                  pin.category
                )}`}
                style={{ top: `${topPct}%`, left: `${leftPct}%` }}
                title={pin.name}
              >
                <MapPin size={16} />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Selected Pin Details Overlay Drawer */}
      <AnimatePresence>
        {selectedPin && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 space-y-2 relative"
          >
            <button
              onClick={() => setSelectedPin(null)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-brand-coral text-white px-2 py-0.5 rounded-full">
                {selectedPin.category}
              </span>
              {selectedPin.rating && (
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> {selectedPin.rating}
                </span>
              )}
            </div>

            <h4 className="font-heading font-bold text-white text-sm">{selectedPin.name}</h4>
            <p className="text-xs text-slate-400 font-body">{selectedPin.address}</p>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300 font-body">
              <span>{selectedPin.keyAdvantage || 'Key Strategic Advantage Area'}</span>
              {selectedPin.estimatedRentFormatted && (
                <span className="font-semibold text-emerald-400">{selectedPin.estimatedRentFormatted}</span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
