'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Star, MapPin, Clock, DollarSign, Search, SlidersHorizontal,
  ShieldCheck, Sparkles, Scale, Bookmark, CheckCircle2, ArrowUpDown, Filter, Eye, Send, Building, RefreshCw, AlertCircle
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { generateSuppliersForWorkspace, SupplierItem } from '@/lib/suppliers/supplierService';
import SupplierDetailDrawer from '../suppliers/SupplierDetailDrawer';
import SupplierCompareModal from '../suppliers/SupplierCompareModal';

const fade = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };

export default function SuppliersPage() {
  const { report, activeWorkspace } = useWorkspace();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyLocal, setOnlyLocal] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState<'match' | 'rating' | 'leadTime'>('match');

  // Interactive Drawer & Modal State
  const [activeDrawerSupplier, setActiveDrawerSupplier] = useState<SupplierItem | null>(null);
  const [comparedSupplierIds, setComparedSupplierIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [savedSupplierIds, setSavedSupplierIds] = useState<string[]>([]);

  // Dynamically generate AI suppliers based on active workspace profile
  const allSuppliers = useMemo(() => {
    const bName = activeWorkspace?.name || report?.businessName || 'Startup';
    const bType = activeWorkspace?.industry || report?.businessType || 'Business';
    const location = activeWorkspace?.location || report?.location || 'India';
    const budget = activeWorkspace?.budget || report?.budgetFormatted || '₹5,00,000';

    return generateSuppliersForWorkspace({
      businessName: bName,
      businessType: bType,
      category: bType,
      location,
      budget,
    });
  }, [activeWorkspace, report]);

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(allSuppliers.map((s) => s.category)))];
  }, [allSuppliers]);

  // Saved bookmark toggle
  const toggleSaveSupplier = (id: string) => {
    setSavedSupplierIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compare toggle
  const toggleCompareSupplier = (id: string) => {
    setComparedSupplierIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        alert('You can compare up to 3 suppliers at a time.');
        return prev;
      }
      return [...prev, id];
    });
  };

  // Filtered & Sorted Suppliers
  const filteredSuppliers = useMemo(() => {
    return allSuppliers
      .filter((sup) => {
        const query = searchQuery.toLowerCase().trim();
        const matchesQuery =
          !query ||
          sup.name.toLowerCase().includes(query) ||
          sup.category.toLowerCase().includes(query) ||
          sup.location.toLowerCase().includes(query) ||
          sup.products.some((p) => p.toLowerCase().includes(query));

        const matchesCat = selectedCategory === 'All' || sup.category === selectedCategory;
        const matchesVerified = !onlyVerified || sup.isVerified;
        const matchesLocal = !onlyLocal || sup.isLocal;
        const matchesSaved = !onlySaved || savedSupplierIds.includes(sup.id);

        return matchesQuery && matchesCat && matchesVerified && matchesLocal && matchesSaved;
      })
      .sort((a, b) => {
        if (sortBy === 'match') return b.matchScore - a.matchScore;
        if (sortBy === 'rating') return b.qualityRating - a.qualityRating;
        if (sortBy === 'leadTime') return parseInt(a.shippingTime) - parseInt(b.shippingTime);
        return 0;
      });
  }, [allSuppliers, searchQuery, selectedCategory, onlyVerified, onlyLocal, onlySaved, savedSupplierIds, sortBy]);

  // Analytics Metrics
  const avgMatch = Math.round(allSuppliers.reduce((s, i) => s + i.matchScore, 0) / (allSuppliers.length || 1));
  const verifiedCount = allSuppliers.filter((s) => s.isVerified).length;
  const recommendedSupplier = allSuppliers.find((s) => s.isRecommended) || allSuppliers[0];

  const comparedSuppliersList = useMemo(() => {
    return allSuppliers.filter((s) => comparedSupplierIds.includes(s.id));
  }, [allSuppliers, comparedSupplierIds]);

  if (!report) return null;

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-6">
      
      {/* Top Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-heading font-extrabold uppercase bg-[#FFD84D] text-[#1E1E2A] px-2.5 py-0.5 rounded-lg border border-[#1E1E2A]">
            AI Supplier Intelligence
          </span>
          <span className="text-xs font-body text-[#1E1E2A]/60">
            • {allSuppliers.length} Matched Vendors
          </span>
        </div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-[#1E1E2A]">
          Supplier Database & Procurement Hub
        </h1>
        <p className="font-body text-xs sm:text-sm text-[#1E1E2A]/75">
          AI-matched suppliers, manufacturers, and service partners tailored to {activeWorkspace?.name || report.businessName}&apos;s budget and location.
        </p>
      </motion.div>

      {/* Analytics Summary Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border-2.5 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-1">
          <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]/60">Total Vendors</span>
          <p className="text-2xl font-heading font-black text-[#1E1E2A]">{allSuppliers.length}</p>
          <p className="text-[11px] font-body text-[#1E1E2A]/70">{verifiedCount} Verified Partners</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border-2.5 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-1">
          <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]/60">Average AI Match</span>
          <p className="text-2xl font-heading font-black text-[#FF7B6B]">{avgMatch}%</p>
          <p className="text-[11px] font-body text-[#1E1E2A]/70">Profile Aligned</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border-2.5 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-1">
          <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]/60">Avg Dispatch Time</span>
          <p className="text-2xl font-heading font-black text-[#4FC3C8]">48 Hours</p>
          <p className="text-[11px] font-body text-[#1E1E2A]/70">Fast Express SLA</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border-2.5 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-1">
          <span className="text-[10px] font-heading font-extrabold uppercase text-[#1E1E2A]/60">Bookmarked</span>
          <p className="text-2xl font-heading font-black text-[#1E1E2A]">{savedSupplierIds.length}</p>
          <p className="text-[11px] font-body text-[#1E1E2A]/70">Saved Vendors</p>
        </div>
      </div>

      {/* AI Top Recommendation Spotlight Banner */}
      {recommendedSupplier && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#FFD84D] rounded-3xl p-6 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] space-y-3"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b-2 border-[#1E1E2A]/10 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-[#FF7B6B]" />
              <span className="font-heading font-black text-sm uppercase text-[#1E1E2A]">
                Recommended for Your Business
              </span>
            </div>
            <span className="text-xs font-heading font-black bg-[#FF7B6B] text-white px-3 py-1 rounded-xl border border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]">
              {recommendedSupplier.matchScore}% Match
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{recommendedSupplier.icon}</span>
                <h3 className="font-heading font-black text-lg text-[#1E1E2A]">
                  {recommendedSupplier.name}
                </h3>
              </div>
              <p className="text-xs font-body text-[#1E1E2A]/85 max-w-2xl leading-relaxed">
                &ldquo;{recommendedSupplier.aiRecommendationReason}&rdquo;
              </p>
            </div>

            <button
              onClick={() => setActiveDrawerSupplier(recommendedSupplier)}
              className="bg-[#FF7B6B] hover:bg-white text-white hover:text-[#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center gap-1.5 flex-shrink-0"
            >
              <Eye size={14} />
              <span>View Supplier Details →</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Search Bar & Filter Controls */}
      <div className="bg-white rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#1E1E2A] space-y-4">
        
        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 flex items-center gap-2.5 bg-[#FFF1D6] border-2 border-[#1E1E2A] rounded-2xl px-4 py-3">
            <Search size={16} className="text-[#1E1E2A]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by vendor name, category, location, or product..."
              className="w-full bg-transparent text-xs sm:text-sm font-body outline-none text-[#1E1E2A] placeholder:text-[#1E1E2A]/40"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-heading font-bold text-[#1E1E2A]/70 whitespace-nowrap">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'match' | 'rating' | 'leadTime')}
              className="bg-[#FFF1D6] font-heading font-bold text-xs px-3.5 py-3 rounded-2xl border-2 border-[#1E1E2A] text-[#1E1E2A] focus:outline-none cursor-pointer"
            >
              <option value="match">Highest AI Match</option>
              <option value="rating">Top Quality Rating</option>
              <option value="leadTime">Fastest Dispatch</option>
            </select>
          </div>
        </div>

        {/* Category Pills & Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E1E2A]/10">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-heading font-extrabold px-3.5 py-1.5 rounded-xl border-2 transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#FF7B6B] text-white border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]'
                    : 'bg-[#FFF1D6] text-[#1E1E2A] border-[#1E1E2A]/40 hover:border-[#1E1E2A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setOnlyVerified(!onlyVerified)}
              className={`text-xs font-heading font-bold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 ${
                onlyVerified
                  ? 'bg-[#4FC3C8] text-[#1E1E2A] border-[#1E1E2A] font-extrabold shadow-[2px_2px_0px_#1E1E2A]'
                  : 'bg-white text-[#1E1E2A]/70 border-[#1E1E2A]/30'
              }`}
            >
              <ShieldCheck size={14} />
              <span>Verified Only</span>
            </button>

            <button
              onClick={() => setOnlyLocal(!onlyLocal)}
              className={`text-xs font-heading font-bold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 ${
                onlyLocal
                  ? 'bg-[#FFD84D] text-[#1E1E2A] border-[#1E1E2A] font-extrabold shadow-[2px_2px_0px_#1E1E2A]'
                  : 'bg-white text-[#1E1E2A]/70 border-[#1E1E2A]/30'
              }`}
            >
              <MapPin size={14} />
              <span>Local Vendors</span>
            </button>

            <button
              onClick={() => setOnlySaved(!onlySaved)}
              className={`text-xs font-heading font-bold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 ${
                onlySaved
                  ? 'bg-[#FF7B6B] text-white border-[#1E1E2A] font-extrabold shadow-[2px_2px_0px_#1E1E2A]'
                  : 'bg-white text-[#1E1E2A]/70 border-[#1E1E2A]/30'
              }`}
            >
              <Bookmark size={14} />
              <span>Bookmarked</span>
            </button>
          </div>
        </div>
      </div>

      {/* Supplier Card Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {filteredSuppliers.map((supplier) => {
          const isSaved = savedSupplierIds.includes(supplier.id);
          const isCompared = comparedSupplierIds.includes(supplier.id);

          return (
            <motion.div
              key={supplier.id}
              variants={fade}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-6 shadow-[6px_6px_0px_#1E1E2A] space-y-4 flex flex-col justify-between relative group"
            >
              <div className="space-y-3">
                {/* Top Badge & Match */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-2xl">{supplier.icon}</span>
                    <div>
                      <span className="text-[10px] font-heading font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#FFF1D6] text-[#1E1E2A] border border-[#1E1E2A]">
                        {supplier.category}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-heading font-black bg-[#FFD84D] text-[#1E1E2A] px-2.5 py-1 rounded-xl border border-[#1E1E2A] shadow-[1.5px_1.5px_0px_#1E1E2A]">
                    {supplier.matchScore}% Match
                  </span>
                </div>

                {/* Title & Verification */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-heading font-black text-base text-[#1E1E2A] group-hover:text-[#FF7B6B] transition-colors">
                      {supplier.name}
                    </h3>
                    {supplier.isVerified && (
                      <ShieldCheck size={16} className="text-[#4FC3C8] flex-shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-body text-[#1E1E2A]/70">
                    <div className="flex items-center gap-1">
                      <Star size={13} className="fill-[#FFD84D] text-[#1E1E2A]" />
                      <span className="font-heading font-extrabold text-[#1E1E2A]">{supplier.qualityRating}</span>
                      <span>({supplier.reviewsCount})</span>
                    </div>
                    <span>•</span>
                    <span className="text-[#4FC3C8] font-heading font-extrabold">{supplier.reliability}% On-Time</span>
                  </div>
                </div>

                {/* Details Summary Box */}
                <div className="bg-[#FFF9EF] rounded-2xl border-2 border-[#1E1E2A] p-3 space-y-1.5 text-xs font-body shadow-[2px_2px_0px_#1E1E2A]">
                  <div className="flex justify-between font-heading font-bold text-[#1E1E2A]">
                    <span>MOQ: <span className="text-[#FF7B6B]">{supplier.moq}</span></span>
                    <span>Cost: <span className="text-[#1E1E2A]">{supplier.estimatedCost}</span></span>
                  </div>

                  <div className="flex justify-between text-[11px] text-[#1E1E2A]/70">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} className="text-[#FF7B6B]" />
                      <span>{supplier.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={11} className="text-[#1E1E2A]" />
                      <span>{supplier.shippingTime}</span>
                    </div>
                  </div>
                </div>

                {/* Products Tags */}
                <div className="flex flex-wrap gap-1">
                  {supplier.products.slice(0, 3).map((p) => (
                    <span
                      key={p}
                      className="text-[10px] font-body px-2 py-0.5 rounded-md bg-[#FFF1D6] text-[#1E1E2A] border border-[#1E1E2A]/40"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-3 border-t border-[#1E1E2A]/10">
                <button
                  onClick={() => setActiveDrawerSupplier(supplier)}
                  className="w-full bg-[#FFD84D] hover:bg-[#FF7B6B] hover:text-white text-[#1E1E2A] font-heading font-black text-xs uppercase tracking-wider py-2.5 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
                >
                  <Eye size={14} />
                  <span>View Details</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => toggleSaveSupplier(supplier.id)}
                    className={`py-2 px-3 rounded-xl font-heading font-bold text-[11px] border border-[#1E1E2A] flex items-center justify-center gap-1 transition-colors ${
                      isSaved
                        ? 'bg-[#FF7B6B] text-white'
                        : 'bg-[#FFF1D6] text-[#1E1E2A] hover:bg-white'
                    }`}
                  >
                    <Bookmark size={12} className={isSaved ? 'fill-white' : ''} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    onClick={() => toggleCompareSupplier(supplier.id)}
                    className={`py-2 px-3 rounded-xl font-heading font-bold text-[11px] border border-[#1E1E2A] flex items-center justify-center gap-1 transition-colors ${
                      isCompared
                        ? 'bg-[#4FC3C8] text-[#1E1E2A] font-extrabold'
                        : 'bg-white text-[#1E1E2A] hover:bg-[#FFF9EF]'
                    }`}
                  >
                    <Scale size={12} />
                    <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Empty State */}
      {filteredSuppliers.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl border-3 border-[#1E1E2A] p-10 shadow-[6px_6px_0px_#1E1E2A] text-center space-y-4 max-w-lg mx-auto my-8"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#FFD84D] border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A] mx-auto">
            <AlertCircle size={28} />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading font-black text-xl text-[#1E1E2A]">
              No matching suppliers found
            </h3>
            <p className="font-body text-xs text-[#1E1E2A]/70 max-w-sm mx-auto">
              Try expanding your search query, clearing filters, or unchecking &ldquo;Verified Only&rdquo;.
            </p>
          </div>

          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setOnlyVerified(false);
              setOnlyLocal(false);
              setOnlySaved(false);
            }}
            className="bg-[#FF7B6B] text-white font-heading font-extrabold text-xs uppercase px-6 py-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A]"
          >
            Reset Filters
          </button>
        </motion.div>
      )}

      {/* Floating Compare Action Bar */}
      <AnimatePresence>
        {comparedSupplierIds.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1E1E2A] text-white p-4 rounded-3xl border-3 border-[#1E1E2A] shadow-[6px_6px_0px_#FFD84D] z-40 flex items-center gap-4 max-w-lg w-full"
          >
            <div className="flex-1 flex items-center gap-2">
              <Scale size={20} className="text-[#FFD84D]" />
              <div>
                <p className="font-heading font-black text-sm">
                  {comparedSupplierIds.length} Suppliers Selected
                </p>
                <p className="text-[10px] text-white/70 font-body">Compare pricing, MOQ & AI match</p>
              </div>
            </div>

            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-2xl border border-white shadow-[2px_2px_0px_#FFD84D] transition-all"
            >
              Open Comparison →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Supplier Detail Side Drawer */}
      <SupplierDetailDrawer
        supplier={activeDrawerSupplier}
        isOpen={!!activeDrawerSupplier}
        onClose={() => setActiveDrawerSupplier(null)}
        isSaved={activeDrawerSupplier ? savedSupplierIds.includes(activeDrawerSupplier.id) : false}
        onToggleSave={toggleSaveSupplier}
      />

      {/* Supplier Comparison Modal */}
      <SupplierCompareModal
        suppliers={comparedSuppliersList}
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        onRemove={(id) => setComparedSupplierIds((prev) => prev.filter((i) => i !== id))}
      />
    </div>
  );
}
