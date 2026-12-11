"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Subtle Borobudur & Rumoh Aceh silhouette backdrop for the Hero section.
 * Rendered at low opacity so text remains crisp and readable.
 */
export function NusantaraSilhouettes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[420px] sm:h-[520px] overflow-hidden select-none"
    >
      {/* Left: Candi Borobudur Stupa Silhouette */}
      <svg
        viewBox="0 0 280 220"
        className="absolute -left-10 top-6 w-56 sm:w-80 h-auto text-[#E9B83F] opacity-[0.055]"
        fill="currentColor"
      >
        {/* Main Stupa Dome & Spire */}
        <path d="M136 14h8v24h-8z" />
        <path d="M128 38h24l-4 14h-16z" />
        <path d="M110 52c0-10 13-16 30-16s30 6 30 16v18h-60V52z" />
        {/* Upper Terraces */}
        <rect x="86" y="70" width="108" height="16" rx="2" />
        <rect x="64" y="86" width="152" height="20" rx="2" />
        <rect x="42" y="106" width="196" height="24" rx="2" />
        <rect x="20" y="130" width="240" height="30" rx="2" />
        {/* Small Stupas */}
        <circle cx="96" cy="64" r="6" />
        <circle cx="184" cy="64" r="6" />
        <circle cx="74" cy="80" r="7" />
        <circle cx="206" cy="80" r="7" />
        <circle cx="54" cy="100" r="8" />
        <circle cx="226" cy="100" r="8" />
      </svg>

      {/* Right: Rumoh Aceh Traditional House Silhouette */}
      <svg
        viewBox="0 0 300 220"
        className="absolute -right-8 top-10 w-60 sm:w-84 h-auto text-[#E9B83F] opacity-[0.06]"
        fill="currentColor"
      >
        {/* Steep Pitched Roof (Seulasa / Rumoh Aceh) */}
        <path d="M150 22 L40 98 L65 98 L150 42 L235 98 L260 98 Z" />
        <path d="M144 12 L150 4 L156 12 L150 22 Z" />
        {/* Gable Ornament (Tulak Angen) */}
        <polygon points="150,48 92,94 208,94" opacity="0.7" />
        {/* Main House Body */}
        <rect x="74" y="98" width="152" height="44" rx="2" />
        {/* Stilts (Tameh) */}
        <rect x="84" y="142" width="10" height="52" />
        <rect x="124" y="142" width="10" height="52" />
        <rect x="166" y="142" width="10" height="52" />
        <rect x="206" y="142" width="10" height="52" />
        {/* Stairs */}
        <path d="M138 142 L118 194 L128 194 L148 142 Z" />
      </svg>
    </div>
  );
}

/**
 * Aceh Mandala / Sulur Flora corner ornament in dim gold (#E9B83F).
 */
export function AcehMandalaCorner({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 160"
      className={`pointer-events-none text-[#E9B83F]/15 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <circle cx="80" cy="80" r="68" strokeDasharray="4 5" />
      <circle cx="80" cy="80" r="48" />
      <circle cx="80" cy="80" r="24" strokeDasharray="2 3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 80 80)`}>
          <path d="M80 12 Q88 30 80 48 Q72 30 80 12 Z" fill="currentColor" fillOpacity="0.18" />
          <circle cx="80" cy="8" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Natural Nusantara ornament divider between sections.
 */
export function NusantaraDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-4xl mx-auto px-6 py-2 flex items-center justify-center gap-4 select-none"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9B83F]/25 to-[#E9B83F]/40" />
      <svg
        viewBox="0 0 64 24"
        className="w-12 h-5 text-[#E9B83F]/60 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M4 12 Q16 2 32 12 Q48 22 60 12" />
        <path d="M4 12 Q16 22 32 12 Q48 2 60 12" />
        <polygon points="32,6 37,12 32,18 27,12" fill="currentColor" fillOpacity="0.5" />
        <circle cx="14" cy="12" r="1.8" fill="currentColor" />
        <circle cx="50" cy="12" r="1.8" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9B83F]/25 to-[#E9B83F]/40" />
    </div>
  );
}

