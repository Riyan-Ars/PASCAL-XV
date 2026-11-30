"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Aceh Mandala / Sulur Flora corner ornament in subtle gold.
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
      className={`pointer-events-none text-[var(--color-emas)] opacity-[0.08] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="80" cy="80" r="68" strokeDasharray="4 5" />
      <circle cx="80" cy="80" r="48" />
      <circle cx="80" cy="80" r="24" strokeDasharray="2 3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 80 80)`}>
          <path
            d="M80 12 Q88 30 80 48 Q72 30 80 12 Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <circle cx="80" cy="8" r="1.8" fill="currentColor" />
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
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E9B83F]/20 to-[#E9B83F]/35" />
      <svg
        viewBox="0 0 64 24"
        className="w-11 h-4 text-[var(--color-emas)] opacity-55 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M4 12 Q16 2 32 12 Q48 22 60 12" />
        <path d="M4 12 Q16 22 32 12 Q48 2 60 12" />
        <polygon
          points="32,6 37,12 32,18 27,12"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <circle cx="14" cy="12" r="1.5" fill="currentColor" />
        <circle cx="50" cy="12" r="1.5" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E9B83F]/20 to-[#E9B83F]/35" />
    </div>
  );
}

/**
 * Rotating Nusantara Mandala / Bunga Aceh (Bungong Jeumpa) SVG
 * Respects prefers-reduced-motion.
 */
export function NusantaraMandala() {
  const prefersReducedMotion = useReducedMotion();
  const outerPetals = Array.from({ length: 12 }, (_, i) => i);
  const innerPoints = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 m-auto flex items-center justify-center -z-10"
    >
      {/* Outer Layer: 12-petal Bungong Jeumpa */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute w-full h-full"
        fill="none"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="94"
          stroke="#E9B83F"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle
          cx="100"
          cy="100"
          r="84"
          stroke="#E9B83F"
          strokeOpacity="0.1"
          strokeWidth="0.6"
        />
        {outerPetals.map((i) => {
          const angle = (i * 360) / 12;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M100 16 Q107 32 100 54 Q93 32 100 16 Z"
                fill="#E9B83F"
                fillOpacity="0.1"
                stroke="#E9B83F"
                strokeOpacity="0.24"
                strokeWidth="0.8"
              />
              <circle cx="100" cy="13" r="1.4" fill="#E9B83F" fillOpacity="0.25" />
            </g>
          );
        })}
        <circle
          cx="100"
          cy="100"
          r="58"
          stroke="#28734B"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeDasharray="4 4"
        />
      </motion.svg>

      {/* Inner Layer: 8-point geometric star/mandala */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute w-[74%] h-[74%]"
        fill="none"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        <g opacity="0.24">
          <rect
            x="70"
            y="70"
            width="60"
            height="60"
            rx="4"
            stroke="#28734B"
            strokeOpacity="0.75"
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
            strokeOpacity="0.75"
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
            strokeOpacity="0.45"
            strokeWidth="0.6"
            transform="rotate(45 100 100)"
          />
        </g>
        {innerPoints.map((i) => {
          const angle = (i * 360) / 8;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path
                d="M100 55 Q104 65 100 74 Q96 65 100 55 Z"
                fill="#28734B"
                fillOpacity="0.2"
                stroke="#28734B"
                strokeOpacity="0.35"
                strokeWidth="0.6"
              />
            </g>
          );
        })}
      </motion.svg>
    </div>
  );
}
