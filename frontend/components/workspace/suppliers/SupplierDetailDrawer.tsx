'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck, MapPin, Package, Clock, DollarSign, Star, Award, MessageSquare, Sparkles, Building, Send, Bookmark } from 'lucide-react';
import type { SupplierItem } from '@/lib/suppliers/supplierService';

interface SupplierDetailDrawerProps {
  supplier: SupplierItem | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export default function SupplierDetailDrawer({
  supplier,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
}: SupplierDetailDrawerProps) {
  if (!supplier) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E1E2A]/50 backdrop-blur-sm z-50"
          />

          {/* Side Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-[#FFF1D6] text-[#1E1E2A] z-50 shadow-2xl overflow-y-auto border-l-3 border-[#1E1E2A] p-6 sm:p-8 space-y-6"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b-2 border-[#1E1E2A]/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{supplier.icon}</span>
                <div>
                  <span className="text-[10px] font-heading font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-[#FFD84D] text-[#1E1E2A] border border-[#1E1E2A]">
                    {supplier.category}
                  </span>
                  <h2 className="font-heading font-black text-xl text-[#1E1E2A] mt-0.5">
                    {supplier.name}
                  </h2>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-white border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A] hover:bg-[#FF7B6B] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* AI Match Badge Banner */}
            <div className="bg-[#FF7B6B] text-white rounded-2xl p-4 border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-[#FFD84D]" />
                  <span className="font-heading font-extrabold text-sm uppercase">AI Compatibility Match</span>
                </div>
                <span className="font-heading font-black text-lg bg-[#FFD84D] text-[#1E1E2A] px-3 py-0.5 rounded-xl border border-[#1E1E2A]">
                  {supplier.matchScore}% Match
                </span>
              </div>
              <p className="text-xs font-body leading-relaxed text-white/90">
                {supplier.aiRecommendationReason}
              </p>
            </div>

            {/* Core Supplier Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-3 border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] text-center space-y-0.5">
                <span className="text-[10px] font-heading font-bold text-[#1E1E2A]/60 uppercase">Rating</span>
                <div className="flex items-center justify-center gap-1 font-heading font-black text-sm text-[#1E1E2A]">
                  <Star size={14} className="fill-[#FFD84D] text-[#1E1E2A]" />
                  <span>{supplier.qualityRating} / 5</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3 border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] text-center space-y-0.5">
                <span className="text-[10px] font-heading font-bold text-[#1E1E2A]/60 uppercase">Reliability</span>
                <span className="block font-heading font-black text-sm text-[#4FC3C8]">
                  {supplier.reliability}% On-Time
                </span>
              </div>

              <div className="bg-white rounded-2xl p-3 border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] text-center space-y-0.5">
                <span className="text-[10px] font-heading font-bold text-[#1E1E2A]/60 uppercase">Lead Time</span>
                <span className="block font-heading font-black text-sm text-[#1E1E2A]">
                  {supplier.shippingTime}
                </span>
              </div>

              <div className="bg-white rounded-2xl p-3 border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] text-center space-y-0.5">
                <span className="text-[10px] font-heading font-bold text-[#1E1E2A]/60 uppercase">Experience</span>
                <span className="block font-heading font-black text-sm text-[#1E1E2A]">
                  {supplier.yearsInBusiness} Yrs
                </span>
              </div>
            </div>

            {/* Description & Overview */}
            <div className="bg-white rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-3">
              <h3 className="font-heading font-black text-base text-[#1E1E2A] flex items-center gap-2">
                <Building size={16} className="text-[#FF7B6B]" />
                <span>Company Overview</span>
              </h3>
              <p className="text-xs sm:text-sm font-body text-[#1E1E2A]/80 leading-relaxed">
                {supplier.description}
              </p>

              <div className="pt-2 border-t border-[#1E1E2A]/10 grid grid-cols-2 gap-3 text-xs font-body">
                <div>
                  <span className="font-heading font-bold text-[#1E1E2A]">Location: </span>
                  <span className="text-[#1E1E2A]/80">{supplier.location}</span>
                </div>
                <div>
                  <span className="font-heading font-bold text-[#1E1E2A]">Coverage: </span>
                  <span className="text-[#1E1E2A]/80">{supplier.deliveryCoverage}</span>
                </div>
              </div>
            </div>

            {/* Products & Pricing Breakdown */}
            <div className="bg-white rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-3">
              <h3 className="font-heading font-black text-base text-[#1E1E2A] flex items-center gap-2">
                <Package size={16} className="text-[#FF7B6B]" />
                <span>Products & Pricing Structure</span>
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs font-body bg-[#FFF9EF] p-3 rounded-2xl border border-[#1E1E2A]">
                <div>
                  <span className="font-heading font-bold text-[#1E1E2A]">MOQ: </span>
                  <span className="text-[#FF7B6B] font-heading font-extrabold">{supplier.moq}</span>
                </div>
                <div>
                  <span className="font-heading font-bold text-[#1E1E2A]">Price Range: </span>
                  <span className="text-[#1E1E2A]/80">{supplier.priceRange}</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <span className="text-xs font-heading font-bold text-[#1E1E2A]/70 uppercase tracking-wider">
                  Featured Offerings
                </span>
                <div className="flex flex-wrap gap-2">
                  {supplier.products.map((p) => (
                    <span
                      key={p}
                      className="px-3 py-1 bg-[#FFF1D6] text-[#1E1E2A] font-body text-xs rounded-xl border border-[#1E1E2A]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#1E1E2A]/10 text-xs font-body">
                <span className="font-heading font-bold text-[#1E1E2A]">Payment Terms: </span>
                <span className="text-[#1E1E2A]/80">{supplier.paymentTerms}</span>
              </div>
            </div>

            {/* Certifications & Quality Badges */}
            <div className="bg-white rounded-3xl p-5 border-3 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] space-y-3">
              <h3 className="font-heading font-black text-base text-[#1E1E2A] flex items-center gap-2">
                <Award size={16} className="text-[#FF7B6B]" />
                <span>Certifications & Compliance</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {supplier.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#4FC3C8]/30 text-[#1E1E2A] font-heading font-bold text-xs rounded-xl border border-[#1E1E2A]"
                  >
                    <CheckCircle2 size={13} className="text-[#1E1E2A]" />
                    <span>{cert}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => onToggleSave(supplier.id)}
                className={`py-3.5 px-4 rounded-2xl font-heading font-extrabold text-xs uppercase tracking-wider border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2 ${
                  isSaved
                    ? 'bg-[#FFD84D] text-[#1E1E2A]'
                    : 'bg-white text-[#1E1E2A] hover:bg-[#FFF9EF]'
                }`}
              >
                <Bookmark size={16} className={isSaved ? 'fill-[#1E1E2A]' : ''} />
                <span>{isSaved ? 'Bookmarked ✓' : 'Save Supplier'}</span>
              </button>

              <button
                onClick={() => {
                  alert(`Connecting you directly with ${supplier.name} via Vector AI Concierge!`);
                }}
                className="bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] py-3.5 px-4 rounded-2xl font-heading font-extrabold text-xs uppercase tracking-wider border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
              >
                <Send size={16} />
                <span>Contact Supplier</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
