"use client";

import { Github } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "GitHub", href: "https://github.com", icon: <Github size={14} /> },
  { label: "Privacy", href: "/privacy" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-offwhite border-t border-gray-200/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-coral flex items-center justify-center shadow-coral">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 4L10 16L17 4"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="2.5" fill="white" />
              </svg>
            </div>
            <span className="font-heading font-bold text-brand-blue text-lg">Vector</span>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6 flex-wrap justify-center">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1.5 font-body text-sm text-text-muted hover:text-brand-coral transition-colors duration-200"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="font-body text-xs text-text-muted text-center sm:text-right">
            © {new Date().getFullYear()} Vector. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
