"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "Features ✦", href: "#features" },
  { label: "How It Works ⚡", href: "#how-it-works" },
  { label: "AI Panel 🎓", href: "#ai-panel" },
  { label: "Investor Mode 💼", href: "#investor" },
];

export default function Footer() {
  return (
    <footer className="bg-[#FFF1D6] border-t-3 border-[#1E1E2A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Logo Badge */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-[#FF7B6B] text-white px-3.5 py-1.5 rounded-xl border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A] flex items-center gap-1.5 -rotate-2">
              <Sparkles size={16} className="text-[#FFD84D]" />
              <span className="font-heading font-extrabold text-base tracking-tight text-[#1E1E2A]">
                Vector<span className="text-[#FFD84D]">.ai</span>
              </span>
            </div>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6 flex-wrap justify-center">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-heading font-bold text-xs uppercase tracking-wider text-[#1E1E2A] hover:text-[#FF7B6B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div className="text-center sm:text-right space-y-1">
            <span className="inline-block bg-[#FFD84D] text-[#1E1E2A] text-[10px] font-heading font-extrabold uppercase px-2 py-0.5 rounded-md border border-[#1E1E2A] rotate-1">
              AI Business Co-Founder 🚀
            </span>
            <p className="font-body text-xs text-[#1E1E2A]/70">
              © {new Date().getFullYear()} Vector OS. Built for Founders.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