/**
 * Rotating Nusantara Mandala / Bunga Aceh (Bungong Jeumpa) SVG
 * Two counter-rotating layers with Framer Motion.
 * Place this BEHIND the logo with absolute positioning.
 */
export function NusantaraMandala() {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i);
  const innerPoints = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 m-auto flex items-center justify-center -z-10"
      style={{ width: "100%", height: "100%" }}
    >
      {/* Radial glow behind the mandala */}
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(233,184,63,0.15) 0%, rgba(40,115,75,0.10) 50%, transparent 72%)",
        }}
      />

      {/* Outer Layer: 12-petal Bungong Jeumpa — CW 45s */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute w-72 h-72 sm:w-96 sm:h-96 lg:w-[490px] lg:h-[490px]"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        {/* Dotted outer ring */}
        <circle
          cx="100"
          cy="100"
          r="94"
          stroke="#E9B83F"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle
          cx="100"
          cy="100"
          r="84"
          stroke="#E9B83F"
          strokeOpacity="0.12"
          strokeWidth="0.6"
        />
        {/* 12 petals */}
        {outerPetals.map((i) => {
          const angle = (i * 360) / 12;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              {/* Petal shape: slim teardrop */}
              <path
                d="M100 16 Q107 32 100 54 Q93 32 100 16 Z"
                fill="#E9B83F"
                fillOpacity="0.14"
                stroke="#E9B83F"
                strokeOpacity="0.28"
                strokeWidth="0.8"
              />
              {/* Tip dot */}
              <circle cx="100" cy="13" r="1.5" fill="#E9B83F" fillOpacity="0.3" />
            </g>
          );
        })}
        {/* Inner guide circle */}
        <circle
          cx="100"
          cy="100"
          r="58"
          stroke="#28734B"
          strokeOpacity="0.20"
          strokeWidth="0.8"
          strokeDasharray="4 4"
        />
      </motion.svg>

      {/* Inner Layer: 8-point geometric star/mandala — CCW 30s */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute w-56 h-56 sm:w-72 sm:h-72 lg:w-[350px] lg:h-[350px]"
        fill="none"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {/* 8-point star via rotated squares */}
        <g opacity="0.28">
          <rect
            x="70"
            y="70"
            width="60"
            height="60"
            rx="4"
            stroke="#28734B"
            strokeOpacity="0.7"
            strokeWidth="1"
            transform="rotate(0 100 100)"
          />
          <rect
            x="70"
            y="70"
            width="60"
            height="60"
            rx="4"
            stroke="#28734B"
            strokeOpacity="0.7"
            strokeWidth="1"
            transform="rotate(22.5 100 100)"
          />
          <rect
            x="70"
            y="70"
            width="60"
            height="60"
            rx="4"
            stroke="#E9B83F"
            strokeOpacity="0.5"
            strokeWidth="0.6"
            transform="rotate(45 100 100)"
          />
        </g>
        {/* Inner 8 petal mini-ornaments */}
        {innerPoints.map((i) => {
          const angle = (i * 360) / 8;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M100 55 Q104 65 100 74 Q96 65 100 55 Z"
                fill="#28734B"
                fillOpacity="0.22"
                stroke="#28734B"
                strokeOpacity="0.35"
                strokeWidth="0.6"
              />
              <circle cx="100" cy="52" r="1.2" fill="#28734B" fillOpacity="0.4" />
            </g>
          );
        })}
        {/* Center ring */}
        <circle
          cx="100"
          cy="100"
          r="22"
          stroke="#E9B83F"
          strokeOpacity="0.22"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        <circle cx="100" cy="100" r="4" fill="#E9B83F" fillOpacity="0.15" />
      </motion.svg>
    </div>
  );
}
