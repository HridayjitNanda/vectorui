'use client';

import { motion } from 'framer-motion';
import type { BusinessReportData } from '@/lib/results/reportGenerator';
import { Star, MapPin, Package, Clock, DollarSign } from 'lucide-react';

interface Props {
  suppliers: BusinessReportData['suppliers'];
}

export default function SuppliersSection({ suppliers }: Props) {
  return (
    <section id="suppliers" className="scroll-mt-28 mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-white/80"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 font-heading font-bold text-xl flex items-center justify-center">
            4
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-brand-blue">
              Vetted Suppliers & Vendors
            </h2>
            <p className="text-xs font-body text-text-muted">
              Pre-screened partners for production, packaging & operations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {suppliers.map((sup) => (
            <div
              key={sup.id}
              className="p-5 rounded-2xl bg-white border border-gray-100 shadow-soft hover:border-brand-coral/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl">{sup.icon}</span>
                    <div>
                      <span className="text-[11px] font-heading font-bold text-brand-coral bg-brand-coral/10 px-2 py-0.5 rounded-full">
                        {sup.category}
                      </span>
                      <h3 className="font-heading font-bold text-base text-brand-blue mt-1">
                        {sup.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-xs font-heading font-bold">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span>{sup.qualityRating}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-body text-text-secondary my-4 p-3 bg-brand-offwhite/60 rounded-xl">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-text-muted" />
                    <span>{sup.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Package size={13} className="text-text-muted" />
                    <span>MOQ: {sup.moq}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign size={13} className="text-text-muted" />
                    <span>{sup.estimatedCost}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} className="text-text-muted" />
                    <span>{sup.shippingTime}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert(`Supplier Details for "${sup.name}"`)}
                className="w-full py-2.5 rounded-xl border border-gray-200 text-xs font-heading font-semibold text-brand-blue hover:bg-brand-coral hover:text-white hover:border-brand-coral transition-colors cursor-pointer"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
