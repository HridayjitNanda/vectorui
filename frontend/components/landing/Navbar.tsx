"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Features ✦", href: "#features" },
  { label: "How it Works ⚡", href: "#how-it-works" },
  { label: "AI Panel 🎓", href: "#ai-panel" },
  { label: "Investor Mode 💼", href: "#investor" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div
          className={`rounded-2xl border-2 border-[#1E1E2A] px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? "bg-[#FFF1D6]/95 backdrop-blur-md shadow-[4px_4px_0px_#1E1E2A]"
              : "bg-[#FFF1D6] shadow-[4px_4px_0px_#1E1E2A]"
          }`}
        >
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo Badge */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: -6, scale: 1.05 }}
                className="bg-[#FF7B6B] text-white px-3 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A] flex items-center gap-1.5 -rotate-2"
              >
                <Sparkles size={16} className="text-[#FFD84D]" />
                <span className="font-heading font-extrabold text-base tracking-tight text-[#1E1E2A]">
                  Vector<span className="text-[#FFD84D]">.ai</span>
                </span>
              </motion.div>
              <span className="hidden sm:inline-block text-[11px] font-heading font-bold text-[#1E1E2A] uppercase tracking-wider bg-[#FFD6B8] px-2 py-0.5 rounded-lg border border-[#1E1E2A] rotate-1">
                AI Co-Founder 🚀
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[#1E1E2A] font-heading font-bold text-sm hover:text-[#FF7B6B] transition-colors relative group py-1"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-1 bg-[#FFD84D] rounded-full transition-all duration-300 group-hover:w-full border border-[#1E1E2A]" />
                </a>
              ))}
            </div>

            {/* CTA Sticker Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="/login"
                className="bg-[#FFD84D] hover:bg-[#FF7B6B] hover:text-white text-[#1E1E2A] font-heading font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#1E1E2A] flex items-center gap-1.5 rotate-1"
              >
                Start Building ✨
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl border-2 border-[#1E1E2A] bg-[#FFD6B8] text-[#1E1E2A] shadow-[2px_2px_0px_#1E1E2A]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-24 z-40 bg-[#FFF1D6] border-2 border-[#1E1E2A] rounded-2xl p-6 shadow-[6px_6px_0px_#1E1E2A] md:hidden space-y-4"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-heading font-bold text-base text-[#1E1E2A] hover:text-[#FF7B6B] py-2 border-b border-[#1E1E2A]/10"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center bg-[#FF7B6B] text-white font-heading font-extrabold text-sm py-3 rounded-xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] block"
            >
              Start Building ✨
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
