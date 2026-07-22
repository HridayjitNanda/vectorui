"use client";

import React from "react";

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Large coral blob — top right */}
      <div
        className="blob-1 absolute -top-32 -right-32 w-[500px] h-[500px] opacity-20"
        style={{ background: "linear-gradient(135deg, #FF6B35, #FFD166)" }}
      />

      {/* Medium blue blob — bottom left */}
      <div
        className="blob-2 absolute -bottom-24 -left-24 w-[380px] h-[380px] opacity-15"
        style={{ background: "linear-gradient(135deg, #60A5FA, #1B2A4A)" }}
      />

      {/* Small pink blob — middle left */}
      <div
        className="blob-3 absolute top-1/2 -left-16 w-[200px] h-[200px] opacity-20"
        style={{ background: "linear-gradient(135deg, #F472B6, #FFD166)" }}
      />

      {/* Small mint dot — top center */}
      <div
        className="blob-1 absolute top-20 left-1/3 w-[120px] h-[120px] opacity-25"
        style={{ background: "linear-gradient(135deg, #34D399, #60A5FA)", animationDelay: "-3s" }}
      />

      {/* Tiny floating star shapes */}
      <svg
        className="absolute top-24 right-1/4 animate-float-slow opacity-40"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M16 2L18.5 12L28 10L21 17L28 24L18.5 22L16 30L13.5 22L4 24L11 17L4 10L13.5 12L16 2Z"
          fill="#FFD166"
        />
      </svg>

      <svg
        className="absolute bottom-32 right-16 animate-float-medium opacity-30"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animationDelay: "-2s" }}
      >
        <circle cx="12" cy="12" r="10" fill="#FF6B35" />
        <circle cx="12" cy="12" r="5" fill="#FAF7F2" />
      </svg>

      {/* Dashed circle ring */}
      <svg
        className="absolute top-1/3 right-12 animate-pulse-soft opacity-20"
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        style={{ animationDelay: "-1s" }}
      >
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#FF6B35"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
      </svg>

      {/* Plus signs */}
      <svg
        className="absolute bottom-20 left-1/4 animate-float-fast opacity-25"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        style={{ animationDelay: "-0.5s" }}
      >
        <rect x="8" y="0" width="4" height="20" rx="2" fill="#34D399" />
        <rect x="0" y="8" width="20" height="4" rx="2" fill="#34D399" />
      </svg>

      <svg
        className="absolute top-16 left-12 animate-float-medium opacity-20"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        style={{ animationDelay: "-4s" }}
      >
        <rect x="6" y="0" width="4" height="16" rx="2" fill="#F472B6" />
        <rect x="0" y="6" width="16" height="4" rx="2" fill="#F472B6" />
      </svg>

      {/* Wavy curve line */}
      <svg
        className="absolute top-1/4 left-0 opacity-10"
        width="300"
        height="200"
        viewBox="0 0 300 200"
        fill="none"
      >
        <path
          d="M-20 100 Q 75 20, 150 100 T 320 100"
          stroke="#FF6B35"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 8"
        />
      </svg>
    </div>
  );
}
