"use client";

import { motion } from "framer-motion";
import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "offwhite" | "white" | "blue" | "none";
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
};

export default function SectionWrapper({
  children,
  className = "",
  id,
  background = "offwhite",
}: SectionWrapperProps) {
  const bgMap: Record<string, string> = {
    offwhite: "bg-brand-offwhite",
    white: "bg-white",
    blue: "bg-brand-blue",
    none: "",
  };

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      className={`relative overflow-hidden ${bgMap[background]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {children}
      </div>
    </motion.section>
  );
}
