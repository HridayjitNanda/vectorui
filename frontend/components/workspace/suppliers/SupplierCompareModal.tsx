'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Scale, Star, ShieldCheck, MapPin, Package, Clock, DollarSign } from 'lucide-react';
import type { SupplierItem } from '@/lib/suppliers/supplierService';

interface SupplierCompareModalProps {
  suppliers: SupplierItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
}

export default function SupplierCompareModal({
  suppliers,
  isOpen,
  onClose,
  onRemove,
}: SupplierCompareModalProps) {
  if (!isOpen || suppliers.length === 0) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#1E1E2A]/50 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative bg-[#FFF1D6] rounded-3xl border-3 border-[#1E1E2A] shadow-[8px_8px_0px_#1E1E2A] w-full max-w-4xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto space-y-6"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b-2 border-[#1E1E2A]/10 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#FFD84D] border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A]">
                <Scale size={20} />
              </div>
              <div>
                <h2 className="font-heading font-black text-2xl text-[#1E1E2A]">
                  Supplier Comparison Matrix
                </h2>
                <p className="font-body text-xs text-[#1E1E2A]/70">
                  Comparing {suppliers.length} selected vendors side by side
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A] flex items-center justify-center text-[#1E1E2A] hover:bg-[#FF7B6B] hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b-2 border-[#1E1E2A]">
                  <th className="p-3 font-heading font-black text-xs text-[#1E1E2A]/70 uppercase w-36">
                    Feature
                  </th>
                  {suppliers.map((s) => (
                    <th key={s.id} className="p-3">
                      <div className="flex items-center justify-between bg-white p-3 rounded-2xl border-2 border-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{s.icon}</span>
                          <div>
                            <p className="font-heading font-black text-xs text-[#1E1E2A] line-clamp-1">{s.name}</p>
                            <span className="text-[10px] font-heading font-bold text-[#FF7B6B]">{s.category}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemove(s.id)}
                          className="text-[#1E1E2A]/40 hover:text-red-600 transition-colors p-1"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E1E2A]/10 text-xs font-body">
                {/* AI Match */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">AI Match Score</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3">
                      <span className="font-heading font-black text-sm text-[#1E1E2A] bg-[#FFD84D] px-2.5 py-1 rounded-xl border border-[#1E1E2A] inline-block">
                        {s.matchScore}% Match
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Rating */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Rating</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3">
                      <div className="flex items-center gap-1 font-heading font-bold text-[#1E1E2A]">
                        <Star size={14} className="fill-[#FFD84D] text-[#1E1E2A]" />
                        <span>{s.qualityRating} / 5</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Estimated Cost */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Estimated Cost</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 font-heading font-extrabold text-[#FF7B6B]">
                      {s.estimatedCost}
                    </td>
                  ))}
                </tr>

                {/* MOQ */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">MOQ</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 text-[#1E1E2A]/80 font-heading font-semibold">
                      {s.moq}
                    </td>
                  ))}
                </tr>

                {/* Lead Time */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Lead Time</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 text-[#1E1E2A]/80">
                      {s.shippingTime}
                    </td>
                  ))}
                </tr>

                {/* Reliability */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Reliability</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 font-heading font-black text-[#4FC3C8]">
                      {s.reliability}% On-Time
                    </td>
                  ))}
                </tr>

                {/* Location */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Location</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 text-[#1E1E2A]/80">
                      {s.location}
                    </td>
                  ))}
                </tr>

                {/* Payment Terms */}
                <tr>
                  <td className="p-3 font-heading font-bold text-[#1E1E2A]">Payment Terms</td>
                  {suppliers.map((s) => (
                    <td key={s.id} className="p-3 text-[#1E1E2A]/70 text-[11px]">
                      {s.paymentTerms}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
