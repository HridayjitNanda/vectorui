'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Star, MapPin, Clock, DollarSign, Search, SlidersHorizontal } from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={11} className={i <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'} />
      ))}
    </div>
  );
}

const CATEGORY_COLORS: Record<string, string> = {
  Fabric: 'bg-blue-50 text-blue-700',
  Packaging: 'bg-purple-50 text-purple-700',
  Printing: 'bg-pink-50 text-pink-700',
  Technology: 'bg-emerald-50 text-emerald-700',
  Marketing: 'bg-orange-50 text-orange-700',
  Raw: 'bg-amber-50 text-amber-700',
};

export default function SuppliersPage() {
  const { report } = useWorkspace();
  const [query, setQuery] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  if (!report) return null;

  const categories = ['All', ...Array.from(new Set(report.suppliers.map(s => s.category)))];

  const filtered = report.suppliers.filter(s => {
    const matchQ = s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase()) ||
      s.location.toLowerCase().includes(query.toLowerCase());
    const matchC = filterCat === 'All' || s.category === filterCat;
    return matchQ && matchC;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-[11px] text-ws-muted font-body uppercase tracking-widest mb-1">Suppliers</p>
        <h2 className="text-xl font-heading font-bold text-brand-blue">Supplier Database</h2>
        <p className="text-sm text-gray-400 font-body mt-0.5">
          {report.suppliers.length} recommended vendors for your business
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center gap-2 bg-ws-surface border border-gray-200 rounded-xl px-3 py-2 flex-1 max-w-xs">
          <Search size={13} className="text-gray-400" />
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search suppliers…" className="text-sm font-body outline-none text-gray-700 bg-transparent flex-1" />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={13} className="text-gray-400" />
          <div className="flex gap-1">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilterCat(cat)}
                className={`text-xs font-heading font-semibold px-3 py-1.5 rounded-lg transition-all ${
                  filterCat === cat ? 'bg-brand-coral text-white' : 'bg-ws-surface border border-gray-200 text-gray-500 hover:border-gray-300'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Supplier cards */}
      <motion.div variants={container} initial="hidden" animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((supplier) => {
          const catColor = CATEGORY_COLORS[supplier.category] || 'bg-gray-100 text-gray-600';
          return (
            <motion.div key={supplier.id} variants={fade}
              whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(27,42,74,0.10)' }}
              className="bg-ws-surface rounded-2xl border border-gray-100 p-5 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{supplier.icon}</span>
                  <div>
                    <h3 className="font-heading font-bold text-brand-blue text-sm">{supplier.name}</h3>
                    <span className={`text-[10px] font-heading font-bold px-2 py-0.5 rounded-full ${catColor}`}>
                      {supplier.category}
                    </span>
                  </div>
                </div>
                <StarRating rating={supplier.qualityRating} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 font-body">
                  <MapPin size={11} /><span>{supplier.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-body">
                  <Package size={11} /><span>MOQ: {supplier.moq}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-body">
                  <DollarSign size={11} /><span>{supplier.estimatedCost}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-body">
                  <Clock size={11} /><span>{supplier.shippingTime}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Package size={32} className="text-gray-200 mx-auto mb-3" />
          <p className="text-sm text-gray-400 font-body">No suppliers match your search.</p>
        </div>
      )}
    </div>
  );
}
