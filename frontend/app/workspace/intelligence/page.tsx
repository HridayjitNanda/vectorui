'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { toNormalizedProfile } from '@/lib/cofounder/normalizeHelper';
import { generateMarketReport, generateCompetitorPatterns } from '@/lib/intelligence/marketService';
import { getMapLocationPins, getSupplierComparisonMatrix } from '@/lib/intelligence/locationService';
import { generateFinancialForecast, computeHealthRadarMetrics } from '@/lib/intelligence/financialForecastService';
import IntelligenceMapModal from '@/components/intelligence/IntelligenceMapModal';

export default function RealWorldIntelligencePage() {
  const { report, profile: rawProfile } = useWorkspace();
  const [sortField, setSortField] = useState<'price' | 'quality' | 'delivery'>('quality');

  if (!rawProfile) return null;
  const profile = toNormalizedProfile(rawProfile, report);

  const market = generateMarketReport(profile);
  const competitors = generateCompetitorPatterns(profile);
  const pins = getMapLocationPins(profile);
  const suppliers = getSupplierComparisonMatrix(profile);
  const financial = generateFinancialForecast(profile);
  const health = computeHealthRadarMetrics();

  const sortedSuppliers = [...suppliers].sort((a, b) => {
    if (sortField === 'price') return a.unitCostNum - b.unitCostNum;
    if (sortField === 'delivery') return a.shippingDays - b.shippingDays;
    return b.qualityScore - a.qualityScore;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Evidence-Backed Intelligence</p>
          <h2 className="text-xl font-heading font-bold text-brand-blue flex items-center gap-2">
            🌐 Real-World Intelligence Engine <span className="text-xs bg-emerald-50 text-emerald-700 font-normal px-2.5 py-0.5 rounded-full border border-emerald-100">Live Data Reasoning</span>
          </h2>
          <p className="text-sm text-gray-400 font-body mt-0.5">Recommendations backed by Google Places, Reviews, Trends, MSME Data, and Financial Models.</p>
        </div>
      </div>

      {/* Multi-Axis Health Radar Scores */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-brand-blue text-sm">7-Category Business Health Breakdown</h3>
          <span className="text-xs font-heading font-extrabold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Overall Health: {health.overallScore}/100
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
          {Object.entries(health)
            .filter(([key]) => key !== 'overallScore' && key !== 'trendWeekly')
            .map(([cat, val]) => (
              <div key={cat} className="bg-ws-subtle rounded-xl p-3 text-center space-y-1 border border-gray-100">
                <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400">{cat}</p>
                <p className="text-lg font-heading font-extrabold text-brand-blue">{val as number}%</p>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-coral rounded-full" style={{ width: `${val}%` }} />
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Interactive GIS Map Canvas */}
      <IntelligenceMapModal pins={pins} />

      {/* Market Demand & Competitor Pattern Summarizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Market Demand Report */}
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-brand-coral">Market Demand & Evidence</span>
            <span className="text-xs text-emerald-600 font-heading font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full">
              Confidence {market.demandScore}%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] text-gray-400 font-body">Sector Market Size</p>
              <p className="text-base font-heading font-bold text-brand-blue">{market.marketSizeFormatted}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] text-gray-400 font-body">Annual Growth Rate</p>
              <p className="text-base font-heading font-bold text-emerald-600">{market.annualGrowthRate}</p>
            </div>
          </div>

          {/* Sources Attribution List */}
          <div>
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-2">Verified Data Sources</p>
            <div className="space-y-2">
              {market.sources.map((src, i) => (
                <div key={i} className="bg-ws-subtle rounded-xl p-2.5 border border-gray-100 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-heading font-semibold text-brand-blue flex items-center gap-1">
                      <ShieldCheck size={12} className="text-emerald-600" /> {src.sourceName}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold">{src.confidenceScore}% Confidence</span>
                  </div>
                  <p className="text-[11px] text-gray-600 font-body">{src.evidenceSnippet}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Competitor Pattern Summarizer */}
        <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-blue-600">Competitor Pattern Analysis</span>
            <span className="text-xs text-gray-500 font-body font-semibold">{competitors.nearbyCount} Competitors Analyzed</span>
          </div>

          <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 space-y-1">
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-blue-900">AI Market Gap Opportunity</p>
            <p className="text-xs font-body text-brand-blue leading-relaxed font-medium">{competitors.aiOpportunity}</p>
          </div>

          <div>
            <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-gray-400 mb-1.5">Top Customer Complaints (Google Reviews)</p>
            <ul className="space-y-1.5">
              {competitors.commonComplaints.map((c, i) => (
                <li key={i} className="text-xs font-body text-gray-700 bg-red-50/40 p-2 rounded-xl border border-red-50 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sortable Supplier Comparison Matrix */}
      <div className="bg-ws-surface rounded-2xl border border-gray-100 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-brand-blue text-sm">Sortable Supplier Intelligence Matrix</h3>
            <p className="text-xs text-gray-400 font-body">Compare verified regional manufacturers</p>
          </div>

          {/* Sort Buttons */}
          <div className="flex gap-1.5">
            <button
              onClick={() => setSortField('quality')}
              className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl ${
                sortField === 'quality' ? 'bg-brand-coral text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Sort Quality
            </button>
            <button
              onClick={() => setSortField('price')}
              className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl ${
                sortField === 'price' ? 'bg-brand-coral text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Sort Lowest Cost
            </button>
            <button
              onClick={() => setSortField('delivery')}
              className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-xl ${
                sortField === 'delivery' ? 'bg-brand-coral text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Sort Fast Delivery
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {sortedSuppliers.map((s) => (
            <div key={s.id} className="bg-ws-subtle rounded-xl p-4 border border-gray-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider bg-orange-50 text-brand-coral px-2.5 py-0.5 rounded-full">
                  {s.bestFor}
                </span>
              </div>
              <h4 className="font-heading font-bold text-brand-blue text-sm">{s.name}</h4>
              <p className="text-xs text-gray-500 font-body">{s.location} ({s.distanceKm} km away)</p>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-heading font-bold">
                <span className="text-brand-blue">{s.unitCostFormatted}</span>
                <span className="text-emerald-600">MOQ: {s.moqUnits} units</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
