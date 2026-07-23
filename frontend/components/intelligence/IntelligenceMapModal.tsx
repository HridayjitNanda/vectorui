'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, X, Star, ZoomIn, ZoomOut, RotateCcw, Layers, Compass,
  Navigation, Building2, Users, ShoppingBag, Eye, ExternalLink, CheckCircle2
} from 'lucide-react';
import { LocationMapPin } from '@/lib/intelligence/types';
import { useWorkspace } from '@/contexts/WorkspaceContext';

interface Props {
  pins: LocationMapPin[];
}

export default function IntelligenceMapModal({ pins }: Props) {
  const { activeWorkspace, report } = useWorkspace();
  const [selectedPin, setSelectedPin] = useState<LocationMapPin | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [mapLayer, setMapLayer] = useState<'dark' | 'traffic' | 'satellite'>('dark');
  const [showRadius, setShowRadius] = useState<boolean>(true);

  const cityName = activeWorkspace?.location || report?.location || 'Pune';

  const filteredPins = pins.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  const getPinIcon = (cat: string) => {
    switch (cat) {
      case 'Recommended Area':
        return <Building2 size={14} />;
      case 'Competitor':
        return <ShoppingBag size={14} />;
      case 'Supplier':
        return <Navigation size={14} />;
      default:
        return <Users size={14} />;
    }
  };

  const getPinStyle = (cat: string, isSelected: boolean) => {
    let base = '';
    if (cat === 'Recommended Area') {
      base = 'bg-[#4FC3C8] text-[#1E1E2A] border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]';
    } else if (cat === 'Competitor') {
      base = 'bg-[#FF7B6B] text-white border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]';
    } else if (cat === 'Supplier') {
      base = 'bg-[#FFD84D] text-[#1E1E2A] border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]';
    } else {
      base = 'bg-blue-500 text-white border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]';
    }

    if (isSelected) {
      return `${base} ring-4 ring-white scale-125 z-30`;
    }
    return base;
  };

  return (
    <div className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-5 space-y-4 overflow-hidden relative shadow-[6px_6px_0px_#1E1E2A]">
      {/* Top Map Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b-2 border-[#1E1E2A]/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-[#FFD84D] text-[#1E1E2A] border border-[#1E1E2A]">
              Vector GIS Canvas
            </span>
            <span className="text-xs font-body text-[#1E1E2A]/60">• {cityName} Metro Region</span>
          </div>
          <h3 className="font-heading font-black text-lg text-[#1E1E2A] mt-0.5">
            Location & Competitor Density Map
          </h3>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Recommended Area', 'Competitor', 'Supplier', 'Customer Cluster'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-heading font-extrabold px-3 py-1.5 rounded-xl border-2 transition-all ${
                activeCategory === cat
                  ? 'bg-[#FF7B6B] text-white border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]'
                  : 'bg-[#FFF1D6] text-[#1E1E2A] border-[#1E1E2A]/40 hover:border-[#1E1E2A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Visual Canvas Container */}
      <div className="relative w-full h-[380px] bg-[#1E1E2A] rounded-2xl overflow-hidden border-2 border-[#1E1E2A] shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        
        {/* Animated Grid & Terrain Layer */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Map Layer Textures */}
          {mapLayer === 'dark' && (
            <div className="absolute inset-0 bg-[#12141D] opacity-95">
              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
            </div>
          )}

          {mapLayer === 'traffic' && (
            <div className="absolute inset-0 bg-[#0F172A] opacity-95">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:30px_30px] opacity-60" />
            </div>
          )}

          {mapLayer === 'satellite' && (
            <div className="absolute inset-0 bg-[#06101E] opacity-95">
              <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
            </div>
          )}

          {/* SVG Vector Roads, River Waterways & Commercial Corridors */}
          <svg className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            {/* River Curve */}
            <path d="M -50 180 Q 200 80, 450 240 T 900 120" fill="none" stroke="#2563EB" strokeWidth="18" opacity="0.35" strokeLinecap="round" />
            <path d="M -50 180 Q 200 80, 450 240 T 900 120" fill="none" stroke="#60A5FA" strokeWidth="4" opacity="0.6" />

            {/* Major Highways & Arterial Roads */}
            <path d="M 0 100 L 800 300" fill="none" stroke="#F59E0B" strokeWidth="5" strokeDasharray="8 4" opacity="0.6" />
            <path d="M 300 0 L 250 400" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="6 3" opacity="0.4" />
            <path d="M 100 350 Q 400 200, 700 50" fill="none" stroke="#EF4444" strokeWidth="3" opacity="0.5" />

            {/* Commercial Zones Polygons */}
            <polygon points="120,60 220,50 260,130 150,140" fill="#3B82F6" fillOpacity="0.12" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 2" />
            <polygon points="400,160 550,140 580,240 420,250" fill="#10B981" fillOpacity="0.15" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 2" />
          </svg>

          {/* District Neighborhood Labels */}
          <div className="absolute top-8 left-12 text-[10px] font-heading font-black text-white/30 uppercase tracking-widest pointer-events-none">
            Central Commercial Hub
          </div>
          <div className="absolute bottom-16 right-16 text-[10px] font-heading font-black text-white/30 uppercase tracking-widest pointer-events-none">
            IT Tech Park & Innovation Zone
          </div>
          <div className="absolute top-24 right-24 text-[10px] font-heading font-black text-white/30 uppercase tracking-widest pointer-events-none">
            High-Density Residential Hub
          </div>

          {/* Coverage Radius Circles for Recommended Pins */}
          {showRadius && filteredPins.filter(p => p.category === 'Recommended Area').map((pin, idx) => {
            const topPct = 25 + ((idx * 28) % 50);
            const leftPct = 20 + ((idx * 32) % 60);

            return (
              <div
                key={`radius-${pin.id}`}
                className="absolute w-40 h-40 rounded-full border-2 border-[#4FC3C8]/40 bg-[#4FC3C8]/10 -translate-x-1/2 -translate-y-1/2 animate-pulse pointer-events-none flex items-center justify-center"
                style={{ top: `${topPct}%`, left: `${leftPct}%` }}
              >
                <span className="text-[9px] font-heading font-black text-[#4FC3C8] bg-[#1E1E2A] px-2 py-0.5 rounded-full border border-[#4FC3C8]">
                  2km Prime Catchment
                </span>
              </div>
            );
          })}

          {/* Interactive Map Pins */}
          {filteredPins.map((pin, idx) => {
            const topPct = 25 + ((idx * 28) % 50);
            const leftPct = 20 + ((idx * 32) % 60);
            const isSelected = selectedPin?.id === pin.id;

            return (
              <div
                key={pin.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                style={{ top: `${topPct}%`, left: `${leftPct}%` }}
                onClick={() => setSelectedPin(pin)}
              >
                {/* Floating Pin Label */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E1E2A] text-white px-2.5 py-1 rounded-lg border border-white/20 whitespace-nowrap text-[10px] font-heading font-extrabold shadow-md opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all flex items-center gap-1">
                  <span>{pin.name}</span>
                  {pin.rating && (
                    <span className="text-[#FFD84D] font-black">★ {pin.rating}</span>
                  )}
                </div>

                {/* Pin Circle Button */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${getPinStyle(
                    pin.category,
                    isSelected
                  )}`}
                >
                  {getPinIcon(pin.category)}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Map Control Bar (Zoom, Pan, Layer Switcher) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-30">
          <div className="bg-[#1E1E2A] rounded-2xl border-2 border-white/20 p-1 flex flex-col gap-1 shadow-lg text-white">
            <button
              onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 2))}
              title="Zoom In"
              className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ZoomIn size={16} />
            </button>
            <button
              onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75))}
              title="Zoom Out"
              className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ZoomOut size={16} />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              title="Reset Zoom"
              className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors text-[#FFD84D]"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <button
            onClick={() => setShowRadius(!showRadius)}
            className={`w-9 h-9 rounded-2xl border-2 border-white/20 flex items-center justify-center text-white shadow-lg transition-all ${
              showRadius ? 'bg-[#4FC3C8] text-[#1E1E2A] font-extrabold' : 'bg-[#1E1E2A]'
            }`}
            title="Toggle Catchment Radius"
          >
            <Compass size={16} />
          </button>
        </div>

        {/* Map Layer Switcher Pills */}
        <div className="absolute bottom-3 left-3 bg-[#1E1E2A]/90 backdrop-blur-md rounded-2xl p-1.5 border border-white/20 flex items-center gap-1 z-30">
          {(['dark', 'traffic', 'satellite'] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setMapLayer(layer)}
              className={`text-[10px] font-heading font-extrabold px-2.5 py-1 rounded-xl uppercase tracking-wider transition-all ${
                mapLayer === layer
                  ? 'bg-[#FFD84D] text-[#1E1E2A]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Pin Detail Inspection Drawer */}
      <AnimatePresence>
        {selectedPin && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="bg-[#FFF1D6] rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-3 relative"
          >
            <button
              onClick={() => setSelectedPin(null)}
              className="absolute top-4 right-4 w-7 h-7 rounded-xl bg-white border border-[#1E1E2A] flex items-center justify-center text-[#1E1E2A] hover:bg-[#FF7B6B] hover:text-white transition-colors"
            >
              <X size={14} />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-heading font-black uppercase px-2.5 py-0.5 rounded-md bg-[#FF7B6B] text-white border border-[#1E1E2A]">
                {selectedPin.category}
              </span>
              {selectedPin.rating && (
                <span className="text-xs font-heading font-black text-[#1E1E2A] flex items-center gap-1">
                  <Star size={13} className="fill-[#FFD84D] text-[#1E1E2A]" /> {selectedPin.rating} / 5
                </span>
              )}
            </div>

            <div className="space-y-1">
              <h4 className="font-heading font-black text-lg text-[#1E1E2A]">
                {selectedPin.name}
              </h4>
              <p className="text-xs font-body text-[#1E1E2A]/70 flex items-center gap-1">
                <MapPin size={12} className="text-[#FF7B6B]" />
                <span>{selectedPin.address}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#1E1E2A]/10 text-xs font-body">
              <div className="bg-white p-3 rounded-2xl border border-[#1E1E2A] space-y-0.5">
                <span className="font-heading font-bold text-[#1E1E2A]/60 text-[10px] uppercase">
                  Strategic Advantage
                </span>
                <p className="font-heading font-extrabold text-[#1E1E2A]">
                  {selectedPin.keyAdvantage || 'High footfall commercial density'}
                </p>
              </div>

              {selectedPin.estimatedRentFormatted && (
                <div className="bg-white p-3 rounded-2xl border border-[#1E1E2A] space-y-0.5">
                  <span className="font-heading font-bold text-[#1E1E2A]/60 text-[10px] uppercase">
                    Est. Lease Overhead
                  </span>
                  <p className="font-heading font-black text-[#4FC3C8]">
                    {selectedPin.estimatedRentFormatted}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
